// Intent-aware, typo-tolerant search over the real content index.
// Runs entirely in the browser — instant, offline-safe, no API/rate limits.
import { SEARCH_DOCS, type SearchDoc } from './search-index';

export interface SearchResult {
  title: string;
  subject: string;
  chapter: string;
  url: string;
  snippet: string;
  kind: 'chapter' | 'question';
  score: number;
}

// Normalize: lowercase, strip diacritics, collapse punctuation/space.
function norm(s: string): string {
  return (s || '')
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[\u2018\u2019\u201c\u201d]/g, '')
    .replace(/[^a-z0-9\u0900-\u097f]+/g, ' ')
    .replace(/\s+/g, ' ').trim();
}

function stem(t: string): string {
  if (t.length <= 4) return t;
  if (t.endsWith('ies')) return t.slice(0, -3) + 'y';
  if (t.endsWith('ses') || t.endsWith('xes') || t.endsWith('zes')) return t.slice(0, -2);
  if (t.endsWith('s') && !t.endsWith('ss')) return t.slice(0, -1);
  if (t.endsWith('ing') && t.length > 6) return t.slice(0, -3);
  if (t.endsWith('ed') && t.length > 5) return t.slice(0, -2);
  return t;
}

// Words a student may type that don't literally appear in titles/questions.
const SYNONYM_GROUPS: string[][] = [
  ['ganit', 'ganita', 'maths', 'math', 'mathematics'],
  ['vigyan', 'science'],
  ['angreji', 'english'],
  ['samajik', 'sst', 'social'],
  ['samajik vigyan', 'social science', 'sst'],
  ['bhugol', 'geography', 'earth surface', 'shaping of the earth'],
  ['itihas', 'history', 'early humans'],
  ['average', 'mean', 'combined mean'],
  ['polynomial', 'polynomials', 'polynomail', 'polynomisl'],
  ['equation', 'equations', 'equation solving'],
  ['coordinate', 'coordinates', 'cartesian'],
  ['data', 'statistics', 'understanding data', 'data handling'],
  ['motion', 'movement', 'speed', 'velocity'],
  ['force', 'forces', 'newton', 'laws of motion'],
  ['atom', 'atomic', 'rutherford', 'bohr', 'structure of atom'],
  ['cell', 'cells', 'organelle', 'tissues'],
  ['tissue', 'tissues', 'cell'],
  ['sound', 'sound waves', 'echo', 'sonar'],
  ['probability', 'chance', 'likelihood', 'maybe'],
  ['quadrilateral', 'quadrilaterals', 'kite', 'parallelogram'],
  ['surface area', 'volume', 'cube', 'cuboid', 'math of space'],
  ['area', 'perimeter', 'measuring space'],
  ['sequence', 'sequences', 'ap', 'arithmetic progression', 'progression'],
  ['logarithm', 'logarithms', 'log'],
  ['sets', 'set', 'relations', 'functions'],
  ['ratio', 'proportion', 'percentage'],
  ['chart', 'graph', 'bar chart', 'pie chart'],
  [' Reproduction', 'reproduction', 'how life continues'],
  ['linear', 'linear polynomial', 'linear equations in two variables'],
];

const SYNONYMS: Record<string, string[]> = {};
for (const group of SYNONYM_GROUPS) {
  for (const word of group) {
    const k = stem(norm(word).split(' ')[0]);
    if (!k) continue;
    SYNONYMS[k] = Array.from(new Set([...(SYNONYMS[k] || []), ...group.map(g => norm(g))]));
  }
}

// Memoised: without this, every document × token re-scans the whole vocabulary
// for typo variants, which made one query take seconds on a mid-range device.
const VARIANT_CACHE = new Map<string, string[]>();

function variantsFor(token: string, vocabulary: Set<string>): string[] {
  const cached = VARIANT_CACHE.get(token);
  if (cached) return cached;
  const base = stem(token);
  const out = new Set<string>([token, base]);

  // Explicit synonyms / Hindi terms.
  for (const key of [base, token]) {
    if (SYNONYMS[key]) SYNONYMS[key].forEach(v => out.add(norm(v)));
  }

  // Typo tolerance: find vocabulary words within edit distance 1.
  if (token.length >= 4) {
    for (const word of vocabulary) {
      if (Math.abs(word.length - base.length) > 1) continue;
      if (editDistance1(base, word)) out.add(word);
    }
  }
  const result = [...out];
  VARIANT_CACHE.set(token, result);
  return result;
}

function editDistance1(a: string, b: string): boolean {
  if (a === b) return true;
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0, j = 0, edits = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { i++; j++; continue; }
    if (++edits > 1) return false;
    if (a.length > b.length) i++;
    else if (a.length < b.length) j++;
    else { i++; j++; }
  }
  if (i < a.length || j < b.length) edits++;
  return edits <= 1;
}

// Build vocabulary once for typo correction.
const VOCABULARY = (() => {
  const set = new Set<string>();
  for (const doc of SEARCH_DOCS) {
    for (const t of norm(doc.keywords).split(' ')) {
      if (t.length >= 3) set.add(stem(t));
    }
  }
  return set;
})();

function scoreDoc(doc: SearchDoc, tokens: string[], phrase: string): { score: number; snippet: string } {
  const title = norm(doc.title);
  const subject = norm(`${doc.subject} ${doc.subjectAliases || ''}`);
  const book = norm(doc.book);
  const desc = norm(doc.description);
  const question = norm(doc.question || '');
  const answer = norm(doc.answer || '');
  const keywords = norm(doc.keywords);

  let score = 0;

  if (phrase && title.includes(phrase)) score += 20;
  if (phrase && question.includes(phrase)) score += 16;
  if (phrase && subject.includes(phrase)) score += 10;
  if (phrase && keywords.includes(phrase)) score += 4;

  for (const raw of tokens) {
    const vs = variantsFor(raw, VOCABULARY);
    let best = 0;
    for (const v of vs) {
      if (title.includes(v)) best = Math.max(best, 10);
      if (question.includes(v)) best = Math.max(best, 7);
      if (answer.includes(v)) best = Math.max(best, 4);
      if (desc.includes(v)) best = Math.max(best, 3);
      if (subject.includes(v)) best = Math.max(best, 3);
      if (book.includes(v)) best = Math.max(best, 2);
      if (keywords.includes(v)) best = Math.max(best, 1);
    }
    score += best;
  }

  const matched = tokens.filter(raw => {
    const vs = variantsFor(raw, VOCABULARY);
    return vs.some(v => keywords.includes(v));
  }).length;
  if (tokens.length) score += Math.round((matched / tokens.length) * 12);

  if (doc.kind === 'chapter') score += 3;
  else score += 1;

  const snippet = doc.question
    ? (doc.question.length > 160 ? doc.question.slice(0, 157) + '…' : doc.question)
    : (doc.description.length > 160 ? doc.description.slice(0, 157) + '…' : doc.description);

  return { score, snippet };
}

export function smartSearch(query: string, limit = 12): SearchResult[] {
  const q = norm(query);
  if (!q) return [];
  const tokens = q.split(' ').filter(t => t.length > 1);
  if (!tokens.length) return [];

  const scored: SearchResult[] = [];
  for (const doc of SEARCH_DOCS) {
    const { score, snippet } = scoreDoc(doc, tokens, q);
    if (score < 8) continue;
    scored.push({
      title: doc.kind === 'question' && doc.question
        ? (doc.question.length > 92 ? doc.question.slice(0, 89) + '…' : doc.question)
        : doc.title,
      subject: doc.subject,
      chapter: doc.chapter,
      url: doc.deepUrl || doc.url,
      snippet,
      kind: doc.kind,
      score,
    });
  }

  scored.sort((a, b) => b.score - a.score);

  // Keep at most 2 hits per chapter so one chapter cannot flood the list.
  const perChapter = new Map<string, number>();
  const results: SearchResult[] = [];
  for (const r of scored) {
    const key = r.subject + '|' + r.chapter;
    const n = perChapter.get(key) || 0;
    if (n >= 2) continue;
    perChapter.set(key, n + 1);
    results.push(r);
    if (results.length >= limit) break;
  }
  return results;
}
