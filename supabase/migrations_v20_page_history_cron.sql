-- Activity history auto-delete: remove only expired, non-archived page_history rows.
-- Respects each user's history_retention_days and history_keep_forever.
-- Reads profiles only; never updates or deletes profile rows.
-- Applied via Supabase MCP on 2026-12-12.

do $$
declare jid bigint;
begin
  select jobid into jid from cron.job where jobname = 'expire-page-history';
  if jid is not null then perform cron.unschedule(jid); end if;
  perform cron.schedule(
    'expire-page-history',
    '17 3 * * *',
    $cmd$
      delete from public.page_history h
      using public.profiles p
      where h.user_id = p.id
        and h.archived = false
        and coalesce(p.history_keep_forever, false) = false
        and h.created_at < now() - make_interval(days => coalesce(p.history_retention_days, 30));
    $cmd$
  );
end $$;
