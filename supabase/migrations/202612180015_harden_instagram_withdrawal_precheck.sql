-- Retire the legacy Instagram automatic withdrawal deduction.
-- Follower-count differences are review signals only; administrators decide manually.
-- Branch-only review migration. No wallet or deduction rows are changed.

CREATE OR REPLACE FUNCTION public.withdrawal_precheck_ig()
RETURNS TABLE(deducted numeric, note text)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public', 'pg_temp'
AS $function$
DECLARE
    v_uid uuid := auth.uid();
BEGIN
    IF v_uid IS NULL THEN
        RAISE EXCEPTION 'لازم تدخل بحسابك الأول';
    END IF;

    RETURN QUERY
    SELECT 0::numeric,
           'مراجعة إدارية مطلوبة؛ لا يوجد فحص أو خصم تلقائي'::text;
END;
$function$;

REVOKE EXECUTE ON FUNCTION public.withdrawal_precheck_ig() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.withdrawal_precheck_ig() TO authenticated;
