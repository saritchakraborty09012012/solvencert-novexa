import React from 'react';
import Link from 'next/link';
import { ChevronRight, Home, BookOpen } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { CLASS_9_SUBJECTS } from '@/lib/content';

export default function KaushalVikasLandingPage() {
  const book = CLASS_9_SUBJECTS.find(s => s.id === 'kaushal-vikas');
  const bookUrl = `/class-9/kaushal-vikas/${book?.bookSlug ?? 'kaushal-vikas'}`;

  return (
    <Layout
      title="Class 9 Kaushal Vikas NCERT Solutions — Vocational Education"
      description="Class 9 Kaushal Vikas (Vocational Education) NCERT solutions for the 2026 Revised Syllabus — chapter-wise, step-by-step answers for all modules."
      canonical="/class-9/kaushal-vikas"
    >
      <div className="max-w-screen-sm mx-auto px-6 py-10">
        <nav className="flex items-center gap-1.5 text-xs text-[var(--text-muted)] mb-6">
          <Link href="/" className="hover:text-blue-500 flex items-center gap-1"><Home size={11} />Home</Link>
          <ChevronRight size={12} />
          <span className="text-[var(--text-secondary)] font-medium">Class 9 Kaushal Vikas</span>
        </nav>

        <span className="badge-2026 mb-2 inline-flex">NCERT 2026 Revised Syllabus</span>
        <h1 className="text-2xl font-display font-bold text-[var(--text-primary)] mb-1">Class 9 Kaushal Vikas</h1>
        <p className="text-sm text-[var(--text-muted)] mb-8">Open the textbook to browse module-wise solutions</p>

        <Link
          href={bookUrl}
          className="card p-6 flex items-center gap-4 border-2 border-emerald-200 dark:border-emerald-800 hover:border-emerald-500 hover:bg-emerald-50/50 dark:hover:bg-emerald-950/20 transition-colors block shadow-sm"
        >
          <span className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-300 flex items-center justify-center flex-shrink-0">
            <BookOpen size={22} />
          </span>
          <div className="flex-1 min-w-0">
            <p className="text-xs text-[var(--text-muted)] uppercase tracking-wide">Vocational Education</p>
            <p className="font-display font-bold text-[var(--text-primary)]">Kaushal Vikas</p>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">{book?.chapters.length ?? 10} modules · NCERT 2026 Revised Syllabus</p>
          </div>
          <ChevronRight size={18} className="text-[var(--text-muted)] flex-shrink-0" />
        </Link>
      </div>
    </Layout>
  );
}
