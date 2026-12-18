-- Harden withdrawal approval: require a real, request-scoped payout proof.
-- REVIEW ONLY: this migration is committed to the audit branch; it has NOT been
-- applied to the live Supabase project. Apply only after explicit owner approval.

begin;

create or replace function public.admin_decide_withdrawal(
    p_withdrawal_id uuid,
    p_approve boolean,
    p_note text default null,
    p_proof text default null
)
returns void
language plpgsql
security definer
set search_path = public, pg_temp
as $function$
declare
    v_proof text := nullif(btrim(coalesce(p_proof, '')), '');
    v_proof_object_locked boolean := false;
begin
    if auth.uid() is null or not public.is_admin() then
        raise exception 'تأكيد السحب لصاحب الموقع بس';
    end if;

    if p_approve is not true
       and coalesce(length(btrim(coalesce(p_note, ''))), 0) < 3 then
        raise exception 'سبب الرفض مطلوب (3 حروف على الأقل)';
    end if;

    if p_approve is true then
        if v_proof is null then
            raise exception 'صورة إثبات التحويل مطلوبة قبل اعتماد السحب';
        end if;

        -- The proof must be directly inside this withdrawal's folder.
        -- Restrict extensions and disallow nested/arbitrary paths.
        if v_proof !~* (
            '^' || p_withdrawal_id::text || '/[^/]+[.](jpg|png|webp)
        ) then
            raise exception 'مسار إثبات التحويل غير صالح أو لا يخص طلب السحب ده';
        end if;

        -- Lock the exact Storage object row so it cannot be deleted while
        -- this transaction validates and records the payout proof.
        select true
          into v_proof_object_locked
          from storage.objects o
         where o.bucket_id = 'pay-proofs'
           and o.name = v_proof
         for update;

        if not coalesce(v_proof_object_locked, false) then
            raise exception 'ملف إثبات التحويل مش موجود في مخزن الإثباتات';
        end if;
    end if;

    -- This function locks the withdrawal and rejects already-decided requests.
    perform public.decide_withdrawal(p_withdrawal_id, p_approve);

    update public.withdrawals
       set owner_note = nullif(btrim(coalesce(p_note, '')), ''),
           proof_path = case when p_approve is true then v_proof else null end
     where id = p_withdrawal_id;
end;
$function$;

-- Preserve the live RPC contract: authenticated admins invoke the wrapper.
revoke all on function public.admin_decide_withdrawal(uuid, boolean, text, text)
    from public, anon, service_role;
grant execute on function public.admin_decide_withdrawal(uuid, boolean, text, text)
    to authenticated;

commit;

        ) then
            raise exception 'مسار إثبات التحويل غير صالح أو لا يخص طلب السحب ده';
        end if;

        -- Lock the exact Storage object row so it cannot be deleted while
        -- this transaction validates and records the payout proof.
        select true
          into v_proof_object_locked
          from storage.objects o
         where o.bucket_id = 'pay-proofs'
           and o.name = v_proof
         for update;

        if not coalesce(v_proof_object_locked, false) then
            raise exception 'ملف إثبات التحويل مش موجود في مخزن الإثباتات';
        end if;
    end if;

    -- This function locks the withdrawal and rejects already-decided requests.
    perform public.decide_withdrawal(p_withdrawal_id, p_approve);

    update public.withdrawals
       set owner_note = nullif(btrim(coalesce(p_note, '')), ''),
           proof_path = case when p_approve is true then v_proof else null end
     where id = p_withdrawal_id;
end;
$function$;

-- Preserve the live RPC contract: authenticated admins invoke the wrapper.
revoke all on function public.admin_decide_withdrawal(uuid, boolean, text, text)
    from public, anon, service_role;
grant execute on function public.admin_decide_withdrawal(uuid, boolean, text, text)
    to authenticated;

commit;
