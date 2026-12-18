-- Harden campaign cancellation while preserving the live pending-submission
-- rejection and escrow-capped refund behavior. Branch-only review draft.

CREATE OR REPLACE FUNCTION public.cancel_task(p_task_id uuid)
RETURNS numeric
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public', 'pg_temp'
AS $function$
DECLARE
    v_uid uuid := auth.uid();
    v_t public.tasks%rowtype;
    v_approved_units integer := 0;
    v_left integer := 0;
    v_paid numeric := 0;
    v_rejected numeric := 0;
    v_refund numeric := 0;
    v_escrow numeric := 0;
    v_sub record;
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

    -- Approved rewards were paid out; rejected rewards were already returned.
    -- Neither may be refunded a second time during campaign cancellation.
    SELECT coalesce(sum(s.units) FILTER (WHERE s.status = 'approved'), 0)::integer,
           coalesce(sum(s.reward) FILTER (WHERE s.status = 'approved'), 0)::numeric,
           coalesce(sum(s.reward) FILTER (WHERE s.status = 'rejected'), 0)::numeric
      INTO v_approved_units, v_paid, v_rejected
      FROM public.submissions s
     WHERE s.task_id = p_task_id;

    v_left := greatest(coalesce(v_t.slots, 0) - v_approved_units, 0);

    IF v_left > 0 THEN
        v_refund := greatest(
            round(
                coalesce(v_t.pool_total, coalesce(v_t.reward, 0) * coalesce(v_t.slots, 0))
                - v_paid - v_rejected,
                2
            ),
            0
        );
    END IF;

    UPDATE public.tasks
       SET status = 'closed',
           cancelled_at = now()
     WHERE id = p_task_id;

    -- Reject pending submissions and release each member's pending bucket.
    FOR v_sub IN
        SELECT s.id, s.member_id, s.reward
          FROM public.submissions s
         WHERE s.task_id = p_task_id
           AND s.status = 'pending'
         FOR UPDATE
    LOOP
        UPDATE public.submissions
           SET status = 'rejected',
               reviewed_at = now(),
               reviewed_by = v_uid
         WHERE id = v_sub.id;

        IF coalesce(v_sub.reward, 0) > 0 THEN
            UPDATE public.wallets
               SET pending = pending - v_sub.reward,
                   updated_at = now()
             WHERE user_id = v_sub.member_id
               AND pending >= v_sub.reward;
            IF NOT FOUND THEN
                RAISE EXCEPTION 'رصيد العضو المعلق غير كافٍ أو محفظته غير موجودة؛ تم إلغاء العملية بالكامل';
            END IF;

            INSERT INTO public.transactions (user_id, kind, amount, ref_id, note)
            VALUES (v_sub.member_id, 'reject_release', -v_sub.reward, v_sub.id,
                    'الحملة اتلغت — تم إلغاء المكافأة المعلقة');
        END IF;
    END LOOP;

    -- Lock the advertiser wallet and cap refund to escrow actually held.
    IF v_refund > 0 THEN
        SELECT coalesce(w.escrow, 0)
          INTO v_escrow
          FROM public.wallets w
         WHERE w.user_id = v_uid
         FOR UPDATE;

        IF NOT FOUND THEN
            RAISE EXCEPTION 'محفظة صاحب الحملة غير موجودة؛ تم إلغاء العملية بالكامل';
        END IF;

        v_refund := least(v_refund, v_escrow);
    END IF;

    IF v_refund > 0 THEN
        UPDATE public.wallets
           SET campaign_available = coalesce(campaign_available, 0) + v_refund,
               escrow = greatest(coalesce(escrow, 0) - v_refund, 0),
               updated_at = now()
         WHERE user_id = v_uid;

        INSERT INTO public.transactions (user_id, kind, amount, ref_id, note)
        VALUES (
            v_uid,
            'campaign_refund',
            v_refund,
            p_task_id,
            format('مرتجع حملة ملغية — %s وحدة متبقية بعد التسويات', v_left)
        );
    END IF;

    RETURN v_refund;
END;
$function$;

REVOKE EXECUTE ON FUNCTION public.cancel_task(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.cancel_task(uuid) TO authenticated;
