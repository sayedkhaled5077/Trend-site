-- Remove non-row-level table capabilities accidentally granted to API roles.
-- Keep ordinary SELECT/INSERT/UPDATE/DELETE grants and all RLS policies unchanged.

BEGIN;

-- Restrict this to base and partitioned tables. Views are intentionally skipped.
DO $migration$
DECLARE
    v_table record;
BEGIN
    FOR v_table IN
        SELECT n.nspname, c.relname
          FROM pg_catalog.pg_class c
          JOIN pg_catalog.pg_namespace n ON n.oid = c.relnamespace
         WHERE n.nspname = 'public'
           AND c.relkind IN ('r', 'p')
    LOOP
        EXECUTE format(
            'REVOKE TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON TABLE %I.%I FROM anon, authenticated',
            v_table.nspname,
            v_table.relname
        );
    END LOOP;
END;
$migration$;

-- The live default ACL for objects created by role postgres in public grants
-- TRUNCATE/REFERENCES/TRIGGER/MAINTAIN to API roles. Prevent recurrence for
-- future postgres-created public tables.
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public
REVOKE TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON TABLES
FROM anon, authenticated;

COMMIT;
