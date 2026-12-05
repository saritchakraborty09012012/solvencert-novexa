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
  subjectAliases: string; // high-priority subject names a student may type
}

// What students actually type for a subject, including romanised Hindi.
// Indexed as its own high-priority attribute so "vigyan" prefers Science over
// a chapter whose *title* happens to contain "Science" (e.g. The Science of Music).
const SUBJECT_ALIASES: Record<string, string> = {
  maths: 'maths mathematics ganit ganita',
  'maths-part-2': 'maths mathematics ganit ganita',
  'advanced-maths': 'maths mathematics ganit advanced',
  science: 'science vigyan',
  'advanced-science': 'science vigyan advanced',
  english: 'english angreji',
  sst: 'sst social science samajik vigyan itihas history bhugol geography civics economics',
  'sst-part-2': 'sst social science samajik vigyan itihas history bhugol geography civics economics',
  arts: 'arts kala',
  hindi: 'hindi',
  'hindi-reva': 'hindi',
  'sanskrit-sharda': 'sanskrit',
  'sanskrit-reva': 'sanskrit',
  'it-part-a': 'it computer employability',
  'it-part-b': 'it computer information technology',
  'kaushal-vikas': 'kaushal vikas skill vocational',
};

// Common alternative names for a chapter, beyond its printed title.
const CHAPTER_ALIASES: Record<string, string> = {
  '0904ch10': 'data handling statistics mean average median mode frequency table graph bar chart pie chart',
  '0904ch07': 'probability chance maybe dice coin',
  '0904ch14': 'surface area volume mensuration cube cuboid cylinder cone sphere',
};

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
          keywords: `${chapter.title} ${subject.name} ${subject.book} ${chapter.description || ''} english kaveri ${CHAPTER_ALIASES[chapter.code] || ''}`,
          subjectAliases: SUBJECT_ALIASES[subject.id] || '',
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
        keywords: `${chapter.title} ${subject.name} ${subject.book} ${chapter.description || ''} chapter ${chapter.number} ${CHAPTER_ALIASES[chapter.code] || ''}`,
        subjectAliases: SUBJECT_ALIASES[subject.id] || '',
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
            keywords: `${chapter.title} ${subject.name} ${chapter.description || ''} ${qText} ${aKey} ${exercise.title} ${CHAPTER_ALIASES[chapter.code] || ''}`,
            subjectAliases: SUBJECT_ALIASES[subject.id] || '',
          });
        }
      }
    }
  }

  return docs;
}

// Built once at module load. Small enough (< a few MB) for the client bundle.
export const SEARCH_DOCS: SearchDoc[] = buildDocs();
