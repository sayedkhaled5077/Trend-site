-- Make Instagram withdrawal-precheck deductions idempotent and balance-safe.
-- Uses the same partial unique index as the TikTok precheck:
-- deductions_submission_once ON deductions(submission_id) WHERE submission_id IS NOT NULL.
-- Branch-only review migration; do not apply to production before the complete migration review.

BEGIN;

CREATE OR REPLACE FUNCTION public.withdrawal_precheck_ig()
RETURNS TABLE(deducted numeric, note text)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $function$
DECLARE
    v_uid uuid := auth.uid();
    v_row record;
    v_total numeric := 0;
    v_deduction_id uuid;
BEGIN
    IF v_uid IS NULL THEN
        RAISE EXCEPTION 'لازم تدخل بحسابك الأول';
    END IF;

    FOR v_row IN
        SELECT s.id AS submission_id,
               s.reward,
               s.member_following_count,
               m.ig_user_id,
               m.username,
               m.follows_count
          FROM public.submissions s
          JOIN public.tiktok_accounts a
            ON a.id = s.tiktok_account_id
          JOIN public.meta_accounts m
            ON lower(m.username) = lower(a.username)
           AND m.member_id = s.member_id
         WHERE s.member_id = v_uid
           AND a.platform = 'instagram'
           AND s.status = 'approved'
           AND s.member_following_count IS NOT NULL
           AND m.follows_count IS NOT NULL
           AND m.follows_count < s.member_following_count
           AND NOT EXISTS (
               SELECT 1
                 FROM public.deductions d
                WHERE d.submission_id = s.id
           )
         ORDER BY s.id
         FOR UPDATE OF s
    LOOP
        v_deduction_id := NULL;

        INSERT INTO public.deductions (
            member_id, submission_id, account_id, amount, reason
        )
        VALUES (
            v_uid,
            v_row.submission_id,
            NULL,
            v_row.reward,
            format(
                'حساب إنستجرام @%s بقى بيتابع %s بدل %s',
                v_row.username,
                v_row.follows_count,
                v_row.member_following_count
            )
        )
        ON CONFLICT (submission_id) WHERE submission_id IS NOT NULL
        DO NOTHING
        RETURNING id INTO v_deduction_id;

        -- Only the transaction that inserted the unique deduction may debit funds.
        IF v_deduction_id IS NOT NULL THEN
            UPDATE public.wallets
               SET available = available - v_row.reward,
                   updated_at = now()
             WHERE user_id = v_uid
               AND available >= v_row.reward;

            IF NOT FOUND THEN
                RAISE EXCEPTION 'رصيد المحفظة غير كافٍ لتسجيل خصم إلغاء متابعة إنستجرام؛ لم يتم اعتماد أي خصم';
            END IF;

            v_total := v_total + v_row.reward;
        END IF;
    END LOOP;

    RETURN QUERY
        SELECT v_total,
               CASE
                   WHEN v_total > 0 THEN 'اتخصم من رصيد المهمات بسبب إلغاء متابعات إنستجرام'
                   ELSE ''
               END;
END;
$function$;

REVOKE EXECUTE ON FUNCTION public.withdrawal_precheck_ig() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.withdrawal_precheck_ig() TO authenticated;

COMMIT;
