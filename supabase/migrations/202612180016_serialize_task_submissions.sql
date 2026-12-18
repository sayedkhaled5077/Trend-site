-- Serialize task submissions with task cancellation and other submissions.
-- Without a task-row lock, concurrent submit_task_pending calls can all observe
-- the same remaining slot count and overfill a campaign.
-- Branch-only review migration; do not apply to production before full review.

BEGIN;

CREATE OR REPLACE FUNCTION public.submit_task_pending(
    p_task_id uuid,
    p_account_id uuid
)
RETURNS TABLE(state text, submission_id uuid, message text)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public', 'pg_temp'
AS $function$
DECLARE
    v_uid uuid := auth.uid();
    v_t public.tasks%rowtype;
    v_a public.tiktok_accounts%rowtype;
    v_id uuid;
    v_taken integer;
    v_reserved numeric;
    v_answer text;
    v_reward numeric;
    v_w public.wallets%rowtype;
BEGIN
    IF v_uid IS NULL THEN
        RAISE EXCEPTION 'لازم تدخل بحسابك الأول';
    END IF;

    -- Lock the task first: serializes submissions and cancellation.
    SELECT *
      INTO v_t
      FROM public.tasks
     WHERE id = p_task_id
     FOR UPDATE;

    IF v_t.id IS NULL THEN
        RAISE EXCEPTION 'المهمة مش موجودة';
    END IF;
    IF v_t.advertiser_id = v_uid THEN
        RAISE EXCEPTION 'دي مهمة انت صاحبها';
    END IF;
    IF v_t.status <> 'open' THEN
        RAISE EXCEPTION 'المهمة مقفولة';
    END IF;
    IF v_t.slots IS NULL OR v_t.slots < 1 THEN
        RAISE EXCEPTION 'عدد أماكن المهمة غير صالح';
    END IF;

    SELECT *
      INTO v_a
      FROM public.tiktok_accounts
     WHERE id = p_account_id
       AND member_id = v_uid;

    IF v_a.id IS NULL THEN
        RAISE EXCEPTION 'اختار حساب من حساباتك المربوطة الأول';
    END IF;
    IF coalesce(v_a.verified, false) IS FALSE THEN
        RAISE EXCEPTION 'الحساب ده لسه مش مؤكد. أكّد إنه بتاعك الأول من صفحة الحسابات';
    END IF;

    -- Rejected submissions release their slot and their reserved reward.
    SELECT coalesce(sum(s.units), 0)::integer,
           coalesce(sum(s.reward), 0)::numeric
      INTO v_taken, v_reserved
      FROM public.submissions s
     WHERE s.task_id = p_task_id
       AND s.status <> 'rejected';

    IF v_taken >= v_t.slots THEN
        RAISE EXCEPTION 'المهمة اكتملت — مفيش أماكن';
    END IF;

    -- Distribute a legacy campaign's exact pool in cents. This prevents
    -- rounded per-unit rewards from exceeding its original reserved pool.
    IF v_t.pool_total IS NOT NULL THEN
        IF v_t.pool_total <= 0 THEN
            RAISE EXCEPTION 'ميزانية الحملة غير صالحة';
        END IF;
        v_reward := round(
            v_t.pool_total * (v_taken + 1)::numeric / v_t.slots,
            2
        ) - v_reserved;
    ELSE
        v_reward := round(coalesce(v_t.reward, 0), 2);
    END IF;

    IF v_reward IS NULL OR v_reward <= 0 THEN
        RAISE EXCEPTION 'ميزانية الأماكن المتبقية لا تكفي لمكافأة جديدة. راجع الإدارة قبل فتح الحملة.';
    END IF;

    v_answer := 'متابعة من @' || coalesce(nullif(btrim(v_a.username), ''), 'حساب العضو');

    SELECT *
      INTO v_w
      FROM public.wallets
     WHERE user_id = v_uid
     FOR UPDATE;

    BEGIN
        INSERT INTO public.submissions (
            task_id, member_id, answer, reward, units, status,
            tiktok_account_id, account_username
        )
        VALUES (
            p_task_id, v_uid, v_answer, v_reward, 1, 'pending',
            p_account_id, v_a.username
        )
        RETURNING id INTO v_id;
    EXCEPTION WHEN unique_violation THEN
        RAISE EXCEPTION 'الحساب ده عمل المهمة دي قبل كده — جرّب حساب تاني من حساباتك';
    END;

    IF v_w.user_id IS NULL THEN
        INSERT INTO public.wallets (user_id, available, pending)
        VALUES (v_uid, 0, v_reward);
    ELSE
        UPDATE public.wallets
           SET pending = coalesce(pending, 0) + v_reward,
               updated_at = now()
         WHERE user_id = v_uid;

        IF NOT FOUND THEN
            RAISE EXCEPTION 'مش قادر أحجز مكافأة المهمة دلوقتي. جرّب تاني بعد شوية.';
        END IF;
    END IF;

    -- Record the pending reservation in the ledger as well as the wallet.
    INSERT INTO public.transactions (user_id, kind, amount, ref_id, note)
    VALUES (v_uid, 'credit_pending', v_reward, v_id, 'مكافأة مستنية المراجعة');

    IF v_t.followers_attempted_at IS NULL
       OR v_t.followers_attempted_at < now() - interval '60 seconds' THEN
        PERFORM public.refresh_followers(p_task_id);
    END IF;

    IF v_a.following_attempted_at IS NULL
       OR v_a.following_attempted_at < now() - interval '60 seconds' THEN
        PERFORM public.refresh_account_following(p_account_id);
    END IF;

    RETURN QUERY
        SELECT 'pending'::text,
               v_id,
               'المهمة اتسجلت ✓ وهي في المراجعة. مفيش حاجة تعيدها.'::text;
END;
$function$;

REVOKE ALL ON FUNCTION public.submit_task_pending(uuid, uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.submit_task_pending(uuid, uuid) TO authenticated;

COMMIT;
