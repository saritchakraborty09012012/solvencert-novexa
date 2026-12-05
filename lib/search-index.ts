// Built from the real content tree — no AI, no network, no hallucinated URLs.
// Every record points to a route that actually exists in this app.

import { CLASS_9_SUBJECTS } from './content';

export interface SearchDoc {
  id: string;
  kind: 'chapter' | 'question';
  title: string;       // chapter title
  subject: string;     // display name
  book: string;
  chapter: string;     // "Chapter 3"
  url: string;         // canonical chapter URL
  deepUrl?: string;    // chapter URL + question anchor
  description: string;
  question?: string;
  answer?: string;
  keywords: string;    // pre-expanded searchable text
}

function chapterUrl(subjectId: string, subjectSlug: string, bookSlug: string, code: string, slug: string): string {
  // Maths Part II is served on the shared Ganita Manjari book page (see next.config.js redirects).
  if (subjectId === 'maths-part-2') return `/class-9/maths/ganita-manjari/${code}/${slug}`;
  return `/class-9/${subjectSlug}/${bookSlug}/${code}/${slug}`;
}

function englishChapterUrl(code: string): string {
  return `/class-9/english/kaveri/${code}`;
}

function clean(s: string | undefined): string {
  return (s || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

function buildDocs(): SearchDoc[] {
  const docs: SearchDoc[] = [];

  for (const subject of CLASS_9_SUBJECTS) {
    const isEnglish = subject.slug === 'english';

    for (const chapter of subject.chapters) {
      // English chapters are routed by code hub + two content slugs, not by chapter.slug.
      if (isEnglish) {
        const hub = englishChapterUrl(chapter.code);
        docs.push({
          id: `ch-${subject.id}-${chapter.code}`,
          kind: 'chapter',
          title: chapter.title,
          subject: subject.name,
          book: subject.book,
          chapter: `Chapter ${chapter.number}`,
          url: hub,
          description: clean(chapter.description) || `${subject.book} · Chapter ${chapter.number}`,
          keywords: `${chapter.title} ${subject.name} ${subject.book} ${chapter.description || ''} english kaveri`,
        });
        continue;
      }

      const base = chapterUrl(subject.id, subject.slug, subject.bookSlug, chapter.code, chapter.slug);
      const chapterDoc: SearchDoc = {
        id: `ch-${subject.id}-${chapter.code}`,
        kind: 'chapter',
        title: chapter.title,
        subject: subject.name,
        book: subject.book,
        chapter: `Chapter ${chapter.number}`,
        url: base,
        description: clean(chapter.description) || `${subject.book} · Chapter ${chapter.number}`,
        keywords: `${chapter.title} ${subject.name} ${subject.book} ${chapter.description || ''} chapter ${chapter.number}`,
      };
      docs.push(chapterDoc);

      // Question-level records so vague asks like "mean of shuttlecocks" or
      // "value of polynomial" land on the exact question, not just a chapter.
      for (const exercise of chapter.exercises) {
        for (const q of exercise.questions) {
          const qText = clean(q.text);
          const aKey = clean(q.answer?.answerKey);
          if (!qText) continue;
          docs.push({
            id: `q-${subject.id}-${chapter.code}-${exercise.id}-${q.id}`,
            kind: 'question',
            title: chapter.title,
            subject: subject.name,
            book: subject.book,
            chapter: `Chapter ${chapter.number}`,
            url: base,
            deepUrl: `${base}/${exercise.id}#q-${exercise.id}-${q.id}`,
            description: `${exercise.title} · Q${q.number}`,
            question: qText,
            answer: aKey.slice(0, 180),
            keywords: `${chapter.title} ${subject.name} ${chapter.description || ''} ${qText} ${aKey} ${exercise.title}`,
          });
        }
      }
    }
  }

  return docs;
}

// Built once at module load. Small enough (< a few MB) for the client bundle.
export const SEARCH_DOCS: SearchDoc[] = buildDocs();
