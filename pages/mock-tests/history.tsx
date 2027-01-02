import { useEffect, useState } from 'react';
import Link from 'next/link';
import Layout from '@/components/layout/Layout';
import { useAuthStore } from '@/store/authStore';
import { getTestResultsAsync, setStorageUserId } from '@/lib/mock-tests/storage';
import type { TestResult } from '@/lib/mock-tests/types';
import { History, Loader2, ChevronRight, ClipboardCheck, Clock, Target } from 'lucide-react';

function formatDuration(seconds: number): string {
  const m = Math.floor((seconds || 0) / 60);
  const s = Math.floor((seconds || 0) % 60);
  return m > 0 ? `${m}m ${s}s` : `${s}s`;
}

export default function MockTestHistoryPage() {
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
      <Layout title="Mock Test History | SolveNCERT" canonical="/mock-tests/history">
        <div className="flex items-center justify-center min-h-[60vh]"><Loader2 size={28} className="animate-spin text-amber-500" /></div>
      </Layout>
    );
  }

  if (isGuest || !user) {
    return (
      <Layout title="Mock Test History | SolveNCERT" canonical="/mock-tests/history">
        <div className="max-w-screen-sm mx-auto px-6 py-20 text-center">
          <History size={32} className="mx-auto text-amber-500 mb-4" />
          <h1 className="text-xl font-display font-bold text-[var(--text-primary)] mb-2">Mock Test History</h1>
          <p className="text-sm text-[var(--text-muted)] mb-6">Sign in to review your past mock test attempts and scores.</p>
          <Link href="/mock-tests" className="btn-primary text-sm px-6">Go to Mock Tests <ChevronRight size={14} /></Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="Mock Test History | SolveNCERT" canonical="/mock-tests/history">
      <div className="max-w-screen-md mx-auto px-4 sm:px-6 py-8">
        <div className="flex items-center justify-between mb-5">
          <h1 className="text-2xl font-display font-bold text-[var(--text-primary)] flex items-center gap-2">
            <History size={20} className="text-amber-500" /> Mock Test History
          </h1>
          <Link href="/mock-tests" className="text-xs font-medium text-amber-500 hover:text-amber-600">Back to Mock Tests</Link>
        </div>

        {loading ? (
          <div className="flex justify-center py-12"><Loader2 size={24} className="animate-spin text-amber-500" /></div>
        ) : results.length === 0 ? (
          <div className="card p-10 text-center">
            <ClipboardCheck size={32} className="mx-auto text-amber-300 mb-3" />
            <p className="font-semibold text-[var(--text-primary)] mb-1">No mock tests yet</p>
            <p className="text-sm text-[var(--text-muted)] mb-4">Take your first mock test to see your history here.</p>
            <Link href="/mock-tests" className="btn-primary text-sm inline-flex">Start a Mock Test <ChevronRight size={14} /></Link>
          </div>
        ) : (
          <div className="space-y-3">
            {results.map(r => (
              <div key={r.id} className="card p-4">
                <div className="flex items-start justify-between gap-3 flex-wrap">
                  <div>
                    <p className="text-sm font-semibold text-[var(--text-primary)]">
                      {r.config?.subject || 'Mock Test'} &middot; {r.score}/{r.totalMarks} marks
                    </p>
                    <p className="text-[11px] text-[var(--text-muted)] mt-0.5">
                      {r.submittedAt ? new Date(r.submittedAt).toLocaleString() : ''}
                    </p>
                  </div>
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-lg ${
                    r.percentage >= 80 ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400'
                    : r.percentage >= 60 ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400'
                    : r.percentage >= 40 ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400'
                    : 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400'
                  }`}>
                    {Math.round(r.percentage)}%
                  </span>
                </div>
                <div className="flex flex-wrap gap-3 mt-3 text-[11px] text-[var(--text-muted)]">
                  <span className="flex items-center gap-1"><Target size={12} /> Accuracy {Math.round(r.accuracy)}%</span>
                  <span className="flex items-center gap-1"><Clock size={12} /> {formatDuration(r.timeTaken)}</span>
                  <span>Correct {r.correctAnswers}</span>
                  <span>Incorrect {r.incorrectAnswers}</span>
                  <span>Skipped {r.skippedQuestions}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
