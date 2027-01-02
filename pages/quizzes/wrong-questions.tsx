import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Layout from '@/components/layout/Layout';
import { useAuthStore } from '@/store/authStore';
import { supabase } from '@/lib/supabase';
import { BookOpen, Loader2, CheckCircle2, RotateCcw, Trash2, ChevronRight } from 'lucide-react';
import toast from 'react-hot-toast';

interface WrongQuestionRow {
  id: string;
  question_text: string;
  question_type: string;
  subject: string;
  chapter: string | null;
  correct_answer: string;
  student_answer: string | null;
  explanation: string;
  related_concept: string;
  times_seen: number;
  times_correct: number;
  mastered: boolean;
  last_seen_at: string;
}

export default function QuizWrongQuestionsPage() {
  const { user, isGuest, loading: authLoading } = useAuthStore();
  const [rows, setRows] = useState<WrongQuestionRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [subjectFilter, setSubjectFilter] = useState('All');
  const [busyId, setBusyId] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!user || isGuest) { setLoading(false); return; }
    setLoading(true);
    const { data, error } = await supabase
      .from('wrong_questions')
      .select('id, question_text, question_type, subject, chapter, correct_answer, student_answer, explanation, related_concept, times_seen, times_correct, mastered, last_seen_at')
      .eq('user_id', user.id)
      .order('last_seen_at', { ascending: false })
      .limit(200);
    if (error) {
      console.error('Failed to load wrong questions:', error.message);
      toast.error('Could not load wrong questions.');
    }
    setRows((data as WrongQuestionRow[]) || []);
    setLoading(false);
  }, [user, isGuest]);

  useEffect(() => { load(); }, [load]);

  async function toggleMastered(row: WrongQuestionRow) {
    if (!user) return;
    setBusyId(row.id);
    const { error } = await supabase
      .from('wrong_questions')
      .update({ mastered: !row.mastered, updated_at: new Date().toISOString() })
      .eq('id', row.id)
      .eq('user_id', user.id);
    setBusyId(null);
    if (error) { toast.error('Could not update question.'); return; }
    setRows(prev => prev.map(r => r.id === row.id ? { ...r, mastered: !row.mastered } : r));
    toast.success(!row.mastered ? 'Marked as mastered' : 'Moved back to review');
  }

  async function removeRow(id: string) {
    if (!user) return;
    setBusyId(id);
    const { error } = await supabase.from('wrong_questions').delete().eq('id', id).eq('user_id', user.id);
    setBusyId(null);
    if (error) { toast.error('Could not delete question.'); return; }
    setRows(prev => prev.filter(r => r.id !== id));
    toast.success('Question removed');
  }

  if (authLoading) {
    return (
      <Layout title="Wrong Questions | SolveNCERT" canonical="/quizzes/wrong-questions">
        <div className="flex items-center justify-center min-h-[60vh]">
          <Loader2 size={28} className="animate-spin text-amber-500" />
        </div>
      </Layout>
    );
  }

  if (isGuest || !user) {
    return (
      <Layout title="Wrong Questions | SolveNCERT" canonical="/quizzes/wrong-questions">
        <div className="max-w-screen-sm mx-auto px-6 py-20 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-100 dark:border-amber-900 mb-5">
            <BookOpen size={28} className="text-amber-500" />
          </div>
          <h1 className="text-xl font-display font-bold text-[var(--text-primary)] mb-2">Wrong Questions Review</h1>
          <p className="text-sm text-[var(--text-muted)] mb-6 max-w-xs mx-auto">
            Sign in to review the questions you got wrong and track your mastery.
          </p>
          <div className="flex justify-center gap-3">
            <Link href="/quizzes" className="btn-primary text-sm px-6">Take a Quiz <ChevronRight size={14} /></Link>
            <Link href="/auth/login" className="btn-ghost text-sm px-6">Log In</Link>
          </div>
        </div>
      </Layout>
    );
  }

  const subjects = ['All', ...Array.from(new Set(rows.map(r => r.subject).filter(Boolean)))];
  const filtered = subjectFilter === 'All' ? rows : rows.filter(r => r.subject === subjectFilter);
  const pending = filtered.filter(r => !r.mastered);
  const mastered = filtered.filter(r => r.mastered);

  return (
    <Layout title="Wrong Questions | SolveNCERT" description="Review questions you got wrong in quizzes." canonical="/quizzes/wrong-questions">
      <div className="max-w-screen-md mx-auto px-4 sm:px-6 py-8">
        <div className="flex items-center justify-between gap-3 mb-4">
          <div>
            <h1 className="text-2xl font-display font-bold text-[var(--text-primary)] flex items-center gap-2">
              <BookOpen size={20} className="text-amber-500" /> Wrong Questions
            </h1>
            <p className="text-xs text-[var(--text-muted)] mt-1">
              {pending.length} to review &middot; {mastered.length} mastered
            </p>
          </div>
          <Link href="/quizzes/history" className="text-xs font-medium text-amber-500 hover:text-amber-600 transition-colors">
            Quiz History
          </Link>
        </div>

        <div className="flex gap-2 flex-wrap mb-5">
          {subjects.map(s => (
            <button
              key={s}
              onClick={() => setSubjectFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                subjectFilter === s
                  ? 'bg-amber-500 text-white border-amber-500'
                  : 'bg-[var(--surface-0)] text-[var(--text-secondary)] border-[var(--border)] hover:border-amber-300'
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center py-12"><Loader2 size={24} className="animate-spin text-amber-500" /></div>
        ) : filtered.length === 0 ? (
          <div className="card p-10 text-center">
            <BookOpen size={32} className="mx-auto text-amber-300 mb-3" />
            <p className="font-semibold text-[var(--text-primary)] mb-1">No wrong questions yet</p>
            <p className="text-sm text-[var(--text-muted)] mb-4">Questions you answer incorrectly in quizzes will appear here.</p>
            <Link href="/quizzes" className="btn-primary text-sm inline-flex">Take a Quiz <ChevronRight size={14} /></Link>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map(row => (
              <div key={row.id} className={`card p-4 ${row.mastered ? 'opacity-70' : ''}`}>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1.5">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400 uppercase tracking-wide">
                        {row.subject}
                      </span>
                      {row.chapter && <span className="text-[10px] text-[var(--text-muted)]">{row.chapter}</span>}
                      <span className="text-[10px] text-[var(--text-muted)]">Seen {row.times_seen}x &middot; Correct {row.times_correct}x</span>
                      {row.mastered && (
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400">
                          Mastered
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-medium text-[var(--text-primary)] whitespace-pre-wrap">{row.question_text}</p>
                    <div className="mt-2 text-xs space-y-1">
                      {row.student_answer && (
                        <p className="text-red-500"><span className="font-semibold">Your answer:</span> {row.student_answer}</p>
                      )}
                      <p className="text-emerald-600 dark:text-emerald-400"><span className="font-semibold">Correct answer:</span> {row.correct_answer}</p>
                      {row.explanation && (
                        <p className="text-[var(--text-muted)]"><span className="font-semibold">Explanation:</span> {row.explanation}</p>
                      )}
                      {row.related_concept && (
                        <p className="text-[var(--text-muted)]"><span className="font-semibold">Concept:</span> {row.related_concept}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5 flex-shrink-0">
                    <button
                      onClick={() => toggleMastered(row)}
                      disabled={busyId === row.id}
                      className="p-2 rounded-lg border border-[var(--border)] hover:border-emerald-300 text-[var(--text-muted)] hover:text-emerald-500 transition-colors disabled:opacity-40"
                      title={row.mastered ? 'Move back to review' : 'Mark as mastered'}
                    >
                      {row.mastered ? <RotateCcw size={14} /> : <CheckCircle2 size={14} />}
                    </button>
                    <button
                      onClick={() => removeRow(row.id)}
                      disabled={busyId === row.id}
                      className="p-2 rounded-lg border border-[var(--border)] hover:border-red-300 text-[var(--text-muted)] hover:text-red-500 transition-colors disabled:opacity-40"
                      title="Delete"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
