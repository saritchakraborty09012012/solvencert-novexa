-- ═══════════════════════════════════════════════════════════════════════════
-- V20 — QUERY VISITOR ID (device-local reply targeting)
-- Adds an anonymous visitor_id to queries so a reply can be shown only on the
-- browser that submitted it. No auth/users tables are touched. Existing
-- INSERT-only RLS policy is unchanged; no SELECT policy is added (admin only).
-- ═══════════════════════════════════════════════════════════════════════════

ALTER TABLE public.queries
  ADD COLUMN IF NOT EXISTS visitor_id text;

CREATE INDEX IF NOT EXISTS queries_visitor_id_idx ON public.queries (visitor_id);
