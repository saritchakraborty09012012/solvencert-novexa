import React from 'react';
import type { GetStaticProps } from 'next';
import { Star } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import RatingStars from '@/components/features/RatingStars';
import { getSupabase } from '@/lib/supabase';
import {
  FALLBACK_FEEDBACK_STATS,
  normalizeFeedbackStats,
  type FeedbackStats,
  type StarKey,
} from '@/lib/feedbackStats';

const STAR_KEYS: StarKey[] = ['5', '4', '3', '2', '1'];

export default function RatingsPage({ stats }: { stats: FeedbackStats }) {
  const max = Math.max(1, ...STAR_KEYS.map((key) => stats.breakdown[key]));
  const perfectPct = stats.total > 0 ? (stats.breakdown['5'] / stats.total) * 100 : 0;

  return (
    <Layout
      title="Ratings & Feedback | SolveNCERT"
      description="See how students rate SolveNCERT: average star rating, rating breakdown and the distribution of feedback submissions."
      canonical="/ratings"
    >
      <div className="max-w-screen-md mx-auto px-6 py-10">
        <div className="mb-6">
          <h1 className="text-2xl font-display font-bold text-[var(--text-primary)] flex items-center gap-2">
            <Star size={20} className="text-amber-400" fill="currentColor" /> Ratings
          </h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">
            Every star students give us, added up.
          </p>
        </div>

        {/* Average rating */}
        <section className="card p-6 sm:p-8">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--text-muted)]">
            Average feedback rating
          </p>
          <div className="mt-2 flex items-end gap-2">
            <span className="text-5xl font-display font-bold leading-none text-emerald-500">
              {stats.average.toFixed(2)}
            </span>
            <span className="text-xl text-[var(--text-muted)] mb-0.5">/ 5.00</span>
          </div>
          <RatingStars value={stats.average} size={22} className="mt-3" />
          <div className="mt-5 border-t border-[var(--border)] pt-4">
            <p className="text-sm text-[var(--text-secondary)]">
              <strong className="text-[var(--text-primary)]">{stats.total}</strong> feedback
              submissions
            </p>
          </div>
        </section>

        {/* Rating breakdown */}
        <section className="card p-6 mt-5">
          <h2 className="font-display font-semibold text-[var(--text-primary)]">
            Rating breakdown
          </h2>
          <table className="w-full mt-4 text-sm">
            <thead>
              <tr className="text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                <th className="text-left font-semibold pb-2">Rating</th>
                <th className="text-right font-semibold pb-2">Submissions</th>
              </tr>
            </thead>
            <tbody>
              {STAR_KEYS.map((key) => (
                <tr key={key} className="border-t border-[var(--border)]">
                  <td className="py-2.5">
                    <span className="flex items-center gap-2">
                      <RatingStars value={Number(key)} size={13} />
                      <span className="text-[var(--text-secondary)]">{key}</span>
                    </span>
                  </td>
                  <td className="py-2.5 text-right tabular-nums font-medium text-[var(--text-primary)]">
                    {stats.breakdown[key]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* Distribution */}
        <section className="card p-6 mt-5">
          <h2 className="font-display font-semibold text-[var(--text-primary)]">
            Distribution of {stats.total} feedback submissions
          </h2>

          <div className="mt-6 flex gap-3">
            <div className="flex h-44 w-6 flex-col justify-between text-right text-[10px] tabular-nums text-[var(--text-muted)]">
              {[max, Math.round(max * 0.75), Math.round(max * 0.5), Math.round(max * 0.25), 0].map(
                (value, i) => (
                  <span key={i}>{value}</span>
                ),
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="relative h-44 border-b border-[var(--border)]">
                {[25, 50, 75, 100].map((pct) => (
                  <span
                    key={pct}
                    aria-hidden="true"
                    className="absolute inset-x-0 border-t border-dashed border-[var(--border)]/70"
                    style={{ bottom: `${pct}%` }}
                  />
                ))}
                <div className="absolute inset-0 flex items-end gap-3 sm:gap-5">
                  {STAR_KEYS.map((key) => {
                    const count = stats.breakdown[key];
                    return (
                      <div key={key} className="group relative flex h-full flex-1 items-end justify-center">
                        <div
                          className="relative w-full max-w-[64px] rounded-t-md bg-blue-600/90 transition-colors group-hover:bg-blue-500"
                          style={{ height: `${count > 0 ? Math.max(4, (count / max) * 100) : 0}%` }}
                        >
                          <div className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 hidden -translate-x-1/2 whitespace-nowrap rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1.5 text-[11px] shadow-lg group-hover:block">
                            <span className="font-semibold text-[var(--text-primary)]">
                              {key} stars
                            </span>
                            <span className="block text-[var(--text-muted)]">
                              Submissions {count}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="mt-2 flex gap-3 sm:gap-5">
                {STAR_KEYS.map((key) => (
                  <span
                    key={key}
                    className="flex-1 text-center text-[11px] text-[var(--text-muted)]"
                  >
                    {key} star{key === '1' ? '' : 's'}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <p className="mt-6 text-sm leading-relaxed text-[var(--text-secondary)]">
            <strong className="text-[var(--text-primary)]">My takeaway:</strong>{' '}
            {perfectPct.toFixed(1)}% of submissions gave SolveNCERT a perfect 5-star rating.
            That&apos;s encouraging!
          </p>
        </section>
      </div>
    </Layout>
  );
}

export const getStaticProps: GetStaticProps<{ stats: FeedbackStats }> = async () => {
  let stats = FALLBACK_FEEDBACK_STATS;
  try {
    const { data, error } = await getSupabase().rpc('get_feedback_stats');
    if (!error) stats = normalizeFeedbackStats(data) ?? stats;
  } catch {
    /* keep the last known values */
  }
  return { props: { stats }, revalidate: 600 };
};
