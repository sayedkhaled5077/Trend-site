-- Tighten TikTok manual-evidence object scope and bind reviewed proof to its submission.
-- Additive correction to the draft workflow; does not touch wallets or production data.

DROP POLICY IF EXISTS "submission_proofs_member_insert" ON storage.objects;
CREATE POLICY "submission_proofs_member_insert"
ON storage.objects FOR INSERT TO authenticated
WITH CHECK (
  bucket_id = 'submission-proofs'
  AND (storage.foldername(name))[1] = auth.uid()::text
  AND cardinality(storage.foldername(name)) = 2
  AND (storage.foldername(name))[2] ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
  AND (
    lower(name) LIKE '%.jpg'
    OR lower(name) LIKE '%.jpeg'
    OR lower(name) LIKE '%.png'
    OR lower(name) LIKE '%.webp'
  )
  AND EXISTS (
    SELECT 1
      FROM public.submissions s
     WHERE s.member_id = auth.uid()
       AND s.task_id::text = (storage.foldername(name))[2]
       AND s.status = 'pending'
  )
);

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
  v_target text;
  v_object_id uuid;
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

  SELECT s.*
    INTO v_submission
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

  SELECT t.target_username
    INTO v_target
    FROM public.tasks t
   WHERE t.id = v_submission.task_id;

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

  IF v_check.evidence ->> 'account_id' IS DISTINCT FROM v_submission.tiktok_account_id::text
     OR lower(COALESCE(v_check.evidence ->> 'target_username', ''))
        IS DISTINCT FROM lower(COALESCE(v_target, '')) THEN
    RAISE EXCEPTION 'بيانات الإثبات لا تطابق الحساب أو الهدف المسجل في التسليم';
  END IF;

  IF v_path IS NULL
     OR split_part(v_path, '/', 1) <> v_submission.member_id::text
     OR split_part(v_path, '/', 2) <> v_submission.task_id::text
     OR cardinality(string_to_array(v_path, '/')) <> 3
     OR NOT (
       lower(v_path) LIKE '%.jpg'
       OR lower(v_path) LIKE '%.jpeg'
       OR lower(v_path) LIKE '%.png'
       OR lower(v_path) LIKE '%.webp'
     )
     OR NOT EXISTS (
       SELECT 1 FROM storage.objects
        WHERE bucket_id = 'submission-proofs' AND name = v_path
     ) THEN
    RAISE EXCEPTION 'ملف الإثبات غير موجود أو مساره غير مطابق للتسليم';
  END IF;

  SELECT o.id INTO v_object_id
    FROM storage.objects o
   WHERE o.bucket_id = 'submission-proofs'
     AND o.name = v_path
   FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'ملف الإثبات مش موجود أو اتحذف أثناء المراجعة';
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


-- Re-assert the attachment RPC path shape and prevent proof reuse across submissions.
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
  v_object_id uuid;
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
     OR cardinality(string_to_array(p_storage_path, '/')) <> 3
     OR p_storage_path LIKE '%..%'
     OR NOT (
       lower(p_storage_path) LIKE '%.jpg'
       OR lower(p_storage_path) LIKE '%.jpeg'
       OR lower(p_storage_path) LIKE '%.png'
       OR lower(p_storage_path) LIKE '%.webp'
     ) THEN
    RAISE EXCEPTION 'مسار الإثبات غير صالح';
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM storage.objects
     WHERE bucket_id = 'submission-proofs' AND name = p_storage_path
  ) THEN
    RAISE EXCEPTION 'صورة الإثبات غير موجودة';
  END IF;

  SELECT o.id INTO v_object_id
    FROM storage.objects o
   WHERE o.bucket_id = 'submission-proofs'
     AND o.name = p_storage_path
   FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'صورة الإثبات مش موجودة أو اتحذفت أثناء الإرفاق';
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

  IF EXISTS (
    SELECT 1
      FROM public.submission_verification_checks c
     WHERE c.submission_id <> v_submission.id
       AND c.evidence ->> 'storage_path' = p_storage_path
  ) THEN
    RAISE EXCEPTION 'صورة الإثبات دي مرتبطة بتسليم تاني بالفعل';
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
