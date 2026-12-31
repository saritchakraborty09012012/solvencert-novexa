import React from 'react';
import Link from 'next/link';
import { ChevronRight, Home, BookOpen } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { CLASS_9_SUBJECTS } from '@/lib/content';

export default function ArtsLandingPage() {
  const book = CLASS_9_SUBJECTS.find(s => s.id === 'arts');
  const bookUrl = `/class-9/arts/${book?.bookSlug ?? 'madhurima'}`;

  return (
    <Layout
      title="Class 9 Arts NCERT Solutions — Madhurima (Visual Arts, Dance, Music, Kriti)"
      description="Class 9 Arts (Madhurima) NCERT solutions for the 2026 Revised Syllabus — History of Indian Art, Visual Arts, Dance, Music and Kriti, with book-exact diagrams and step-by-step answers."
      canonical="/class-9/arts"
    >
      <div className="max-w-screen-sm mx-auto px-6 py-10">
        <nav className="flex items-center gap-1.5 text-xs text-[var(--text-muted)] mb-6">
          <Link href="/" className="hover:text-blue-500 flex items-center gap-1"><Home size={11} />Home</Link>
          <ChevronRight size={12} />
          <span className="text-[var(--text-secondary)] font-medium">Class 9 Arts</span>
        </nav>

        <span className="badge-2026 mb-2 inline-flex">NCERT 2026 Revised Syllabus</span>
        <h1 className="text-2xl font-display font-bold text-[var(--text-primary)] mb-1">Class 9 Arts</h1>
        <p className="text-sm text-[var(--text-muted)] mb-8">Open the textbook to browse chapter-wise solutions</p>

        <Link
          href={bookUrl}
          className="card p-6 flex items-center gap-4 border-2 border-purple-200 dark:border-purple-800 hover:border-purple-500 hover:bg-purple-50/50 dark:hover:bg-purple-950/20 transition-colors block shadow-sm"
        >
          <span className="w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-900/40 text-purple-600 dark:text-purple-300 flex items-center justify-center flex-shrink-0">
            <BookOpen size={22} />
          </span>
          <div className="flex-1 min-w-0">
            <p className="text-xs text-[var(--text-muted)] uppercase tracking-wide">Madhurima</p>
            <p className="font-display font-bold text-[var(--text-primary)]">History of Indian Art</p>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">{book?.chapters.length ?? 17} chapters · Visual Arts, Dance, Music &amp; Kriti</p>
          </div>
          <ChevronRight size={18} className="text-[var(--text-muted)] flex-shrink-0" />
        </Link>
      </div>
    </Layout>
  );
}
