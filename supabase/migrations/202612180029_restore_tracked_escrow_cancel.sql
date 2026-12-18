-- Restores the tracked-escrow cancellation implementation from the verified live hotfix.
-- This uses tasks.escrow_remaining as the source of truth and preserves the lock/duplicate-refund guards.
-- Refund the actual remaining escrow, not the historical pool_total.
-- Legacy campaigns may have cents reserved by a repair ledger entry after the
-- old rounded per-unit reward exceeded pool_total. Cancellation must release
-- exactly the task's current escrow_remaining and clear it atomically.

CREATE OR REPLACE FUNCTION public.cancel_task(p_task_id uuid)
RETURNS numeric
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public', 'pg_temp'
AS $function$
DECLARE
    v_uid uuid := auth.uid();
    v_t public.tasks%rowtype;
    v_refund numeric := 0;
    v_escrow numeric := 0;
    v_sub record;
    v_rows integer;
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
    IF v_t.cancelled_at IS NOT NULL OR v_t.status NOT IN ('open', 'paused') THEN
        RAISE EXCEPTION 'الحملة دي مقفولة أو ملغية خلاص';
    END IF;

    -- escrow_remaining is the authoritative amount still held for this task.
    -- It already reflects approved payouts and any earlier reserve corrections.
    v_refund := greatest(coalesce(v_t.escrow_remaining, 0), 0);

    -- Lock all pending submissions first, in a stable order, then all affected
    -- wallets in user-id order. This matches the task -> submission -> wallet
    -- lock order used by review_submission and avoids cross-task deadlocks.
    PERFORM 1
      FROM public.submissions s
     WHERE s.task_id = p_task_id
       AND s.status = 'pending'
     ORDER BY s.member_id, s.id
     FOR UPDATE;

    PERFORM 1
      FROM public.wallets w
     WHERE w.user_id = v_uid
        OR w.user_id IN (
            SELECT s.member_id
              FROM public.submissions s
             WHERE s.task_id = p_task_id
               AND s.status = 'pending'
        )
     ORDER BY w.user_id
     FOR UPDATE;

    SELECT coalesce(w.escrow, 0)
      INTO v_escrow
      FROM public.wallets w
     WHERE w.user_id = v_uid;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'محفظة صاحب الحملة غير موجودة؛ لم يتم إلغاء العملية';
    END IF;
    IF v_escrow < v_refund THEN
        RAISE EXCEPTION 'الحجز الفعلي في المحفظة أقل من حجز الحملة؛ راجع الإدارة قبل الإلغاء';
    END IF;

    IF v_refund > 0 AND EXISTS (
        SELECT 1
          FROM public.transactions tx
         WHERE tx.kind = 'campaign_refund'
           AND tx.ref_id = p_task_id
    ) THEN
        RAISE EXCEPTION 'تم تسجيل مرتجع للحملة دي بالفعل؛ منعًا لتكرار الرد';
    END IF;

    UPDATE public.tasks
       SET status = 'closed',
           cancelled_at = now(),
           escrow_remaining = 0
     WHERE id = p_task_id
       AND status IN ('open', 'paused')
       AND cancelled_at IS NULL;

    GET DIAGNOSTICS v_rows = ROW_COUNT;
    IF v_rows <> 1 THEN
        RAISE EXCEPTION 'الحملة اتغيرت أثناء الإلغاء؛ حدّث الصفحة';
    END IF;

    -- Pending rewards are released to members; their matching task escrow is
    -- then returned to the advertiser below as part of the same transaction.
    FOR v_sub IN
        SELECT s.id, s.member_id, s.reward
          FROM public.submissions s
         WHERE s.task_id = p_task_id
           AND s.status = 'pending'
         ORDER BY s.member_id, s.id
    LOOP
        IF v_sub.reward IS NULL OR v_sub.reward < 0 THEN
            RAISE EXCEPTION 'مكافأة أحد التسليمات غير سليمة؛ تم إلغاء العملية بالكامل';
        END IF;

        UPDATE public.submissions
           SET status = 'rejected',
               reviewed_at = now(),
               reviewed_by = v_uid
         WHERE id = v_sub.id
           AND status = 'pending';

        GET DIAGNOSTICS v_rows = ROW_COUNT;
        IF v_rows <> 1 THEN
            RAISE EXCEPTION 'أحد التسليمات اتغير أثناء الإلغاء؛ حدّث الصفحة';
        END IF;

        IF v_sub.reward > 0 THEN
            UPDATE public.wallets
               SET pending = coalesce(pending, 0) - v_sub.reward,
                   updated_at = now()
             WHERE user_id = v_sub.member_id
               AND coalesce(pending, 0) >= v_sub.reward;

            GET DIAGNOSTICS v_rows = ROW_COUNT;
            IF v_rows <> 1 THEN
                RAISE EXCEPTION 'رصيد العضو المعلق غير كافٍ أو محفظته غير موجودة؛ تم إلغاء العملية بالكامل';
            END IF;

            INSERT INTO public.transactions (user_id, kind, amount, ref_id, note)
            VALUES (v_sub.member_id, 'reject_release', -v_sub.reward, v_sub.id,
                    'الحملة اتلغت — تم إلغاء المكافأة المعلقة');
        END IF;
    END LOOP;

    IF v_refund > 0 THEN
        UPDATE public.wallets
           SET campaign_available = coalesce(campaign_available, 0) + v_refund,
               escrow = coalesce(escrow, 0) - v_refund,
               updated_at = now()
         WHERE user_id = v_uid
           AND coalesce(escrow, 0) >= v_refund;

        GET DIAGNOSTICS v_rows = ROW_COUNT;
        IF v_rows <> 1 THEN
            RAISE EXCEPTION 'تعذر رد الحجز الفعلي للحملة؛ تم إلغاء العملية بالكامل';
        END IF;

        INSERT INTO public.transactions (user_id, kind, amount, ref_id, note)
        VALUES (
            v_uid,
            'campaign_refund',
            v_refund,
            p_task_id,
            'مرتجع الحجز الفعلي المتبقي لحملة ملغية'
        );
    END IF;

    RETURN v_refund;
END;
$function$;

REVOKE ALL ON FUNCTION public.cancel_task(uuid) FROM PUBLIC, anon, service_role;
GRANT EXECUTE ON FUNCTION public.cancel_task(uuid) TO authenticated;
