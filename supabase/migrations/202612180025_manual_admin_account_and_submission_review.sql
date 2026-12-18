-- Manual administrative account and task approval workflow.
-- Branch-only draft. No automatic platform verification or wallet mutation is added here.
BEGIN;

-- Add audit fields required by the manual-review decision RPC.
ALTER TABLE public.submission_verification_checks
  ADD COLUMN IF NOT EXISTS reviewed_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS reviewed_at timestamptz,
  ADD COLUMN IF NOT EXISTS review_note text;


CREATE OR REPLACE FUNCTION public.account_verify_request_manual(p_account_id uuid)
RETURNS text
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public', 'pg_temp'
AS $function$
DECLARE
  v_uid uuid := auth.uid();
  v_acc public.tiktok_accounts%ROWTYPE;
BEGIN
  IF v_uid IS NULL THEN RAISE EXCEPTION 'لازم تدخل بحسابك الأول'; END IF;

  SELECT * INTO v_acc
    FROM public.tiktok_accounts
   WHERE id = p_account_id AND member_id = v_uid
   FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'الحساب ده مش من حساباتك'; END IF;
  IF v_acc.verified THEN RETURN 'الحساب مؤكد ✓'; END IF;

  IF v_acc.verify_requested_at IS NOT NULL
     AND v_acc.verify_requested_at > now() - interval '1 hour' THEN
    RETURN 'طلبك وصل للإدارة خلاص. استنى شوية وهما هيراجعوه.';
  END IF;

  UPDATE public.tiktok_accounts
     SET verify_requested_at = now(),
         verify_note = 'طلب تأكيد يدوي من العضو'
   WHERE id = p_account_id AND member_id = v_uid;

  INSERT INTO public.notifications (member_id, title, body)
  SELECT p.id, 'طلب تأكيد حساب',
         format('العضو %s بيطلب تأكيد حساب @%s. افتح «تأكيد حسابات الأعضاء» من لوحة الإدارة.',
                coalesce(nullif(btrim(p.name), ''), 'بدون اسم'), v_acc.username)
    FROM public.profiles p
   WHERE p.role = 'admin';

  RETURN 'طلبك وصل للإدارة. أول ما يراجعوه حسابك هيتأكد.';
END;
$function$;

CREATE OR REPLACE FUNCTION public.admin_verify_account(
  p_account_id uuid,
  p_note text DEFAULT NULL
)
RETURNS text
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public', 'pg_temp'
AS $function$
DECLARE
  v_acc public.tiktok_accounts%ROWTYPE;
  v_uid uuid := auth.uid();
BEGIN
  IF v_uid IS NULL OR NOT public.is_admin() THEN
    RAISE EXCEPTION 'تأكيد الحسابات لصاحب الموقع بس';
  END IF;

  SELECT * INTO v_acc
    FROM public.tiktok_accounts
   WHERE id = p_account_id
   FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'الحساب مش موجود'; END IF;
  IF v_acc.verified THEN RAISE EXCEPTION 'الحساب متأكد بالفعل'; END IF;

  UPDATE public.tiktok_accounts
     SET verified = true,
         verified_at = now(),
         verified_manual = true,
         verified_by = v_uid,
         verify_note = coalesce(nullif(btrim(p_note), ''), 'اتأكد يدويًا من الإدارة'),
         verify_requested_at = NULL,
         verify_started_at = NULL,
         verify_baseline = NULL,
         verify_rejected_at = NULL,
         verify_rejected_by = NULL,
         verify_reject_note = NULL
   WHERE id = p_account_id;

  INSERT INTO public.notifications (member_id, title, body, sent_by)
  VALUES (v_acc.member_id, 'حسابك اتأكد ✓',
          format('حساب @%s اتأكد يدويًا من الإدارة. بقى ينفع تاخد بيه مهام.', v_acc.username),
          v_uid);

  RETURN format('اتأكد @%s ✓', v_acc.username);
END;
$function$;

CREATE OR REPLACE FUNCTION public.admin_unverify_account(
  p_account_id uuid,
  p_note text DEFAULT NULL
)
RETURNS text
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public', 'pg_temp'
AS $function$
DECLARE
  v_acc public.tiktok_accounts%ROWTYPE;
BEGIN
  IF auth.uid() IS NULL OR NOT public.is_admin() THEN
    RAISE EXCEPTION 'تأكيد الحسابات لصاحب الموقع بس';
  END IF;

  SELECT * INTO v_acc
    FROM public.tiktok_accounts
   WHERE id = p_account_id
   FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'الحساب مش موجود'; END IF;
  IF NOT v_acc.verified THEN RAISE EXCEPTION 'الحساب مش مؤكد بالفعل'; END IF;

  UPDATE public.tiktok_accounts
     SET verified = false,
         verified_at = NULL,
         verified_manual = false,
         verified_by = NULL,
         verify_baseline = NULL,
         verify_started_at = NULL,
         verify_requested_at = NULL,
         verify_note = coalesce(nullif(btrim(p_note), ''), 'اتلغى التأكيد من الإدارة')
   WHERE id = p_account_id;

  INSERT INTO public.notifications (member_id, title, body, sent_by)
  VALUES (v_acc.member_id, 'تم إلغاء تأكيد الحساب',
          format('الإدارة ألغت تأكيد حساب @%s. راجع الدعم لو محتاج توضيح.', v_acc.username),
          auth.uid());

  RETURN format('اتلغى تأكيد @%s', v_acc.username);
END;
$function$;

-- Admin decision is explicit and auditable. Approval requires a review note;
-- the newest verification row is marked as admin-reviewed before the existing
-- locked financial settlement runs. Missing checks are created rather than stranded.
CREATE OR REPLACE FUNCTION public.admin_review_submission(
  p_submission_id uuid,
  p_approve boolean,
  p_note text DEFAULT NULL
)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public', 'pg_temp'
AS $function$
DECLARE
  v_uid uuid := auth.uid();
  v_task_id uuid;
  v_sub public.submissions%ROWTYPE;
  v_task public.tasks%ROWTYPE;
  v_check_id uuid;
  v_note text := nullif(btrim(coalesce(p_note, '')), '');
BEGIN
  IF v_uid IS NULL OR NOT public.is_admin() THEN
    RAISE EXCEPTION 'المراجعة لصاحب الموقع بس';
  END IF;
  IF p_submission_id IS NULL OR p_approve IS NULL THEN
    RAISE EXCEPTION 'بيانات المراجعة غير مكتملة';
  END IF;
  IF length(coalesce(v_note, '')) < 3 THEN
    RAISE EXCEPTION 'اكتب ملاحظة المراجعة أو سبب الرفض (3 حروف على الأقل)';
  END IF;

  -- Match the established task -> submission -> wallet lock order.
  SELECT s.task_id INTO v_task_id
    FROM public.submissions s
   WHERE s.id = p_submission_id;
  IF NOT FOUND OR v_task_id IS NULL THEN
    RAISE EXCEPTION 'التسليم أو المهمة مش موجودة';
  END IF;

  SELECT * INTO v_task
    FROM public.tasks
   WHERE id = v_task_id
   FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'المهمة مش موجودة'; END IF;

  SELECT * INTO v_sub
    FROM public.submissions
   WHERE id = p_submission_id
   FOR UPDATE;
  IF NOT FOUND OR v_sub.task_id IS DISTINCT FROM v_task_id THEN
    RAISE EXCEPTION 'التسليم اتغير أثناء المراجعة؛ حدّث الصفحة';
  END IF;
  IF v_sub.status IS DISTINCT FROM 'pending' THEN
    RAISE EXCEPTION 'التسليم ده اتراجع قبل كده';
  END IF;

  SELECT c.id INTO v_check_id
    FROM public.submission_verification_checks c
   WHERE c.submission_id = p_submission_id
   ORDER BY c.created_at DESC, c.id DESC
   LIMIT 1
   FOR UPDATE;

  IF v_check_id IS NULL THEN
    INSERT INTO public.submission_verification_checks (
      submission_id, verification_status, check_method, evidence,
      failure_reason, checked_at, reviewed_by, reviewed_at, review_note
    ) VALUES (
      p_submission_id,
      CASE WHEN p_approve THEN 'verified' ELSE 'manual_review' END,
      'admin_manual_review',
      jsonb_build_object('reviewed_by', v_uid, 'decision', CASE WHEN p_approve THEN 'approve' ELSE 'reject' END),
      CASE WHEN p_approve THEN NULL ELSE v_note END,
      now(), v_uid, now(), v_note
    );
  ELSE
    UPDATE public.submission_verification_checks
       SET verification_status = CASE WHEN p_approve THEN 'verified' ELSE 'manual_review' END,
           check_method = 'admin_manual_review',
           evidence = coalesce(evidence, '{}'::jsonb) ||
             jsonb_build_object('admin_reviewed_by', v_uid,
                                'admin_decision', CASE WHEN p_approve THEN 'approve' ELSE 'reject' END),
           failure_reason = CASE WHEN p_approve THEN NULL ELSE v_note END,
           checked_at = now(),
           reviewed_by = v_uid,
           reviewed_at = now(),
           review_note = v_note
     WHERE id = v_check_id;
  END IF;

  -- This existing RPC performs the single locked wallet/ledger settlement
  -- and keeps the approval guard active; any failure rolls back this whole call.
  PERFORM public.review_submission(p_submission_id, p_approve);

  UPDATE public.submissions
     SET owner_note = v_note
   WHERE id = p_submission_id;
END;
$function$;

REVOKE ALL ON FUNCTION public.account_verify_request_manual(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.account_verify_request_manual(uuid) TO authenticated;
REVOKE ALL ON FUNCTION public.admin_verify_account(uuid, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.admin_verify_account(uuid, text) TO authenticated;
REVOKE ALL ON FUNCTION public.admin_unverify_account(uuid, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.admin_unverify_account(uuid, text) TO authenticated;
REVOKE ALL ON FUNCTION public.admin_review_submission(uuid, boolean, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.admin_review_submission(uuid, boolean, text) TO authenticated;

COMMIT;
