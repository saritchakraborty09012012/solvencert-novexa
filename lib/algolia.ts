import algoliasearch from 'algoliasearch';

export const ALGOLIA_INDEX_NAME = 'solvencert_content';

// ─── Usage Limits (Algolia Free Tier) ────────────────────────────────────────
// 10K search requests/month  →  daily budget ≈ 333 (we cap at 300)
// Client-side counter only: keeps one browser from burning the shared quota.

const DAILY_SEARCH_LIMIT = 300;
const MONTHLY_SEARCH_LIMIT = 9500; // 500 safety buffer

const USAGE_KEY  = 'sn_algolia_usage';

interface UsageRecord {
  date:    string;   // YYYY-MM-DD
  month:   string;   // YYYY-MM
  daily:   number;
  monthly: number;
}

function getUsage(): UsageRecord {
  if (typeof window === 'undefined') return { date: '', month: '', daily: 0, monthly: 0 };
  try {
    const raw = localStorage.getItem(USAGE_KEY);
    if (!raw) return resetUsage();
    const rec: UsageRecord = JSON.parse(raw);
    const today = new Date().toISOString().slice(0, 10);
    const month = today.slice(0, 7);
    // Reset daily counter on new day
    if (rec.date !== today) { rec.date = today; rec.daily = 0; }
    // Reset monthly counter on new month
    if (rec.month !== month) { rec.month = month; rec.monthly = 0; }
    return rec;
  } catch { return resetUsage(); }
}

function resetUsage(): UsageRecord {
  const today = new Date().toISOString().slice(0, 10);
  const rec: UsageRecord = { date: today, month: today.slice(0, 7), daily: 0, monthly: 0 };
  if (typeof window !== 'undefined') localStorage.setItem(USAGE_KEY, JSON.stringify(rec));
  return rec;
}

function incrementUsage(): void {
  const rec = getUsage();
  rec.daily++;
  rec.monthly++;
  if (typeof window !== 'undefined') localStorage.setItem(USAGE_KEY, JSON.stringify(rec));
}

export function canSearch(): boolean {
  const rec = getUsage();
  return rec.daily < DAILY_SEARCH_LIMIT && rec.monthly < MONTHLY_SEARCH_LIMIT;
}

// ─── Client ──────────────────────────────────────────────────────────────────
export interface AlgoliaHit {
  objectID: string;
  kind?: 'chapter' | 'question';
  title?: string;
  subject?: string;
  book?: string;
  chapter?: string;
  url?: string;
  deepUrl?: string;
  description?: string;
  question?: string;
  answer?: string;
}

export interface AlgoliaSearchResponse {
  hits: AlgoliaHit[];
  nbHits: number;
  page: number;
  nbPages: number;
  fallback: boolean;
}

export function isAlgoliaConfigured(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_ALGOLIA_APP_ID && process.env.NEXT_PUBLIC_ALGOLIA_SEARCH_API_KEY);
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let _client: any = null;

function getClient() {
  if (!_client) {
    if (!isAlgoliaConfigured()) throw new Error('Algolia is not configured');
    _client = algoliasearch(process.env.NEXT_PUBLIC_ALGOLIA_APP_ID!, process.env.NEXT_PUBLIC_ALGOLIA_SEARCH_API_KEY!);
  }
  return _client;
}

const EMPTY: AlgoliaSearchResponse = { hits: [], nbHits: 0, page: 0, nbPages: 0, fallback: true };

export async function searchContent(
  query: string,
  options: { indexName?: string; hitsPerPage?: number; page?: number } = {}
): Promise<AlgoliaSearchResponse> {
  if (!query.trim() || !isAlgoliaConfigured() || !canSearch()) {
    // Silent graceful fallback: caller uses the local engine, never crash UX.
    return EMPTY;
  }

  try {
    incrementUsage();
    const index = getClient().initIndex(options.indexName || ALGOLIA_INDEX_NAME);
    const res = await index.search(query, {
      hitsPerPage: options.hitsPerPage || 10,
      page: options.page || 0,
      attributesToRetrieve: ['objectID', 'kind', 'title', 'subject', 'book', 'chapter', 'url', 'deepUrl', 'description', 'question', 'answer'],
      attributesToSnippet: ['question:25', 'description:20'],
    }) as { hits: AlgoliaHit[]; nbHits: number; page?: number; nbPages?: number };
    return { hits: res.hits, nbHits: res.nbHits, page: res.page ?? 0, nbPages: res.nbPages ?? 0, fallback: false };
  } catch {
    return EMPTY;
  }
}

export { getClient as getAlgoliaClient };
