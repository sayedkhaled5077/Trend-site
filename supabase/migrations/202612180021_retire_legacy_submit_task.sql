-- Retire the legacy task submission RPC.
-- The frontend uses submit_task_pending, which binds a verified member-owned
-- TikTok account. The legacy function inserts submissions without an account id,
-- so the verified-account trigger intentionally skips it.

begin;

revoke all on function public.submit_task(uuid, integer, text)
from public, anon, authenticated, service_role;

commit;
