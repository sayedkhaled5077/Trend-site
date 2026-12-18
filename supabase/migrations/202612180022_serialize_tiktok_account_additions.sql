-- Serialize per-member TikTok account additions so the five-account limit
-- cannot be exceeded by concurrent requests.

BEGIN;

CREATE OR REPLACE FUNCTION public.add_tiktok_account(p_username text)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $function$
DECLARE
    v_user text;
    v_count integer;
    v_id uuid;
    v_uid uuid := auth.uid();
BEGIN
    IF v_uid IS NULL THEN
        RAISE EXCEPTION 'سجّل دخول الأول';
    END IF;

    IF p_username IS NULL OR btrim(p_username) = '' THEN
        RAISE EXCEPTION 'اكتب اسم حسابك في تيك توك';
    END IF;

    v_user := btrim(regexp_replace(btrim(p_username), '^@+', ''));
    IF v_user = '' THEN
        RAISE EXCEPTION 'اسم الحساب فاضي';
    END IF;
    IF v_user ~ '[[:space:]]' THEN
        RAISE EXCEPTION 'اسم الحساب من غير مسافات';
    END IF;
    IF position('/' in v_user) > 0 THEN
        RAISE EXCEPTION 'اكتب الاسم بس من غير /';
    END IF;
    IF v_user !~ '^[A-Za-z0-9._]{2,24}$' THEN
        RAISE EXCEPTION 'اسم حساب تيك توك حروف وأرقام ونقطة بس (من 2 لـ 24 حرف)';
    END IF;

    -- One transaction lock per member; concurrent add requests queue here.
    PERFORM pg_catalog.pg_advisory_xact_lock(
        pg_catalog.hashtextextended(v_uid::text, 19792)
    );

    SELECT count(*) INTO v_count
      FROM public.tiktok_accounts
     WHERE member_id = v_uid;

    IF v_count >= 5 THEN
        RAISE EXCEPTION 'أقصى عدد حسابات مربوطة 5';
    END IF;

    IF EXISTS (
        SELECT 1
          FROM public.tiktok_accounts
         WHERE member_id = v_uid
           AND lower(username) = lower(v_user)
    ) THEN
        RAISE EXCEPTION 'الحساب ده مربوط بالفعل';
    END IF;

    INSERT INTO public.tiktok_accounts (member_id, username)
    VALUES (v_uid, v_user)
    RETURNING id INTO v_id;

    -- أول قراءة بتحط نقطة البداية لعدد اللي بيتابعهم
    PERFORM public.refresh_account_following(v_id);

    RETURN v_id;
END;
$function$;

REVOKE ALL ON FUNCTION public.add_tiktok_account(text)
FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.add_tiktok_account(text)
TO authenticated;

COMMIT;
