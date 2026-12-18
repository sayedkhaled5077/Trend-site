-- Make admin credits/debits atomic and compatible with the app's bucket values.
-- The UI sends "campaign" or "available"; "earnings" is accepted as a legacy alias.

BEGIN;

CREATE OR REPLACE FUNCTION public.admin_credit(
    p_user uuid,
    p_amount numeric,
    p_bucket text,
    p_note text
)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $function$
DECLARE
    v_note text := coalesce(nullif(btrim(p_note), ''), '');
    v_amount numeric;
    v_bucket text := lower(btrim(coalesce(p_bucket, '')));
    v_wallet_user uuid;
    v_uid uuid := auth.uid();
BEGIN
    IF NOT public.is_admin() THEN
        RAISE EXCEPTION 'تعديل الأرصدة لصاحب الموقع بس';
    END IF;

    IF p_amount IS NULL OR p_amount <= 0 OR p_amount > 100000 THEN
        RAISE EXCEPTION 'المبلغ لازم يكون بين 1 و 100000';
    END IF;

    v_amount := round(p_amount, 2);
    IF v_amount <= 0 THEN
        RAISE EXCEPTION 'المبلغ بعد التقريب لازم يكون أكبر من صفر';
    END IF;

    IF v_note = '' THEN
        RAISE EXCEPTION 'اكتب ملاحظة (مرجع التحصيل) قبل ما تعدل الرصيد';
    END IF;

    IF v_bucket NOT IN ('campaign', 'available', 'earnings') THEN
        RAISE EXCEPTION 'الرصيد لازم يكون campaign أو available';
    END IF;

    SELECT w.user_id
      INTO v_wallet_user
      FROM public.wallets w
     WHERE w.user_id = p_user
     FOR UPDATE;

    IF v_wallet_user IS NULL THEN
        RAISE EXCEPTION 'الحساب ده ملوش محفظة';
    END IF;

    IF v_bucket = 'campaign' THEN
        UPDATE public.wallets
           SET campaign_available = campaign_available + v_amount,
               updated_at = now()
         WHERE user_id = p_user;
    ELSE
        UPDATE public.wallets
           SET available = available + v_amount,
               updated_at = now()
         WHERE user_id = p_user;
    END IF;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'تعذر تحديث المحفظة؛ لم يتم تسجيل الحركة';
    END IF;

    INSERT INTO public.transactions (user_id, kind, amount, ref_id, note, created_by)
    VALUES (p_user, 'admin_adjust', v_amount, NULL, v_note, v_uid);
END;
$function$;

CREATE OR REPLACE FUNCTION public.admin_debit(
    p_user uuid,
    p_amount numeric,
    p_bucket text,
    p_note text
)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $function$
DECLARE
    v_note text := coalesce(nullif(btrim(p_note), ''), '');
    v_amount numeric;
    v_bucket text := lower(btrim(coalesce(p_bucket, '')));
    v_have numeric;
    v_uid uuid := auth.uid();
BEGIN
    IF NOT public.is_admin() THEN
        RAISE EXCEPTION 'تعديل الأرصدة لصاحب الموقع بس';
    END IF;

    IF p_amount IS NULL OR p_amount <= 0 OR p_amount > 100000 THEN
        RAISE EXCEPTION 'المبلغ لازم يكون بين 1 و 100000';
    END IF;

    v_amount := round(p_amount, 2);
    IF v_amount <= 0 THEN
        RAISE EXCEPTION 'المبلغ بعد التقريب لازم يكون أكبر من صفر';
    END IF;

    IF v_note = '' THEN
        RAISE EXCEPTION 'اكتب ملاحظة قبل أي خصم';
    END IF;

    IF v_bucket NOT IN ('campaign', 'available', 'earnings') THEN
        RAISE EXCEPTION 'الرصيد لازم يكون campaign أو available';
    END IF;

    SELECT CASE
               WHEN v_bucket = 'campaign' THEN w.campaign_available
               ELSE w.available
           END
      INTO v_have
      FROM public.wallets w
     WHERE w.user_id = p_user
     FOR UPDATE;

    IF v_have IS NULL THEN
        RAISE EXCEPTION 'الحساب ده ملوش محفظة';
    END IF;

    IF v_have < v_amount THEN
        IF v_bucket = 'campaign' THEN
            RAISE EXCEPTION 'رصيد الحملات أقل من المبلغ';
        ELSE
            RAISE EXCEPTION 'الأرباح المتاحة أقل من المبلغ';
        END IF;
    END IF;

    IF v_bucket = 'campaign' THEN
        UPDATE public.wallets
           SET campaign_available = campaign_available - v_amount,
               updated_at = now()
         WHERE user_id = p_user;
    ELSE
        UPDATE public.wallets
           SET available = available - v_amount,
               updated_at = now()
         WHERE user_id = p_user;
    END IF;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'تعذر تحديث المحفظة؛ لم يتم تسجيل الحركة';
    END IF;

    INSERT INTO public.transactions (user_id, kind, amount, ref_id, note, created_by)
    VALUES (p_user, 'admin_adjust', -v_amount, NULL, v_note, v_uid);
END;
$function$;

REVOKE ALL ON FUNCTION public.admin_credit(uuid, numeric, text, text)
FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.admin_credit(uuid, numeric, text, text)
TO authenticated;

REVOKE ALL ON FUNCTION public.admin_debit(uuid, numeric, text, text)
FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.admin_debit(uuid, numeric, text, text)
TO authenticated;

COMMIT;
