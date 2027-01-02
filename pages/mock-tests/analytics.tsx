import { useEffect, useState } from 'react';
import Link from 'next/link';
import Layout from '@/components/layout/Layout';
import { useAuthStore } from '@/store/authStore';
import { getTestResultsAsync, setStorageUserId } from '@/lib/mock-tests/storage';
import type { TestResult } from '@/lib/mock-tests/types';
import { BarChart3, Loader2, ChevronRight, Target, Trophy, ClipboardCheck } from 'lucide-react';

interface SubjectRow {
  subject: string;
  tests: number;
  avgPercentage: number;
  bestPercentage: number;
}

export default function MockTestAnalyticsPage() {
  const { user, isGuest, loading: authLoading } = useAuthStore();
  const [results, setResults] = useState<TestResult[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (authLoading) return;
    if (isGuest || !user) { setLoading(false); return; }
    let cancelled = false;
    (async () => {
      setLoading(true);
      setStorageUserId(user.id);
      const data = await getTestResultsAsync();
      if (!cancelled) {
        setResults(data);
        setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [authLoading, isGuest, user]);

  if (authLoading) {
    return (
      <Layout title="Mock Test Analytics | SolveNCERT" canonical="/mock-tests/analytics">
        <div className="flex items-center justify-center min-h-[60vh]"><Loader2 size={28} className="animate-spin text-amber-500" /></div>
      </Layout>
    );
  }

  if (isGuest || !user) {
    return (
      <Layout title="Mock Test Analytics | SolveNCERT" canonical="/mock-tests/analytics">
        <div className="max-w-screen-sm mx-auto px-6 py-20 text-center">
          <BarChart3 size={32} className="mx-auto text-amber-500 mb-4" />
          <h1 className="text-xl font-display font-bold text-[var(--text-primary)] mb-2">Mock Test Analytics</h1>
          <p className="text-sm text-[var(--text-muted)] mb-6">Sign in to see performance insights across your mock tests.</p>
          <Link href="/mock-tests" className="btn-primary text-sm px-6">Go to Mock Tests <ChevronRight size={14} /></Link>
        </div>
      </Layout>
    );
  }

  const totalTests = results.length;
  const avgPercentage = totalTests > 0 ? Math.round(results.reduce((s, r) => s + (r.percentage || 0), 0) / totalTests) : 0;
  const avgAccuracy = totalTests > 0 ? Math.round(results.reduce((s, r) => s + (r.accuracy || 0), 0) / totalTests) : 0;
  const bestPercentage = totalTests > 0 ? Math.max(...results.map(r => r.percentage || 0)) : 0;

  const subjectMap: Record<string, { tests: number; total: number; best: number }> = {};
  for (const r of results) {
    const subject = r.config?.subject || 'Other';
    if (!subjectMap[subject]) subjectMap[subject] = { tests: 0, total: 0, best: 0 };
    subjectMap[subject].tests += 1;
    subjectMap[subject].total += r.percentage || 0;
    subjectMap[subject].best = Math.max(subjectMap[subject].best, r.percentage || 0);
  }
  const subjects: SubjectRow[] = Object.entries(subjectMap)
    .map(([subject, v]) => ({
      subject,
      tests: v.tests,
      avgPercentage: Math.round(v.total / v.tests),
      bestPercentage: Math.round(v.best),
    }))
    .sort((a, b) => b.avgPercentage - a.avgPercentage);

  const recent = results.slice(0, 10);

  return (
    <Layout title="Mock Test Analytics | SolveNCERT" canonical="/mock-tests/analytics">
      <div className="max-w-screen-md mx-auto px-4 sm:px-6 py-8">
        <div className="flex items-center justify-between mb-5">
          <h1 className="text-2xl font-display font-bold text-[var(--text-primary)] flex items-center gap-2">
            <BarChart3 size={20} className="text-amber-500" /> Mock Test Analytics
          </h1>
          <Link href="/mock-tests" className="text-xs font-medium text-amber-500 hover:text-amber-600">Back to Mock Tests</Link>
        </div>

        {loading ? (
          <div className="flex justify-center py-12"><Loader2 size={24} className="animate-spin text-amber-500" /></div>
        ) : totalTests === 0 ? (
          <div className="card p-10 text-center">
            <ClipboardCheck size={32} className="mx-auto text-amber-300 mb-3" />
            <p className="font-semibold text-[var(--text-primary)] mb-1">No data yet</p>
            <p className="text-sm text-[var(--text-muted)] mb-4">Complete a mock test to unlock your analytics.</p>
            <Link href="/mock-tests" className="btn-primary text-sm inline-flex">Start a Mock Test <ChevronRight size={14} /></Link>
          </div>
        ) : (
          <div className="space-y-5">
            <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'Tests Taken', value: String(totalTests), icon: ClipboardCheck },
                { label: 'Avg Score', value: `${avgPercentage}%`, icon: Trophy },
                { label: 'Avg Accuracy', value: `${avgAccuracy}%`, icon: Target },
                { label: 'Best Score', value: `${Math.round(bestPercentage)}%`, icon: Trophy },
              ].map(({ label, value, icon: Icon }) => (
                <div key={label} className="card p-4">
                  <Icon size={18} className="text-amber-500 mb-2" />
                  <p className="text-[11px] text-[var(--text-muted)] uppercase tracking-wide">{label}</p>
                  <p className="text-lg font-bold text-[var(--text-primary)]">{value}</p>
                </div>
              ))}
            </section>

            <section className="card p-5">
              <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-3">By Subject</h2>
              <div className="space-y-2.5">
                {subjects.map(s => (
                  <div key={s.subject} className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[var(--text-primary)] truncate">{s.subject}</p>
                      <p className="text-[11px] text-[var(--text-muted)]">{s.tests} test{s.tests !== 1 ? 's' : ''} &middot; best {s.bestPercentage}%</p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <div className="w-24 h-2 rounded-full bg-[var(--surface-2)] overflow-hidden">
                        <div className="h-full rounded-full bg-amber-500" style={{ width: `${Math.min(100, s.avgPercentage)}%` }} />
                      </div>
                      <span className="text-xs font-semibold text-[var(--text-primary)] w-9 text-right">{s.avgPercentage}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="card p-5">
              <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-3">Recent Tests</h2>
              <div className="space-y-2">
                {recent.map(r => (
                  <div key={r.id} className="flex items-center justify-between text-xs py-1.5 border-b border-[var(--border)] last:border-0">
                    <span className="text-[var(--text-secondary)]">
                      {r.config?.subject || 'Mock Test'} &middot; {r.submittedAt ? new Date(r.submittedAt).toLocaleDateString() : ''}
                    </span>
                    <span className="font-semibold text-[var(--text-primary)]">{Math.round(r.percentage)}%</span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}
      </div>
    </Layout>
  );
}
