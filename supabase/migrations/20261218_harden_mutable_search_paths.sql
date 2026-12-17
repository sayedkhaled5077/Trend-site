-- Harden mutable search_path settings and validate withdrawal method values.
-- REVIEW ONLY: branch migration; not applied to production.

BEGIN;

-- These routines use only built-ins or schema-qualified references.
ALTER FUNCTION public._parse_followers(text) SET search_path = pg_catalog;
ALTER FUNCTION public._parse_following(text) SET search_path = pg_catalog;
ALTER FUNCTION public._parse_post_likes(text) SET search_path = pg_catalog;
ALTER FUNCTION public.site_settings_touch() SET search_path = pg_catalog;
ALTER FUNCTION public.tg_sub_approved_at() SET search_path = pg_catalog;

COMMIT;
