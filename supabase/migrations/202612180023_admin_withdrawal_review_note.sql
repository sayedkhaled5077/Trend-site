-- Expose the member's withdrawal review note to the admin queue.
-- This is a return-shape change, so drop/recreate the no-argument RPC.
-- Branch-only review migration; do not apply directly to production.

BEGIN;

DROP FUNCTION IF EXISTS public.admin_withdrawals();

CREATE FUNCTION public.admin_withdrawals()
RETURNS TABLE(
    id uuid,
    member_name text,
    amount numeric,
    fee numeric,
    net numeric,
    method text,
    account text,
    status public.withdrawal_status,
    created_at timestamptz,
    note text
)
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path TO 'public', 'pg_temp'
AS $function$
BEGIN
    IF NOT public.is_admin() THEN
        RAISE EXCEPTION 'الشاشة دي لصاحب الموقع';
    END IF;

    RETURN QUERY
        SELECT w.id,
               p.name,
               w.amount,
               w.fee,
               COALESCE(w.net, w.amount - w.fee),
               w.method,
               w.account,
               w.status,
               w.created_at,
               w.note
          FROM public.withdrawals w
          JOIN public.profiles p ON p.id = w.member_id
         ORDER BY w.created_at DESC;
END;
$function$;

REVOKE ALL ON FUNCTION public.admin_withdrawals() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.admin_withdrawals() TO authenticated;

COMMIT;
