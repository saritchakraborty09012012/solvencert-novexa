-- ── Public aggregate of star feedback ───────────────────────────────────────
-- The feedback table is insert-only under RLS, so the /ratings page (and the
-- footer summary) read this SECURITY DEFINER function instead. It exposes
-- aggregates only — never who submitted what.
--
-- Applied to the live project as well; keep this file as the source of truth.

create or replace function public.get_feedback_stats()
returns jsonb
language sql
security definer
set search_path = public
stable
as $fn$
  with agg as (
    select
      count(*)::int as total,
      coalesce(round(avg(star_rating)::numeric, 2), 0) as average,
      count(*) filter (where star_rating = 5)::int as s5,
      count(*) filter (where star_rating = 4)::int as s4,
      count(*) filter (where star_rating = 3)::int as s3,
      count(*) filter (where star_rating = 2)::int as s2,
      count(*) filter (where star_rating = 1)::int as s1
    from public.feedback
    where star_rating between 1 and 5
  )
  select jsonb_build_object(
    'total', total,
    'average', average,
    'breakdown', jsonb_build_object('5', s5, '4', s4, '3', s3, '2', s2, '1', s1)
  )
  from agg;
$fn$;

revoke all on function public.get_feedback_stats() from public;
grant execute on function public.get_feedback_stats() to anon, authenticated;
