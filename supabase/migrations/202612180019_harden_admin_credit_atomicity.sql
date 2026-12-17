-- Make admin credits lock and validate the wallet row before writing the ledger.
-- Preserve the existing admin-only authorization, bucket names, limits and ledger kind.

begin;

create or replace function public.admin_credit(
    p_user uuid,
    p_amount numeric,
    p_bucket text,
    p_note text
)
returns void
language plpgsql
security definer
set search_path = public, pg_temp
as $function$
declare
    v_note text := coalesce(nullif(trim(p_note), ''), '');
    v_amount numeric;
    v_wallet_user uuid;
    v_uid uuid := auth.uid();
begin
    if not public.is_admin() then
        raise exception 'تعديل الأرصدة لصاحب الموقع بس';
    end if;

    if p_amount is null or p_amount <= 0 or p_amount > 100000 then
        raise exception 'المبلغ لازم يكون بين 1 و 100000';
    end if;

    v_amount := round(p_amount, 2);
    if v_amount <= 0 then
        raise exception 'المبلغ بعد التقريب لازم يكون أكبر من صفر';
    end if;

    if v_note = '' then
        raise exception 'اكتب ملاحظة (مرجع التحصيل) قبل ما تزوّد الرصيد';
    end if;

    if p_bucket is null or p_bucket not in ('campaign', 'earnings') then
        raise exception 'الرصيد لازم يكون campaign أو earnings';
    end if;

    -- Lock the exact wallet row so deletion/absence cannot leave a ledger-only credit.
    select w.user_id
      into v_wallet_user
      from public.wallets w
     where w.user_id = p_user
     for update;

    if v_wallet_user is null then
        raise exception 'الحساب ده ملوش محفظة';
    end if;

    if p_bucket = 'campaign' then
        update public.wallets
           set campaign_available = campaign_available + v_amount,
               updated_at = now()
         where user_id = p_user;
    else
        update public.wallets
           set available = available + v_amount,
               updated_at = now()
         where user_id = p_user;
    end if;

    if not found then
        raise exception 'تعذر تحديث المحفظة؛ لم يتم تسجيل الحركة';
    end if;

    insert into public.transactions (user_id, kind, amount, ref_id, note, created_by)
    values (p_user, 'admin_adjust', v_amount, null, v_note, v_uid);
end;
$function$;

revoke all on function public.admin_credit(uuid, numeric, text, text) from public, anon;
grant execute on function public.admin_credit(uuid, numeric, text, text) to authenticated;

commit;
