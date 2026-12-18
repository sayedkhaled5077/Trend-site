-- Use the same lock order as cancel_task: task row, submission row,
-- then wallet rows. This avoids the task<->submission deadlock window.
-- Branch-only review migration; do not apply to production before validation.

BEGIN;

CREATE OR REPLACE FUNCTION public.review_submission(
    p_submission_id uuid,
    p_approve boolean
)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public', 'pg_temp'
AS $function$
DECLARE
    v_uid uuid := auth.uid();
    v_task_id uuid;
    v_sub public.submissions%ROWTYPE;
    v_task public.tasks%ROWTYPE;
    v_wallet_count integer;
    v_rows integer;
BEGIN
    IF v_uid IS NULL THEN
        RAISE EXCEPTION 'يجب تسجيل الدخول';
    END IF;
    IF p_submission_id IS NULL OR p_approve IS NULL THEN
        RAISE EXCEPTION 'بيانات المراجعة غير مكتملة';
    END IF;
    IF NOT public.is_admin() THEN
        RAISE EXCEPTION 'المراجعة لصاحب الموقع بس';
    END IF;

    -- Read the immutable relationship first without taking a row lock.
    SELECT s.task_id
      INTO v_task_id
      FROM public.submissions s
     WHERE s.id = p_submission_id;

    IF NOT FOUND OR v_task_id IS NULL THEN
        RAISE EXCEPTION 'التسليم أو المهمة مش موجودة';
    END IF;

    -- Lock task first, matching cancel_task's lock order.
    SELECT *
      INTO v_task
      FROM public.tasks
     WHERE id = v_task_id
     FOR UPDATE;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'المهمة مش موجودة';
    END IF;

    SELECT *
      INTO v_sub
      FROM public.submissions
     WHERE id = p_submission_id
     FOR UPDATE;

    IF NOT FOUND OR v_sub.task_id IS DISTINCT FROM v_task_id THEN
        RAISE EXCEPTION 'التسليم اتغير أثناء المراجعة؛ حدّث الصفحة وحاول تاني';
    END IF;
    IF v_sub.status IS DISTINCT FROM 'pending' THEN
        RAISE EXCEPTION 'التسليم ده اتراجع قبل كده';
    END IF;
    IF v_sub.reward IS NULL OR v_sub.reward <= 0
       OR v_sub.member_id IS NULL THEN
        RAISE EXCEPTION 'بيانات التسليم المالية غير سليمة';
    END IF;
    IF v_task.advertiser_id IS NULL THEN
        RAISE EXCEPTION 'صاحب المهمة مش موجود';
    END IF;
    IF v_sub.member_id = v_task.advertiser_id THEN
        RAISE EXCEPTION 'مش مسموح تقبل تسليم على مهمة انت صاحبها';
    END IF;

    -- The existing guard_submission_approval trigger remains in force.
    PERFORM 1
      FROM public.wallets
     WHERE user_id IN (v_sub.member_id, v_task.advertiser_id)
     ORDER BY user_id
     FOR UPDATE;

    SELECT count(*)
      INTO v_wallet_count
      FROM public.wallets
     WHERE user_id IN (v_sub.member_id, v_task.advertiser_id);

    IF v_wallet_count <> 2 THEN
        RAISE EXCEPTION 'محفظة العضو أو المعلن غير موجودة';
    END IF;

    IF p_approve THEN
        UPDATE public.wallets
           SET pending = pending - v_sub.reward,
               available = available + v_sub.reward,
               updated_at = now()
         WHERE user_id = v_sub.member_id
           AND pending >= v_sub.reward;
        GET DIAGNOSTICS v_rows = ROW_COUNT;
        IF v_rows <> 1 THEN
            RAISE EXCEPTION 'رصيد العضو المعلق غير كافٍ';
        END IF;

        UPDATE public.wallets
           SET escrow = escrow - v_sub.reward,
               updated_at = now()
         WHERE user_id = v_task.advertiser_id
           AND escrow >= v_sub.reward;
        GET DIAGNOSTICS v_rows = ROW_COUNT;
        IF v_rows <> 1 THEN
            RAISE EXCEPTION 'الرصيد المحجوز للمعلن غير كافٍ';
        END IF;

        INSERT INTO public.transactions (user_id, kind, amount, ref_id, note)
        VALUES (v_sub.member_id, 'approve', v_sub.reward, v_sub.id,
                'مهمة اتقبلت — المبلغ بقى متاح');

        INSERT INTO public.transactions (user_id, kind, amount, ref_id, note)
        VALUES (v_task.advertiser_id, 'task_release', -v_sub.reward, v_sub.id,
                'صرف مكافأة عضو');

        UPDATE public.submissions
           SET status = 'approved',
               reviewed_at = now(),
               reviewed_by = v_uid
         WHERE id = v_sub.id;
    ELSE
        UPDATE public.wallets
           SET pending = pending - v_sub.reward,
               updated_at = now()
         WHERE user_id = v_sub.member_id
           AND pending >= v_sub.reward;
        GET DIAGNOSTICS v_rows = ROW_COUNT;
        IF v_rows <> 1 THEN
            RAISE EXCEPTION 'رصيد العضو المعلق غير كافٍ';
        END IF;

        UPDATE public.wallets
           SET escrow = escrow - v_sub.reward,
               campaign_available = campaign_available + v_sub.reward,
               updated_at = now()
         WHERE user_id = v_task.advertiser_id
           AND escrow >= v_sub.reward;
        GET DIAGNOSTICS v_rows = ROW_COUNT;
        IF v_rows <> 1 THEN
            RAISE EXCEPTION 'الرصيد المحجوز للمعلن غير كافٍ';
        END IF;

        INSERT INTO public.transactions (user_id, kind, amount, ref_id, note)
        VALUES (v_sub.member_id, 'reject_release', -v_sub.reward, v_sub.id,
                'تسليم اترفض');

        INSERT INTO public.transactions (user_id, kind, amount, ref_id, note)
        VALUES (v_task.advertiser_id, 'task_refund', v_sub.reward, v_sub.id,
                'رجوع مبلغ مهمة مرفوضة');

        UPDATE public.submissions
           SET status = 'rejected',
               reviewed_at = now(),
               reviewed_by = v_uid
         WHERE id = v_sub.id;
    END IF;
END;
$function$;

REVOKE ALL ON FUNCTION public.review_submission(uuid, boolean) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.review_submission(uuid, boolean) TO authenticated;

COMMIT;
