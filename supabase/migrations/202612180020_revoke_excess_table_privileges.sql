-- Remove non-row-level table capabilities accidentally granted to API roles.
-- Keep ordinary SELECT/INSERT/UPDATE/DELETE grants and all RLS policies unchanged.

begin;

revoke truncate, references, trigger, maintain
on all tables in schema public
from anon, authenticated;

-- The live default ACL for objects created by role postgres in public grants
-- TRUNCATE/REFERENCES/TRIGGER/MAINTAIN to API roles. Prevent recurrence.
alter default privileges for role postgres in schema public
revoke truncate, references, trigger, maintain on tables
from anon, authenticated;

commit;
