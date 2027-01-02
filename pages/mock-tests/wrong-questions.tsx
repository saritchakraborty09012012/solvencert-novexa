import { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import Layout from '@/components/layout/Layout';
import { useAuthStore } from '@/store/authStore';
import { getWrongQuestionsAsync, setStorageUserId, updateWrongQuestion } from '@/lib/mock-tests/storage';
import type { WrongQuestion } from '@/lib/mock-tests/types';
import { BookOpen, Loader2, CheckCircle2, RotateCcw, ChevronRight } from 'lucide-react';
import toast from 'react-hot-toast';

export default function MockWrongQuestionsPage() {
  const { user, isGuest, loading: authLoading } = useAuthStore();
  const [questions, setQuestions] = useState<WrongQuestion[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    if (!user || isGuest) { setLoading(false); return; }
    setLoading(true);
    setStorageUserId(user.id);
    const data = await getWrongQuestionsAsync();
    setQuestions(data);
    setLoading(false);
  }, [user, isGuest]);

  useEffect(() => {
    if (authLoading) return;
    load();
  }, [authLoading, load]);

  function toggleMastered(q: WrongQuestion) {
    const next = !q.mastered;
    setQuestions(prev => prev.map(item => item.id === q.id ? { ...item, mastered: next } : item));
    updateWrongQuestion(q.id, { mastered: next });
    toast.success(next ? 'Marked as mastered' : 'Moved back to review');
  }

  if (authLoading) {
    return (
      <Layout title="Wrong Questions | SolveNCERT" canonical="/mock-tests/wrong-questions">
        <div className="flex items-center justify-center min-h-[60vh]"><Loader2 size={28} className="animate-spin text-amber-500" /></div>
      </Layout>
    );
  }

  if (isGuest || !user) {
    return (
      <Layout title="Wrong Questions | SolveNCERT" canonical="/mock-tests/wrong-questions">
        <div className="max-w-screen-sm mx-auto px-6 py-20 text-center">
          <BookOpen size={32} className="mx-auto text-amber-500 mb-4" />
          <h1 className="text-xl font-display font-bold text-[var(--text-primary)] mb-2">Wrong Questions Review</h1>
          <p className="text-sm text-[var(--text-muted)] mb-6">Sign in to revisit questions you got wrong in mock tests.</p>
          <Link href="/mock-tests" className="btn-primary text-sm px-6">Go to Mock Tests <ChevronRight size={14} /></Link>
        </div>
      </Layout>
    );
  }

  const pending = questions.filter(q => !q.mastered).length;

  return (
    <Layout title="Wrong Questions | SolveNCERT" canonical="/mock-tests/wrong-questions">
      <div className="max-w-screen-md mx-auto px-4 sm:px-6 py-8">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h1 className="text-2xl font-display font-bold text-[var(--text-primary)] flex items-center gap-2">
              <BookOpen size={20} className="text-amber-500" /> Wrong Questions
            </h1>
            <p className="text-xs text-[var(--text-muted)] mt-1">{pending} to review &middot; {questions.length - pending} mastered</p>
          </div>
          <Link href="/mock-tests" className="text-xs font-medium text-amber-500 hover:text-amber-600">Back to Mock Tests</Link>
        </div>

        {loading ? (
          <div className="flex justify-center py-12"><Loader2 size={24} className="animate-spin text-amber-500" /></div>
        ) : questions.length === 0 ? (
          <div className="card p-10 text-center">
            <BookOpen size={32} className="mx-auto text-amber-300 mb-3" />
            <p className="font-semibold text-[var(--text-primary)] mb-1">No wrong questions yet</p>
            <p className="text-sm text-[var(--text-muted)] mb-4">Questions you answer incorrectly in mock tests will appear here.</p>
            <Link href="/mock-tests" className="btn-primary text-sm inline-flex">Start a Mock Test <ChevronRight size={14} /></Link>
          </div>
        ) : (
          <div className="space-y-3">
            {questions.map(q => (
              <div key={q.id} className={`card p-4 ${q.mastered ? 'opacity-70' : ''}`}>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1.5">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400 uppercase tracking-wide">
                        {q.subject}
                      </span>
                      {q.chapter && <span className="text-[10px] text-[var(--text-muted)]">{q.chapter}</span>}
                      <span className="text-[10px] text-[var(--text-muted)]">Seen {q.timesWrong}x &middot; Correct {q.timesCorrect}x</span>
                      {q.mastered && (
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400">
                          Mastered
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-medium text-[var(--text-primary)] whitespace-pre-wrap">{q.question}</p>
                    <div className="mt-2 text-xs space-y-1">
                      {q.selectedAnswer && (
                        <p className="text-red-500"><span className="font-semibold">Your answer:</span> {q.selectedAnswer}</p>
                      )}
                      <p className="text-emerald-600 dark:text-emerald-400"><span className="font-semibold">Correct answer:</span> {q.correctAnswer}</p>
                      {q.explanation && (
                        <p className="text-[var(--text-muted)]"><span className="font-semibold">Explanation:</span> {q.explanation}</p>
                      )}
                      {q.concept && (
                        <p className="text-[var(--text-muted)]"><span className="font-semibold">Concept:</span> {q.concept}</p>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={() => toggleMastered(q)}
                    className="p-2 rounded-lg border border-[var(--border)] hover:border-emerald-300 text-[var(--text-muted)] hover:text-emerald-500 transition-colors flex-shrink-0"
                    title={q.mastered ? 'Move back to review' : 'Mark as mastered'}
                  >
                    {q.mastered ? <RotateCcw size={14} /> : <CheckCircle2 size={14} />}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
