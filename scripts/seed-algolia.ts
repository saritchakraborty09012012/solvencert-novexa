/**
 * Seeds the Algolia index from the real content tree.
 *
 *   npx tsx scripts/seed-algolia.ts
 *
 * Requires ALGOLIA_ADMIN_API_KEY (write key) and NEXT_PUBLIC_ALGOLIA_APP_ID,
 * normally already present in .env.local. Run it after any content change so
 * the hosted index matches the site.
 */
import algoliasearch from 'algoliasearch';
import { SEARCH_DOCS } from '../lib/search-index';
import { ALGOLIA_INDEX_NAME } from '../lib/algolia';

const APP_ID = process.env.NEXT_PUBLIC_ALGOLIA_APP_ID || '';
const ADMIN_KEY = process.env.ALGOLIA_ADMIN_API_KEY || '';

if (!APP_ID || !ADMIN_KEY) {
  console.error('Missing NEXT_PUBLIC_ALGOLIA_APP_ID or ALGOLIA_ADMIN_API_KEY');
  process.exit(1);
}

const records = SEARCH_DOCS.map(d => ({
  objectID: d.id,
  kind: d.kind,
  title: d.title,
  subject: d.subject,
  book: d.book,
  chapter: d.chapter,
  url: d.url,
  deepUrl: d.deepUrl || d.url,
  description: d.description,
  question: d.question || '',
  answer: d.answer || '',
  keywords: d.keywords,
  subjectAliases: d.subjectAliases,
  rank: d.kind === 'chapter' ? 2 : 1,
}));

const settings = {
  // Order matters: subject aliases first so "vigyan" prefers Science over a
  // chapter whose title merely contains "Science", then chapter titles, etc.
  searchableAttributes: ['subjectAliases', 'title', 'question', 'keywords', 'subject', 'book', 'chapter', 'description', 'answer'],
  attributesForFaceting: ['filterOnly(kind)', 'subject', 'chapter'],
  customRanking: ['desc(rank)'],
  attributesToRetrieve: ['objectID', 'kind', 'title', 'subject', 'book', 'chapter', 'url', 'deepUrl', 'description', 'question', 'answer'],
  ignorePlurals: true,
  removeStopWords: ['en'],
  minWordSizefor1Typo: 4,
  minWordSizefor2Typos: 8,
  typoTolerance: true,
};

// Hindi/romanised terms students actually type. Multi-way: any one matches all.
const synonyms = [
  { objectID: 'syn-ganit', type: 'synonym' as const, synonyms: ['ganit', 'ganita', 'maths', 'mathematics'] },
  { objectID: 'syn-vigyan', type: 'synonym' as const, synonyms: ['vigyan', 'science'] },
  { objectID: 'syn-angreji', type: 'synonym' as const, synonyms: ['angreji', 'english'] },
  { objectID: 'syn-samajik', type: 'synonym' as const, synonyms: ['samajik', 'samajik vigyan', 'social science', 'sst'] },
  { objectID: 'syn-bhugol', type: 'synonym' as const, synonyms: ['bhugol', 'geography'] },
  { objectID: 'syn-itihas', type: 'synonym' as const, synonyms: ['itihas', 'history'] },
  { objectID: 'syn-mean', type: 'synonym' as const, synonyms: ['average', 'mean'] },
  { objectID: 'syn-graph', type: 'synonym' as const, synonyms: ['graph', 'chart'] },
];

async function main() {
  const client = algoliasearch(APP_ID, ADMIN_KEY);
  const index = client.initIndex(ALGOLIA_INDEX_NAME);

  console.log(`Index: ${ALGOLIA_INDEX_NAME} · records: ${records.length}`);

  // Replace the whole index so removed content does not linger.
  await index.clearObjects().wait();

  const BATCH = 500;
  for (let i = 0; i < records.length; i += BATCH) {
    await index.saveObjects(records.slice(i, i + BATCH)).wait();
    console.log(`  saved ${Math.min(i + BATCH, records.length)}/${records.length}`);
  }

  await index.setSettings(settings).wait();
  await index.saveSynonyms(synonyms, { replaceExistingSynonyms: true }).wait();

  const { nbHits } = await index.search('polynomial');
  console.log(`Done. Sanity search "polynomial" → ${nbHits} hits.`);
}

main().catch(err => { console.error(err); process.exit(1); });
