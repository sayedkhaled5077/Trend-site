-- Make withdrawal-precheck deductions idempotent under concurrent calls.
-- Requires the live partial unique index:
-- deductions_submission_once ON public.deductions(submission_id)
-- WHERE submission_id IS NOT NULL.
-- Branch-only draft; test on non-production before applying.

CREATE OR REPLACE FUNCTION public.withdrawal_precheck()
RETURNS TABLE(deducted numeric, note text)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public', 'pg_temp'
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
               s.reward AS reward,
               a.id AS account_id,
               a.username AS username,
               a.following_now,
               s.member_following_count
          FROM public.submissions s
          JOIN public.tiktok_accounts a ON a.id = s.tiktok_account_id
         WHERE s.member_id = v_uid
           AND s.status = 'approved'
           AND s.member_following_count IS NOT NULL
           AND a.following_now IS NOT NULL
           AND a.following_now < s.member_following_count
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
            v_row.account_id,
            v_row.reward,
            format(
                'الحساب @%s بقى بيتابع %s بدل %s',
                v_row.username,
                v_row.following_now,
                v_row.member_following_count
            )
        )
        ON CONFLICT (submission_id) WHERE submission_id IS NOT NULL
        DO NOTHING
        RETURNING id INTO v_deduction_id;

        -- Never debit the wallet unless this call inserted the unique row.
        IF v_deduction_id IS NOT NULL THEN
            UPDATE public.wallets
               SET available = available - v_row.reward,
                   updated_at = now()
             WHERE user_id = v_uid
               AND available >= v_row.reward;
            IF NOT FOUND THEN
                RAISE EXCEPTION 'رصيد المحفظة غير كافٍ لتسجيل خصم إلغاء المتابعة؛ لم يتم اعتماد أي خصم';
            END IF;

            v_total := v_total + v_row.reward;
        END IF;
    END LOOP;

    RETURN QUERY
        SELECT v_total,
               CASE
                   WHEN v_total > 0 THEN 'اتخصم من رصيد المهمات لأن حسابات شالت المتابعات'
                   ELSE ''
               END;
END;
$function$;

REVOKE EXECUTE ON FUNCTION public.withdrawal_precheck() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.withdrawal_precheck() TO authenticated;
