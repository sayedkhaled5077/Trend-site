-- Harden member withdrawal requests: authenticated users only.
-- REVIEW ONLY: committed to the audit branch; NOT applied to live Supabase.

begin;

create or replace function public.request_withdrawal(
    p_amount numeric,
    p_method text,
    p_account text
)
returns uuid
language plpgsql
security definer
set search_path = public, pg_temp
as $function$
declare
    v_min     numeric;
    v_fee_pct numeric;
    v_amount  numeric;
    v_fee     numeric;
    v_net     numeric;
    v_have    numeric;
    v_id      uuid;
    v_uid     uuid := auth.uid();
begin
    if v_uid is null then
        raise exception 'لازم تسجل الدخول قبل طلب السحب';
    end if;

    v_min     := public.setting_number('withdraw_min', 50);
    v_fee_pct := public.setting_number('withdraw_fee_pct', 8);

    if v_fee_pct < 0 or v_fee_pct >= 100 then
        raise exception 'نسبة عمولة السحب لازم تكون بين 0 وأقل من 100';
    end if;

    v_amount := round(coalesce(p_amount, 0), 2);
    if v_amount <= 0 then
        raise exception 'اكتب مبلغ السحب';
    end if;
    if v_amount < v_min then
        raise exception 'أقل مبلغ للسحب % ج.م', v_min;
    end if;
    -- Match the three methods exposed by the current wallet UI.
    if p_method is null or p_method not in ('vodafone', 'instapay', 'bank') then
        raise exception 'طريقة السحب غير مدعومة';
    end if;
    if coalesce(trim(p_account), '') = '' then
        raise exception 'اكتب رقم المحفظة أو الحساب';
    end if;

    v_fee := round(v_amount * v_fee_pct / 100, 2);
    v_net := round(v_amount - v_fee, 2);
    if v_net <= 0 then
        raise exception 'المبلغ صغير أوي بعد العمولة';
    end if;

    select w.available
      into v_have
      from public.wallets w
     where w.user_id = v_uid
     for update;

    if v_have is null or v_have < v_amount then
        raise exception 'المتاح عندك % ج.م بس', coalesce(v_have, 0);
    end if;

    update public.wallets
       set available = available - v_amount,
           updated_at = now()
     where user_id = v_uid;

    insert into public.withdrawals (member_id, amount, method, account, fee, net)
    values (v_uid, v_amount, p_method, trim(p_account), v_fee, v_net)
    returning id into v_id;

    insert into public.transactions (user_id, kind, amount, ref_id, note)
    values (v_uid, 'withdrawal_hold', -v_amount, v_id,
            format('طلب سحب — المبلغ محجوز (عمولة %s ج.م، الصافي %s ج.م)', v_fee, v_net));

    return v_id;
end;
$function$;

revoke all on function public.request_withdrawal(numeric, text, text)
    from public, anon, service_role;
grant execute on function public.request_withdrawal(numeric, text, text)
    to authenticated, service_role;

commit;
