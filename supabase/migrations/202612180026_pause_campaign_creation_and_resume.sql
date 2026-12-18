-- Temporary maintenance lock: keep campaigns stopped while end-to-end checks finish.
-- Existing campaigns remain paused; owners may still pause or cancel them.
-- Re-enable publishing/resume only after the application preview passes regression tests.
BEGIN;
REVOKE EXECUTE ON FUNCTION public.publish_task(text, text, text, integer, text, text[], text, text)
  FROM authenticated;
REVOKE EXECUTE ON FUNCTION public.publish_like_task(text, text, integer, text, text, text[], text)
  FROM authenticated;
REVOKE EXECUTE ON FUNCTION public.resume_task(uuid)
  FROM authenticated;
COMMIT;
