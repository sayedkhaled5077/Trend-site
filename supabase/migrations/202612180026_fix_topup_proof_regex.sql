-- Fix the literal-dot regex in top-up proof paths.
-- The doubled backslash version rejected valid .jpg/.png/.webp paths
-- under standard_conforming_strings and blocked legitimate top-up approvals.

create or replace function public.request_topup(
    p_amount numeric,
    p_note text default null,
    p_pay_from text default null,
    p_proof_path text default null
)
returns uuid
language plpgsql
security definer
set search_path to 'public', 'pg_temp'
as $function$
declare
    v_uid uuid := auth.uid();
    v_id uuid;
    v_amount numeric;
    v_pay text;
    v_proof text;
begin
    if v_uid is null then
        raise exception 'لازم تدخل بحسابك الأول';
    end if;

    v_amount := round(coalesce(p_amount, 0), 2);
    if v_amount <= 0 then
        raise exception 'اكتب مبلغ صحيح';
    end if;
    if v_amount > 100000 then
        raise exception 'المبلغ كبير أكتر من المسموح';
    end if;

    v_pay := nullif(btrim(coalesce(p_pay_from, '')), '');
    v_proof := nullif(btrim(coalesce(p_proof_path, '')), '');

    if v_proof is null then
        raise exception 'صورة إثبات التحويل مطلوبة';
    end if;

    if v_proof !~ ('^' || v_uid::text || '/topup-[0-9]+-[A-Za-z0-9]+[.](jpg|png|webp)$') then
        raise exception 'مسار صورة التحويل غير صالح أو لا يخصك';
    end if;

    if not exists (
        select 1 from storage.objects o
        where o.bucket_id = 'topup-proofs' and o.name = v_proof
    ) then
        raise exception 'صورة إثبات التحويل مش موجودة في مخزن الملفات';
    end if;

    insert into public.topup_requests(member_id, amount, note, pay_from, proof_path)
    values (v_uid, v_amount, nullif(btrim(coalesce(p_note, '')), ''), left(v_pay, 200), v_proof)
    returning id into v_id;

    return v_id;
end;
$function$;

create or replace function public.admin_topup_decide(
    p_id uuid,
    p_approve boolean,
    p_note text default null
)
returns numeric
language plpgsql
security definer
set search_path to 'public', 'pg_temp'
as $function$
declare
    v_uid uuid := auth.uid();
    v_row public.topup_requests%rowtype;
    v_proof text;
    v_proof_object_locked boolean := false;
begin
    if v_uid is null or not exists (
        select 1 from public.profiles p where p.id = v_uid and p.role = 'admin'
    ) then
        raise exception 'الصفحة دي لصاحب الموقع بس';
    end if;

    select * into v_row
    from public.topup_requests
    where id = p_id
    for update;

    if not found then
        raise exception 'الطلب مش موجود';
    end if;
    if v_row.status <> 'pending' then
        raise exception 'الطلب ده اتقرر خلاص';
    end if;
    if p_approve is null then
        raise exception 'قرار الشحن غير صالح';
    end if;

    if p_approve is true then
        v_proof := nullif(btrim(coalesce(v_row.proof_path, '')), '');

        if v_proof is null or v_proof !~ (
            '^' || v_row.member_id::text || '/(' ||
            p_id::text || '|topup-[A-Za-z0-9-]+)[.](jpg|png|webp)$'
        ) then
            raise exception 'لا يمكن شحن الرصيد بدون صورة إثبات تخص العضو وطلب الشحن';
        end if;

        select true into v_proof_object_locked
        from storage.objects o
        where o.bucket_id = 'topup-proofs' and o.name = v_proof
        for update;

        if not coalesce(v_proof_object_locked, false) then
            raise exception 'صورة إثبات الشحن مش موجودة في مخزن الملفات';
        end if;

        if exists (
            select 1 from public.topup_requests t
            where t.proof_path = v_proof and t.id <> p_id
        ) then
            raise exception 'صورة الإثبات دي مستخدمة في طلب شحن تاني';
        end if;

        update public.wallets
        set campaign_available = coalesce(campaign_available, 0) + v_row.amount,
            updated_at = now()
        where user_id = v_row.member_id;

        if not found then
            insert into public.wallets(user_id, available, pending, escrow, campaign_available)
            values (v_row.member_id, 0, 0, 0, v_row.amount);
        end if;

        insert into public.transactions(user_id, kind, amount, ref_id, note)
        values (
            v_row.member_id, 'topup', v_row.amount, p_id,
            'شحن رصيد الحملات' || coalesce(' — ' || nullif(btrim(coalesce(p_note, '')), ''), '')
        );
    end if;

    update public.topup_requests
    set status = case when p_approve then 'approved' else 'rejected' end,
        owner_note = nullif(btrim(coalesce(p_note, '')), ''),
        decided_at = now(),
        decided_by = v_uid
    where id = p_id;

    return v_row.amount;
end;
$function$;

revoke all on function public.request_topup(numeric,text,text,text) from public, anon, service_role;
grant execute on function public.request_topup(numeric,text,text,text) to authenticated;
revoke all on function public.admin_topup_decide(uuid,boolean,text) from public, anon;
grant execute on function public.admin_topup_decide(uuid,boolean,text) to authenticated;
