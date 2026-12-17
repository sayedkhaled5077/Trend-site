-- Harden the internal withdrawal decision helper.
-- REVIEW ONLY: branch draft; NOT applied to live Supabase.
-- Preserve the live contract: only postgres can execute this helper directly;
-- authenticated admins reach it through the SECURITY DEFINER admin wrapper.

begin;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $function$
    select exists (
        select 1
          from public.profiles p
         where p.id = auth.uid()
           and p.role = 'admin'
    );
$function$;

create or replace function public.decide_withdrawal(
    p_withdrawal_id uuid,
    p_approve boolean
)
returns void
language plpgsql
security definer
set search_path = public, pg_temp
as $function$
declare
    v_w public.withdrawals%rowtype;
    v_wallet_found boolean := false;
begin
    if auth.uid() is null or not public.is_admin() then
        raise exception 'تأكيد السحب لصاحب الموقع بس';
    end if;

    if p_approve is null then
        raise exception 'قرار السحب غير صالح';
    end if;

    select *
      into v_w
      from public.withdrawals
     where id = p_withdrawal_id
     for update;

    if not found then
        raise exception 'طلب السحب مش موجود';
    end if;

    if v_w.status <> 'pending' then
        raise exception 'الطلب ده اتحسم قبل كده';
    end if;

    if v_w.amount is null or v_w.amount <= 0 then
        raise exception 'مبلغ طلب السحب غير صالح';
    end if;

    if p_approve is true then
        update public.withdrawals
           set status = 'paid',
               decided_at = now(),
               decided_by = auth.uid()
         where id = v_w.id;

        -- Zero is intentional: the amount was already reserved at request time.
        -- This row records settlement, not a second wallet debit.
        insert into public.transactions (user_id, kind, amount, ref_id, note)
        values (
            v_w.member_id,
            'withdrawal_paid',
            0,
            v_w.id,
            'تم تحويل مبلغ السحب'
        );
    else
        update public.wallets
           set available = coalesce(available, 0) + v_w.amount,
               updated_at = now()
         where user_id = v_w.member_id;

        get diagnostics v_wallet_found = row_count;
        if not v_wallet_found then
            raise exception 'محفظة صاحب طلب السحب غير موجودة؛ تم إلغاء الرفض لحماية المبلغ';
        end if;

        update public.withdrawals
           set status = 'rejected',
               decided_at = now(),
               decided_by = auth.uid()
         where id = v_w.id;

        insert into public.transactions (user_id, kind, amount, ref_id, note)
        values (
            v_w.member_id,
            'withdrawal_refund',
            v_w.amount,
            v_w.id,
            'طلب سحب اترفض — المبلغ رجع'
        );
    end if;
end;
$function$;

-- Keep the existing narrow execution contract.
revoke all on function public.is_admin() from public, anon, service_role;
grant execute on function public.is_admin() to authenticated, postgres;

revoke all on function public.decide_withdrawal(uuid, boolean)
    from public, anon, authenticated, service_role;
grant execute on function public.decide_withdrawal(uuid, boolean) to postgres;

commit;
