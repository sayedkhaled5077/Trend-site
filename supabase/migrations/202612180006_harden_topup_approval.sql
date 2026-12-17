-- Harden top-up approval: require a real, request-scoped proof and link ledger row.
-- REVIEW ONLY: committed to the audit branch; NOT applied to live Supabase.
-- Apply only after explicit owner approval and schema/grant review.

begin;

create or replace function public.admin_topup_decide(
    p_id uuid,
    p_approve boolean,
    p_note text default null
)
returns numeric
language plpgsql
security definer
set search_path = public, pg_temp
as $function$
declare
    v_uid uuid := auth.uid();
    v_row public.topup_requests%rowtype;
    v_proof text;
    v_proof_object_locked boolean := false;
begin
    if v_uid is null or not exists (
        select 1
          from public.profiles p
         where p.id = v_uid
           and p.role = 'admin'
    ) then
        raise exception 'الصفحة دي لصاحب الموقع بس';
    end if;

    select *
      into v_row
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

        -- Accept canonical request paths and the existing unique draft-upload path.
        if v_proof is null
           or v_proof !~ (
               '^' || v_row.member_id::text || '/' ||
               '(' || p_id::text || '|topup-[A-Za-z0-9-]+)' ||
               '\.(jpg|png|webp)$'
           ) then
            raise exception 'لا يمكن شحن الرصيد بدون صورة إثبات تخص العضو وطلب الشحن';
        end if;

        -- Lock the Storage object row first. This serializes approvals that try
        -- to reuse the same proof path, closing the check-then-credit race.
        select true
          into v_proof_object_locked
          from storage.objects o
         where o.bucket_id = 'topup-proofs'
           and o.name = v_proof
         for update;

        if not coalesce(v_proof_object_locked, false) then
            raise exception 'صورة إثبات الشحن مش موجودة في مخزن الملفات';
        end if;

        -- Never allow the same stored proof to back multiple top-up requests.
        -- The object-row lock above serializes this check for the same path.
        if exists (
            select 1
              from public.topup_requests t
             where t.proof_path = v_proof
               and t.id <> p_id
        ) then
            raise exception 'صورة الإثبات دي مستخدمة في طلب شحن تاني';
        end if;

        update public.wallets
           set campaign_available = coalesce(campaign_available, 0) + v_row.amount,
               updated_at = now()
         where user_id = v_row.member_id;

        if not found then
            insert into public.wallets (
                user_id, available, pending, escrow, campaign_available
            )
            values (v_row.member_id, 0, 0, 0, v_row.amount);
        end if;

        insert into public.transactions (user_id, kind, amount, ref_id, note)
        values (
            v_row.member_id,
            'topup',
            v_row.amount,
            p_id,
            'شحن رصيد الحملات' ||
            coalesce(' — ' || nullif(btrim(coalesce(p_note, '')), ''), '')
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

-- Preserve the authenticated-only RPC surface reported for the live function.
revoke all on function public.admin_topup_decide(uuid, boolean, text)
    from public, anon, service_role;
grant execute on function public.admin_topup_decide(uuid, boolean, text)
    to authenticated;

commit;
