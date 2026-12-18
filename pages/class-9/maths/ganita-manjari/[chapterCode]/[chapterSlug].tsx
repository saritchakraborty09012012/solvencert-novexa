import React, { useState, useRef } from 'react';
import { GetStaticPaths, GetStaticProps } from 'next';
import Link from 'next/link';
import { ChevronRight, BookOpen, Home, Download } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import BackToTop from '@/components/features/BackToTop';
import QuestionNav from '@/components/features/QuestionNav';
import AuthModal from '@/components/auth/AuthModal';
import { MATHS_SOURCE_CHAPTERS } from '@/lib/content-maths-source';
import { MATHS_PART2_CHAPTERS } from '@/lib/content-maths-part2';
import {
  ExerciseQuestions,
  part2ToGm,
  svgToPngDataUrl,
  type GmChapter,
  type GmChapterMeta,
  type GmExercise,
  type GmQuestion,
} from '@/components/features/GmQuestions';
import { useAuthStore } from '@/store/authStore';
import { hasReachedGuestLimit, incrementSolutionView } from '@/lib/guestLimits';
import { cn, getSubjectBackground } from '@/utils/helpers';
import { htmlToPdf } from '@/lib/pdf';

interface PageProps {
  chapterCode: string;
  chapterSlug: string;
  chapter: GmChapter | null;
  allChapters: GmChapterMeta[];
  part2First: number;
}

export default function MathsChapterPage({ chapterCode, chapterSlug, chapter, allChapters: ALL_GM_CHAPTERS, part2First: PART2_FIRST }: PageProps) {
  const bookLabel = chapter ? (chapter.number >= PART2_FIRST ? 'Part II' : 'Part I') : 'Part I';
  // Every exercise is its own page now, so this page always shows the full
  // chapter; the exercise tabs below navigate to those separate pages.
  const sel = 'all';
  const [guestBlocked, setGuestBlocked] = useState(false);
  const [authModal, setAuthModal] = useState<'login' | 'signup' | null>(null);
  const { isGuest } = useAuthStore();
  const viewCounted = useRef(false);

  React.useEffect(() => {
    if (isGuest && !viewCounted.current) {
      viewCounted.current = true;
      incrementSolutionView();
      setGuestBlocked(hasReachedGuestLimit());
    }
    if (!isGuest) setGuestBlocked(false);
  }, [isGuest]);

  async function downloadPDF() {
    if (!chapter) return;
    const { jsPDF } = await import('jspdf');
    const exercises = sel === 'all' ? chapter.exercises : chapter.exercises.filter(e => e.id === sel);
    const pdf = new jsPDF({ unit: 'pt', format: 'a4' });
    let y = 48;
    const write = (line: string) => { if (y > 790) { pdf.addPage(); y = 48; } pdf.text(line, 48, y); y += 16; };
    const writeWrapped = (text: string, size: number, style: 'normal' | 'italic' = 'normal') => {
      pdf.setFont('helvetica', style); pdf.setFontSize(size);
      pdf.splitTextToSize(text, 510).forEach((l: string) => write(l));
      pdf.setFont('helvetica', 'normal'); pdf.setFontSize(10);
    };
    // jsPDF has no markdown: drop inline figure markers and flatten pipe tables.
    const isTableRule = (line: string) =>
      /^\s*\|/.test(line) && line.split('').every(ch => '|-: \t'.includes(ch));
    const flatten = (text: string) => text
      .replace(/!\[[^\]]*\]\([^)]+\)/g, '')
      .split('\n')
      .filter(line => !isTableRule(line))
      .join('\n')
      .replace(/\|/g, ' | ')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
    pdf.setFontSize(16); pdf.text(`Chapter ${chapter.number}: ${chapter.title}`, 48, y); y += 20;
    pdf.setFontSize(10);
    write(`Class 9 Maths · Ganita Manjari ${bookLabel} · NCERT 2026 Revised Syllabus`);
    y += 10;
    for (const ex of exercises) {
      pdf.setFontSize(13); write(ex.title); pdf.setFontSize(10); y += 6;
      let lastPage: number | undefined;
      for (const q of ex.questions) {
        const gm = q as GmQuestion;
        if (gm.page !== undefined && gm.page !== lastPage) {
          lastPage = gm.page;
          pdf.setFont('helvetica', 'bold'); pdf.setFontSize(11);
          write(`Page ${gm.page}`);
          pdf.setFont('helvetica', 'normal'); pdf.setFontSize(10);
          y += 4;
        }
        if (gm.instruction) { writeWrapped(gm.instruction, 10, 'italic'); y += 4; }
        const starred = q.number.includes('\u2605');
        const num = q.number.replace(/\u2605/g, '');
        const sep = q.plainText.indexOf('\n\n');
        const qPart = flatten(sep >= 0 ? q.plainText.slice(0, sep) : q.plainText);
        const sPart = sep >= 0 ? flatten(q.plainText.slice(sep + 2)) : '';
        writeWrapped(`Q${starred ? '*' : ''}${num}. ${qPart}`, 10);
        if (gm.figure) {
          try {
            const png = await svgToPngDataUrl(gm.figure.svg);
            const props = pdf.getImageProperties(png);
            const w = 160;
            const h = (w * props.height) / props.width;
            if (y + h + 30 > 790) { pdf.addPage(); y = 48; }
            pdf.addImage(png, 'PNG', 48 + (510 - w) / 2, y, w, h);
            y += h + 4;
            if (gm.figure.caption) {
              pdf.setFontSize(9);
              const capW = pdf.getTextWidth(gm.figure.caption);
              pdf.text(gm.figure.caption, 48 + (510 - capW) / 2, y);
              y += 14;
              pdf.setFontSize(10);
            }
          } catch { /* skip figure if rasterisation fails */ }
        }
        if (sPart) { y += 4; writeWrapped(sPart, 10); }
        y += 6;
      }
      y += 8;
    }
    pdf.setFontSize(9);
    write('SolveNCERT — Powered by NDe · formerly NOVEXA | solvencert · NCERT 2026 Revised Syllabus');
    pdf.save(`class-9-maths-${chapter.code}-${sel === 'all' ? 'all-exercises' : sel}-solutions.pdf`);
  }

  async function downloadAnswerKeys() {
    if (!chapter) return;
    await import('jspdf');
    const exercises = sel === 'all' ? chapter.exercises : chapter.exercises.filter(e => e.id === sel);
    const html = `<html><head><title>${chapter.title} — Answer Keys Only</title>
    <style>body{font-family:Georgia,serif;max-width:720px;margin:0 auto;padding:24px;font-size:13px;line-height:1.8}
    h1{font-size:22px;border-bottom:2px solid #2563eb;padding-bottom:8px}h2{font-size:15px;color:#2563eb;margin-top:20px}
    .q{margin:10px 0;padding:10px;border-left:3px solid #2563eb;background:#eff6ff;border-radius:0 8px 8px 0}
    .footer{position:fixed;bottom:0;left:0;right:0;background:#fff;padding:8px 24px;font-size:10px;color:#6b7280;border-top:1px solid #dde3f0;text-align:center}
    @media print{body{padding-bottom:40px}}</style></head><body>
    <h1>Chapter ${chapter.number}: ${chapter.title} — Answer Keys</h1>
    <p style="color:#6b7280;font-size:12px;margin-bottom:20px">Class 9 Maths (Ganita Manjari ${bookLabel}) · Quick-reference answer keys only · NCERT 2026 Revised Syllabus</p>
    ${exercises.map(ex => {
      let lastPage: number | undefined;
      return `<h2>${ex.title}</h2>${ex.questions.map(q => {
        let pageHead = '';
        if (q.page !== undefined && q.page !== lastPage) {
          lastPage = q.page;
          pageHead = `<h3 style="font-size:13px;color:#2563eb;margin:16px 0 4px">Page ${q.page}</h3>`;
        }
        return `${pageHead}
      <div class="q"><p><strong>Q${q.number.replace(/\u2605/g, '')}.</strong> ${q.answerKey.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\n/g, '<br>')}</p></div>`;
      }).join('')}`;
    }).join('')}
    <div class="footer">SolveNCERT — Powered by NDe · formerly NOVEXA | solvencert · NCERT 2026 Revised Syllabus</div>
    </body></html>`;
    htmlToPdf(html, `class-9-maths-${chapter.code}-${sel === 'all' ? 'all-exercises' : sel}-answer-keys.pdf`);
  }

  if (!chapter) {
    return (
      <Layout title="Chapter Not Found | SolveNCERT" description="The requested chapter could not be found. Browse all NCERT solutions for Class 9.">
        <div className="max-w-screen-md mx-auto px-6 py-20 text-center">
          <p className="text-[var(--text-muted)]">Chapter not found.</p>
          <Link href="/class-9/maths/ganita-manjari" className="btn-primary mt-4 inline-flex">Browse Maths</Link>
        </div>
      </Layout>
    );
  }

  const exercises = sel === 'all' ? chapter.exercises : chapter.exercises.filter(e => e.id === sel);
  const totalQ = chapter.exercises.reduce((a, ex) => a + ex.questions.length, 0);
  const BASE = 'https://solvencert-novexa.vercel.app';
  const chapterUrl = `${BASE}/class-9/maths/ganita-manjari/${chapterCode}/${chapterSlug}`;
  const chapterCodeUpper = chapter.code.toUpperCase();

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
      { '@type': 'ListItem', position: 2, name: 'NCERT Solutions', item: `${BASE}/answers` },
      { '@type': 'ListItem', position: 3, name: 'Class 9 Maths', item: `${BASE}/class-9/maths/ganita-manjari` },
      { '@type': 'ListItem', position: 4, name: chapter.title, item: chapterUrl },
    ],
  };

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: `Chapter ${chapter.number}: ${chapter.title} (${chapterCodeUpper})`,
    description: `NCERT Solutions for Class 9 Maths Chapter ${chapter.number} (${chapterCodeUpper}): ${chapter.title}. Step-by-step notebook-style answers — CBSE 2026 Revised Syllabus.`,
    keywords: `${chapterCodeUpper}, ${chapter.code}, class 9 maths, NCERT solutions, Ganita Manjari, chapter ${chapter.number}`,
    author: { '@type': 'Organization', name: 'SolveNCERT by NOVEXA · Now NDe · NoirDemons', alternateName: ['NDe', 'NDE', 'nde', 'NoirDemons'] },
    publisher: { '@type': 'Organization', name: 'SolveNCERT by NOVEXA · Now NDe · NoirDemons', alternateName: ['NDe', 'NDE', 'nde', 'NoirDemons'], url: BASE },
    url: chapterUrl,
    identifier: chapterCodeUpper,
    about: { '@type': 'Chapter', name: chapter.title, position: chapter.number, code: chapterCodeUpper },
    isPartOf: { '@type': 'Book', name: `Ganita Manjari ${bookLabel}`, isbn: 'NCERT Class 9 Maths' },
  };

  return (
    <Layout
      title={`${chapter.title} — ${chapterCodeUpper} | Class 9 Maths NCERT Solutions`}
      description={`NCERT Solutions for Class 9 Maths Chapter ${chapter.number} (${chapterCodeUpper}): ${chapter.title}. Step-by-step notebook-style answers for every exercise with diagrams and boxed solutions — CBSE 2026 Revised Syllabus (Ganita Manjari ${bookLabel}).`}
      canonical={`/class-9/maths/ganita-manjari/${chapterCode}/${chapterSlug}`}
      ogType="article"
      schema={[breadcrumbSchema, articleSchema]}
      bgImage={getSubjectBackground('maths', chapter.number)}
      keywords={`${chapterCodeUpper}, ${chapter.code}, class 9 maths NCERT solutions, Ganita Manjari chapter ${chapter.number}, ${chapter.title} solutions, CBSE 2026 maths`}
    >
      {/* Breadcrumb */}
      <div className="sticky top-14 z-30 bg-[var(--surface-0)]/95 backdrop-blur-md border-b border-[var(--border)]">
        <div className="max-w-screen-lg mx-auto px-4 md:px-6 py-2.5 flex items-center gap-1.5 text-xs text-[var(--text-muted)] overflow-x-auto scrollbar-hide whitespace-nowrap">
          <Link href="/" className="hover:text-blue-500 flex items-center gap-1 flex-shrink-0"><Home size={11} />Home</Link>
          <ChevronRight size={10} className="flex-shrink-0" />
          <Link href="/answers" className="hover:text-blue-500 flex-shrink-0">Solutions</Link>
          <ChevronRight size={10} className="flex-shrink-0" />
          <Link href="/class-9/maths/ganita-manjari" className="hover:text-blue-500 flex-shrink-0">Maths</Link>
          <ChevronRight size={10} className="flex-shrink-0" />
          <span className="text-[var(--text-secondary)] font-semibold flex-shrink-0">Ch {chapter.number}</span>
        </div>
      </div>

      <div className="max-w-screen-lg mx-auto px-4 md:px-6 py-6 md:py-8">
        <div className="flex gap-7">
          {/* Sidebar */}
          <aside className="hidden lg:block w-52 flex-shrink-0">
            <div className="sticky top-28 card p-4">
              <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)] mb-3">Chapters</p>
              <nav className="space-y-0.5 max-h-[65vh] overflow-y-auto scrollbar-hide">
                {ALL_GM_CHAPTERS.map(ch => (
                  <React.Fragment key={ch.code}>
                    {ch.number === PART2_FIRST && (
                      <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-blue-500/90 px-2.5 pt-2 pb-0.5">Part II</p>
                    )}
                    <Link href={`/class-9/maths/ganita-manjari/${ch.code}/${ch.slug}`}
                      className={cn('flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs transition-colors',
                        ch.slug === chapterSlug ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 font-semibold' : 'text-[var(--text-muted)] hover:bg-[var(--surface-1)]')}>
                      <span className="w-5 h-5 rounded bg-[var(--surface-2)] text-[10px] font-bold flex items-center justify-center flex-shrink-0">{ch.number}</span>
                      <span className="truncate leading-tight flex-1 min-w-0">{ch.title}</span>
                    </Link>
                  </React.Fragment>
                ))}
              </nav>
            </div>
          </aside>

          {/* Main */}
          <main className="flex-1 min-w-0">
            <div className="mb-6 page-intro p-6 rounded-[2rem] border border-[var(--border)]">
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="px-2.5 py-1 rounded-full bg-blue-100 dark:bg-blue-950/30 text-blue-700 dark:text-blue-300 text-xs font-bold">Class 9 · Maths</span>
                <span className="badge-2026">NCERT 2026 Revised Syllabus</span>
              </div>
              <h1 className="text-2xl md:text-3xl font-display font-bold text-[var(--text-primary)] leading-tight">Chapter {chapter.number}: {chapter.title} <span className="text-lg md:text-xl font-normal text-[var(--text-muted)]">({chapter.code.toUpperCase()})</span></h1>
<p className="text-sm text-[var(--text-muted)] mt-2">Ganita Manjari {bookLabel} · {totalQ} questions · {chapter.exercises.length} exercises</p>
              <p className="text-xs text-[var(--text-muted)] mt-4">Chapter code: <span className="font-mono font-semibold text-[var(--text-secondary)]">{chapter.code}</span> · Book: Ganita Manjari {bookLabel} · Class 9 Maths</p>
              <p className="text-sm text-[var(--text-secondary)] mt-3 leading-relaxed">Find complete NCERT solutions for Class 9 Maths, Ganita Manjari {bookLabel} Chapter {chapter.number}. Every exercise has a clear, step-by-step answer for chapter code {chapter.code.toUpperCase()}.</p>
            </div>

            {/* Exercise selector + download */}
            <div className="mb-5">
              {chapter.exercises.length > 1 && (
                <div className="mb-3">
                  <span className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">Jump to:</span>
                  <div className="section-nav mt-2">
                    <Link href={`/class-9/maths/ganita-manjari/${chapter.code}/${chapter.slug}`} className="method-tab section-nav-button text-xs method-tab-active">All Exercises</Link>
                    {chapter.exercises.map(ex => (
                      <Link key={ex.id} href={`/class-9/maths/ganita-manjari/${chapter.code}/${chapter.slug}/${ex.id}`} className="method-tab section-nav-button text-xs method-tab-inactive">{ex.title}</Link>
                    ))}
                  </div>
                </div>
              )}
              <div className="flex items-center gap-2 flex-wrap justify-end">
                <button onClick={downloadAnswerKeys} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--surface-2)] hover:bg-[var(--surface-3)] text-[var(--text-secondary)] text-xs font-semibold border border-[var(--border)]">
                  <Download size={13} /> Download Answer Keys
                </button>
                <button onClick={downloadPDF} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--surface-2)] hover:bg-[var(--surface-3)] text-[var(--text-secondary)] text-xs font-semibold border border-[var(--border)]">
                  <Download size={13} /> Download Solutions PDF
                </button>
              </div>
            </div>

            {exercises.map(exercise => (
              <div key={exercise.id} className="mb-8" id={exercise.id}>
                <h2 className="text-base font-display font-bold text-[var(--text-primary)] mb-4 flex items-center gap-2">
                  <BookOpen size={15} className="text-blue-500" />
                  {exercise.title}
                  <span className="text-xs font-normal text-[var(--text-muted)]">({exercise.questions.length} questions)</span>
                  <Link href={`/class-9/maths/ganita-manjari/${chapter.code}/${chapter.slug}/${exercise.id}`} className="ml-auto text-[11px] font-semibold text-blue-500 hover:text-blue-600 flex-shrink-0">Open as page</Link>
                </h2>
                <ExerciseQuestions
                  exercise={exercise}
                  chapter={{ code: chapter.code, slug: chapter.slug, title: chapter.title, number: chapter.number }}
                  guestBlocked={guestBlocked && isGuest}
                  onGuestBlock={() => setAuthModal('signup')}
                />
                {exercise.introHtml && (
                  <div className="ganita-notebook" dangerouslySetInnerHTML={{ __html: exercise.introHtml }} />
                )}
              </div>
            ))}

            {/* Mobile chapter nav */}
            <div className="lg:hidden mt-8 card p-4">
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--text-muted)] mb-3">Other Chapters</p>
              <div className="flex flex-wrap gap-2 items-center">
                {ALL_GM_CHAPTERS.map(ch => (
                  <React.Fragment key={ch.code}>
                    {ch.number === PART2_FIRST && (
                      <span className="flex items-center gap-1.5 w-full mt-1">
                        <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-blue-500/90">Part II</span>
                      </span>
                    )}
                    <Link href={`/class-9/maths/ganita-manjari/${ch.code}/${ch.slug}`}
                      className={cn('px-3 py-1.5 rounded-lg text-xs font-medium transition-colors',
                        ch.slug === chapterSlug ? 'bg-blue-600 text-white' : 'bg-[var(--surface-2)] text-[var(--text-secondary)] hover:bg-[var(--surface-3)]')}>
                      {ch.number}
                    </Link>
                  </React.Fragment>
                ))}
              </div>
            </div>
          </main>

          <QuestionNav
            questions={exercises.flatMap(ex => ex.questions.map(q => ({ id: `${ex.id}-${q.id}`, number: q.number.replace(/\u2605/g, ''), section: ex.title, page: q.page })))}
            label={sel === 'all' ? 'Questions' : (chapter.exercises.find(e => e.id === sel)?.title || 'Questions')}
          />
        </div>
      </div>

      <BackToTop />
      {authModal && <AuthModal mode={authModal} onClose={() => setAuthModal(null)} onSwitch={m => setAuthModal(m)} />}
    </Layout>
  );
}

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: [
    ...MATHS_SOURCE_CHAPTERS.map(ch => ({ params: { chapterCode: ch.code, chapterSlug: ch.slug } })),
    ...MATHS_PART2_CHAPTERS.map(ch => ({ params: { chapterCode: ch.code, chapterSlug: ch.slug } })),
  ],
  fallback: 'blocking'
});

// Chapter data is resolved here (server-side) so the full Part I/II datasets
// stay out of the client bundle — only this chapter's content is serialized.
export const getStaticProps: GetStaticProps = async ({ params }) => {
  const chapterCode = String(params?.chapterCode ?? '');
  const chapterSlug = String(params?.chapterSlug ?? '');
  const srcChapter = MATHS_SOURCE_CHAPTERS.find(c => c.code === chapterCode && c.slug === chapterSlug);
  const p2Source = srcChapter ? undefined : MATHS_PART2_CHAPTERS.find(c => c.code === chapterCode && c.slug === chapterSlug);
  const rawChapter: GmChapter | null = srcChapter
    ? { code: srcChapter.code, slug: srcChapter.slug, title: srcChapter.title, number: srcChapter.number, exercises: srcChapter.exercises as unknown as GmExercise[] }
    : (p2Source ? part2ToGm(p2Source) : null);
  // JSON round-trip drops `undefined` fields (e.g. instruction/page on Part II
  // questions), which getStaticProps serialization rejects.
  const chapter: GmChapter | null = rawChapter ? JSON.parse(JSON.stringify(rawChapter)) : null;
  const allChapters: GmChapterMeta[] = [
    ...MATHS_SOURCE_CHAPTERS.map(ch => ({ code: ch.code, slug: ch.slug, title: ch.title, number: ch.number, part: 1 as const })),
    ...MATHS_PART2_CHAPTERS.map(ch => ({ code: ch.code, slug: ch.slug, title: ch.title, number: ch.number, part: 2 as const })),
  ];
  return {
    props: {
      chapterCode,
      chapterSlug,
      chapter,
      allChapters,
      part2First: MATHS_PART2_CHAPTERS[0]?.number ?? 9999,
    },
    revalidate: 3600,
  };
};
