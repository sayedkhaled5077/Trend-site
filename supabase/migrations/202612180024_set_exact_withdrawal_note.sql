-- Attach a member's review note to the exact withdrawal returned by request_withdrawal.
-- Avoids a race where concurrent requests could cause a note to be attached to
-- another pending withdrawal belonging to the same member.

BEGIN;

CREATE OR REPLACE FUNCTION public.set_withdrawal_note(
    p_withdrawal_id uuid,
    p_note text
)
RETURNS boolean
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

    IF p_withdrawal_id IS NULL OR coalesce(length(btrim(p_note)), 0) = 0 THEN
        RETURN false;
    END IF;

    UPDATE public.withdrawals
       SET note = btrim(p_note)
     WHERE id = p_withdrawal_id
       AND member_id = v_uid
       AND status = 'pending';

    RETURN FOUND;
END;
$function$;

REVOKE ALL ON FUNCTION public.set_withdrawal_note(uuid, text)
    FROM PUBLIC, anon, service_role;
GRANT EXECUTE ON FUNCTION public.set_withdrawal_note(uuid, text)
    TO authenticated;

COMMIT;
