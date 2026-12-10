import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

// ── Star feedback aggregates ────────────────────────────────────────────────
// Served by the get_feedback_stats() RPC (supabase/migrations_v20_feedback_stats.sql)
// because the feedback table itself is insert-only under RLS.

export type StarKey = '5' | '4' | '3' | '2' | '1';

export interface FeedbackStats {
  total: number;
  average: number;
  breakdown: Record<StarKey, number>;
}

/** Last known values; used if the aggregate RPC is unreachable. */
export const FALLBACK_FEEDBACK_STATS: FeedbackStats = {
  total: 23,
  average: 4.52,
  breakdown: { '5': 19, '4': 0, '3': 2, '2': 1, '1': 1 },
};

const CACHE_KEY = 'sn_feedback_stats_v1';
const CACHE_TTL_MS = 30 * 60 * 1000;

export function normalizeFeedbackStats(raw: unknown): FeedbackStats | null {
  if (!raw || typeof raw !== 'object') return null;
  const value = raw as { total?: unknown; average?: unknown; breakdown?: Record<string, unknown> };
  const total = Number(value.total);
  const average = Number(value.average);
  if (!Number.isFinite(total) || !Number.isFinite(average)) return null;
  const b = value.breakdown ?? {};
  const count = (key: StarKey) => {
    const n = Number(b[key]);
    return Number.isFinite(n) && n > 0 ? n : 0;
  };
  return {
    total,
    average,
    breakdown: { '5': count('5'), '4': count('4'), '3': count('3'), '2': count('2'), '1': count('1') },
  };
}

/** Read the aggregate directly. Returns null on any failure. */
export async function fetchFeedbackStats(): Promise<FeedbackStats | null> {
  try {
    const { data, error } = await supabase.rpc('get_feedback_stats');
    if (error) return null;
    return normalizeFeedbackStats(data);
  } catch {
    return null;
  }
}

function readCache(): FeedbackStats | null {
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { savedAt?: unknown; stats?: unknown };
    const savedAt = Number(parsed.savedAt);
    if (!Number.isFinite(savedAt) || Date.now() - savedAt > CACHE_TTL_MS) return null;
    return normalizeFeedbackStats(parsed.stats);
  } catch {
    return null;
  }
}

function writeCache(stats: FeedbackStats) {
  try {
    window.localStorage.setItem(CACHE_KEY, JSON.stringify({ savedAt: Date.now(), stats }));
  } catch {
    /* ignore */
  }
}

/**
 * Footer summary. Cached for 30 minutes per browser; returns null until the
 * first value is available (the caller renders a neutral link meanwhile).
 */
export function useFeedbackStats(): FeedbackStats | null {
  const [stats, setStats] = useState<FeedbackStats | null>(null);

  useEffect(() => {
    const cached = readCache();
    if (cached) {
      setStats(cached);
      return;
    }
    let cancelled = false;
    fetchFeedbackStats().then((fresh) => {
      if (cancelled || !fresh) return;
      setStats(fresh);
      writeCache(fresh);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return stats;
}
