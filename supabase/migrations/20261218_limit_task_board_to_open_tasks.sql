-- Keep task-board views limited to currently open tasks.
-- These views intentionally remain owner-executed because authenticated users
-- do not have direct SELECT on all underlying task/profile columns.
CREATE OR REPLACE VIEW public.task_board AS
 SELECT t.id,
    t.advertiser_id,
    t.title,
    t.category,
    t.brief,
    t.steps,
    t.proof,
    t.reward,
    t.slots,
    t.status,
    t.created_at,
    t.platform,
    t.interaction,
    COALESCE(( SELECT sum(s.units) AS sum
           FROM public.submissions s
          WHERE s.task_id = t.id AND s.status <> 'rejected'::public.submission_status), 0::bigint)::integer AS taken,
    t.slots - COALESCE(( SELECT sum(s.units) AS sum
           FROM public.submissions s
          WHERE s.task_id = t.id AND s.status <> 'rejected'::public.submission_status), 0::bigint)::integer AS slots_left,
    p.name AS advertiser_name,
    t.target_username
   FROM public.tasks t
     JOIN public.profiles p ON p.id = t.advertiser_id
  WHERE t.follower_baseline IS NOT NULL
    AND t.status = 'open';

CREATE OR REPLACE VIEW public.task_board2 AS
 SELECT t.id,
    t.advertiser_id,
    t.title,
    t.category,
    t.brief,
    t.steps,
    t.proof,
    t.reward,
    t.slots,
    t.status,
    t.created_at,
    t.platform,
    t.interaction,
    COALESCE(( SELECT sum(s.units) AS sum
           FROM public.submissions s
          WHERE s.task_id = t.id AND s.status <> 'rejected'::public.submission_status), 0::bigint)::integer AS taken,
    t.slots - COALESCE(( SELECT sum(s.units) AS sum
           FROM public.submissions s
          WHERE s.task_id = t.id AND s.status <> 'rejected'::public.submission_status), 0::bigint)::integer AS slots_left,
    p.name AS advertiser_name,
    t.target_username,
    t.post_url
   FROM public.tasks t
     JOIN public.profiles p ON p.id = t.advertiser_id
  WHERE (t.follower_baseline IS NOT NULL OR t.likes_baseline IS NOT NULL)
    AND t.status = 'open';
