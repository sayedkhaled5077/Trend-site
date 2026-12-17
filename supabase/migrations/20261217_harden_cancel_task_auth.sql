-- Harden campaign cancellation against unauthenticated execution.
-- Branch-only review draft: do not apply to production without a separate approval.

CREATE OR REPLACE FUNCTION public.cancel_task(p_task_id uuid)
RETURNS numeric
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public', 'pg_temp'
AS $function$
DECLARE
    v_uid uuid := auth.uid();
    v_t public.tasks%rowtype;
    v_taken integer;
    v_left integer;
    v_paid numeric := 0;
    v_refund numeric := 0;
BEGIN
    IF v_uid IS NULL THEN
        RAISE EXCEPTION 'لازم تدخل بحسابك الأول';
    END IF;

    SELECT *
      INTO v_t
      FROM public.tasks
     WHERE id = p_task_id
     FOR UPDATE;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'الحملة مش موجودة';
    END IF;

    IF v_t.advertiser_id IS DISTINCT FROM v_uid THEN
        RAISE EXCEPTION 'الحملة دي مش بتاعتك';
    END IF;

    IF v_t.cancelled_at IS NOT NULL THEN
        RAISE EXCEPTION 'الحملة دي ملغية خلاص';
    END IF;

    IF v_t.status NOT IN ('open', 'paused') THEN
        RAISE EXCEPTION 'الحملة دي مقفولة';
    END IF;

    SELECT count(*), coalesce(sum(s.reward), 0)
      INTO v_taken, v_paid
      FROM public.submissions s
     WHERE s.task_id = p_task_id
       AND s.status = 'approved';

    v_left := greatest(coalesce(v_t.slots, 0) - v_taken, 0);

    IF v_left > 0 THEN
        v_refund := round(
            coalesce(v_t.pool_total, coalesce(v_t.reward, 0) * coalesce(v_t.slots, 0)) - v_paid,
            2
        );
        v_refund := greatest(v_refund, 0);
    END IF;

    UPDATE public.tasks
       SET status = 'closed',
           cancelled_at = now()
     WHERE id = p_task_id;

    IF v_refund > 0 THEN
        UPDATE public.wallets
           SET campaign_available = coalesce(campaign_available, 0) + v_refund,
               escrow = greatest(coalesce(escrow, 0) - v_refund, 0),
               updated_at = now()
         WHERE user_id = v_uid;

        IF NOT FOUND THEN
            RAISE EXCEPTION 'محفظة صاحب الحملة غير موجودة؛ لم يتم الإلغاء';
        END IF;

        INSERT INTO public.transactions (user_id, kind, amount, ref_id, note)
        VALUES (
            v_uid,
            'campaign_refund',
            v_refund,
            p_task_id,
            format('مرتجع حملة ملغية — %s وحدة فاضلة بسعر وقت النشر', v_left)
        );
    END IF;

    RETURN v_refund;
END;
$function$;

REVOKE EXECUTE ON FUNCTION public.cancel_task(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.cancel_task(uuid) TO authenticated;
