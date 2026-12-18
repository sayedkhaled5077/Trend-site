-- Manual evidence workflow for TikTok follow submissions.
-- Draft migration only: do not apply to production until reviewed and tested.

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'submission-proofs', 'submission-proofs', false, 5242880,
  ARRAY['image/jpeg', 'image/png', 'image/webp']::text[]
)
ON CONFLICT (id) DO UPDATE
SET public = false,
    file_size_limit = 5242880,
    allowed_mime_types = ARRAY['image/jpeg', 'image/png', 'image/webp']::text[];

DROP POLICY IF EXISTS "submission_proofs_member_insert" ON storage.objects;
CREATE POLICY "submission_proofs_member_insert"
ON storage.objects FOR INSERT TO authenticated
WITH CHECK (
  bucket_id = 'submission-proofs'
  AND (storage.foldername(name))[1] = auth.uid()::text
);

DROP POLICY IF EXISTS "submission_proofs_owner_or_admin_read" ON storage.objects;
CREATE POLICY "submission_proofs_owner_or_admin_read"
ON storage.objects FOR SELECT TO authenticated
USING (
  bucket_id = 'submission-proofs'
  AND (
    (storage.foldername(name))[1] = auth.uid()::text
    OR public.is_admin()
  )
);

ALTER TABLE public.submission_verification_checks
  ADD COLUMN IF NOT EXISTS reviewed_by uuid,
  ADD COLUMN IF NOT EXISTS reviewed_at timestamptz,
  ADD COLUMN IF NOT EXISTS review_note text;

-- The client uploads into its own folder, then this RPC attaches the object
-- to the latest pending submission for the authenticated member/task/account.
CREATE OR REPLACE FUNCTION public.attach_submission_evidence(
  p_task_id uuid,
  p_account_id uuid,
  p_storage_path text
)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public', 'storage', 'pg_temp'
AS $function$
DECLARE
  v_uid uuid := auth.uid();
  v_submission public.submissions%ROWTYPE;
  v_check_id uuid;
  v_target text;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'يجب تسجيل الدخول';
  END IF;
  IF p_task_id IS NULL OR p_account_id IS NULL OR p_storage_path IS NULL THEN
    RAISE EXCEPTION 'بيانات إثبات المهمة غير مكتملة';
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM public.tasks t
     WHERE t.id = p_task_id
       AND t.platform = 'tiktok'
       AND t.interaction = 'follow'
  ) THEN
    RAISE EXCEPTION 'إرفاق الصورة متاح لمهام متابعة TikTok فقط';
  END IF;
  IF split_part(p_storage_path, '/', 1) <> v_uid::text
     OR split_part(p_storage_path, '/', 2) <> p_task_id::text
     OR p_storage_path LIKE '%..%' THEN
    RAISE EXCEPTION 'مسار الإثبات غير صالح';
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM storage.objects
     WHERE bucket_id = 'submission-proofs' AND name = p_storage_path
  ) THEN
    RAISE EXCEPTION 'صورة الإثبات غير موجودة';
  END IF;

  SELECT s.* INTO v_submission
    FROM public.submissions s
   WHERE s.task_id = p_task_id
     AND s.member_id = v_uid
     AND s.tiktok_account_id = p_account_id
     AND s.status = 'pending'
   ORDER BY s.created_at DESC
   LIMIT 1
   FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'مش لاقي تسليم معلق للحساب والمهمة دي';
  END IF;

  SELECT t.target_username INTO v_target
    FROM public.tasks t WHERE t.id = p_task_id;

  SELECT c.id INTO v_check_id
    FROM public.submission_verification_checks c
   WHERE c.submission_id = v_submission.id
   ORDER BY c.created_at DESC
   LIMIT 1
   FOR UPDATE;

  IF v_check_id IS NULL THEN
    INSERT INTO public.submission_verification_checks (
      submission_id, verification_status, check_method, evidence, failure_reason, checked_at
    ) VALUES (
      v_submission.id, 'manual_review', 'manual_evidence',
      jsonb_build_object(
        'storage_path', p_storage_path,
        'account_id', p_account_id,
        'target_username', v_target,
        'evidence_type', 'tiktok_follow_screenshot'
      ),
      'بانتظار مراجعة صورة إثبات المتابعة', now()
    ) RETURNING id INTO v_check_id;
  ELSE
    UPDATE public.submission_verification_checks
       SET verification_status = 'manual_review',
           check_method = 'manual_evidence',
           evidence = COALESCE(evidence, '{}'::jsonb) || jsonb_build_object(
             'storage_path', p_storage_path,
             'account_id', p_account_id,
             'target_username', v_target,
             'evidence_type', 'tiktok_follow_screenshot'
           ),
           failure_reason = 'بانتظار مراجعة صورة إثبات المتابعة',
           checked_at = now(),
           reviewed_by = NULL,
           reviewed_at = NULL,
           review_note = NULL
     WHERE id = v_check_id;
  END IF;

  UPDATE public.submissions
     SET check_method = 'manual_evidence'
   WHERE id = v_submission.id;

  RETURN v_submission.id;
END;
$function$;

REVOKE ALL ON FUNCTION public.attach_submission_evidence(uuid, uuid, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.attach_submission_evidence(uuid, uuid, text) TO authenticated;

CREATE OR REPLACE FUNCTION public.admin_submission_evidence()
RETURNS TABLE (
  submission_id uuid,
  verification_status text,
  check_method text,
  evidence jsonb,
  failure_reason text,
  checked_at timestamptz,
  reviewed_by uuid,
  reviewed_at timestamptz,
  review_note text
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public', 'pg_temp'
AS $function$
BEGIN
  IF auth.uid() IS NULL OR NOT public.is_admin() THEN
    RAISE EXCEPTION 'مش من حقك';
  END IF;

  RETURN QUERY
  SELECT DISTINCT ON (c.submission_id)
    c.submission_id, c.verification_status, c.check_method, c.evidence,
    c.failure_reason, c.checked_at, c.reviewed_by, c.reviewed_at, c.review_note
  FROM public.submission_verification_checks c
  ORDER BY c.submission_id, c.created_at DESC;
END;
$function$;

REVOKE ALL ON FUNCTION public.admin_submission_evidence() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.admin_submission_evidence() TO authenticated;

CREATE OR REPLACE FUNCTION public.admin_review_submission_evidence(
  p_submission_id uuid,
  p_approve boolean,
  p_note text DEFAULT NULL
)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public', 'storage', 'pg_temp'
AS $function$
DECLARE
  v_uid uuid := auth.uid();
  v_submission public.submissions%ROWTYPE;
  v_check public.submission_verification_checks%ROWTYPE;
  v_path text;
BEGIN
  IF v_uid IS NULL OR NOT public.is_admin() THEN
    RAISE EXCEPTION 'مش من حقك';
  END IF;
  IF p_submission_id IS NULL OR p_approve IS NULL THEN
    RAISE EXCEPTION 'بيانات المراجعة غير مكتملة';
  END IF;
  IF NOT p_approve AND length(btrim(COALESCE(p_note, ''))) < 3 THEN
    RAISE EXCEPTION 'اكتب سبب رفض الدليل';
  END IF;

  -- Lock the submission first, matching attach_submission_evidence lock order.
  SELECT s.* INTO v_submission
    FROM public.submissions s
    JOIN public.tasks t ON t.id = s.task_id
   WHERE s.id = p_submission_id
     AND s.status = 'pending'
     AND t.platform = 'tiktok'
     AND t.interaction = 'follow'
   FOR UPDATE OF s;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'التسليم مش مهمة متابعة TikTok معلقة';
  END IF;

  SELECT c.* INTO v_check
    FROM public.submission_verification_checks c
   WHERE c.submission_id = p_submission_id
   ORDER BY c.created_at DESC
   LIMIT 1
   FOR UPDATE;

  IF NOT FOUND OR v_check.check_method IS DISTINCT FROM 'manual_evidence' THEN
    RAISE EXCEPTION 'مفيش صورة إثبات صالحة للمراجعة';
  END IF;
  v_path := v_check.evidence ->> 'storage_path';
  IF v_path IS NULL OR NOT EXISTS (
    SELECT 1 FROM storage.objects
     WHERE bucket_id = 'submission-proofs' AND name = v_path
  ) THEN
    RAISE EXCEPTION 'ملف الإثبات مش موجود';
  END IF;

  UPDATE public.submission_verification_checks
     SET verification_status = CASE WHEN p_approve THEN 'verified' ELSE 'manual_review' END,
         failure_reason = CASE WHEN p_approve THEN NULL ELSE btrim(p_note) END,
         reviewed_by = v_uid,
         reviewed_at = now(),
         review_note = NULLIF(btrim(COALESCE(p_note, '')), ''),
         checked_at = now()
   WHERE id = v_check.id;
END;
$function$;

REVOKE ALL ON FUNCTION public.admin_review_submission_evidence(uuid, boolean, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.admin_review_submission_evidence(uuid, boolean, text) TO authenticated;
