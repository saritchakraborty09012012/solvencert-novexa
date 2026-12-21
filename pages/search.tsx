import React, { useState, useEffect, useRef, useCallback } from 'react';
import type { GetServerSideProps } from 'next';
import Link from 'next/link';
import { Search, BookOpen, X, Mic, MicOff } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import AutoGrowTextarea from '@/components/features/AutoGrowTextarea';
import { CLASS_9_SUBJECTS } from '@/lib/content';
import { smartSearch, type SearchResult } from '@/lib/search-engine';
import { searchContent, type AlgoliaHit } from '@/lib/algolia';
import { cn } from '@/utils/helpers';

function truncate(s: string, n: number): string {
  return s.length > n ? s.slice(0, n - 1) + '…' : s;
}

function hitToResult(h: AlgoliaHit): SearchResult {
  const question = h.question || '';
  return {
    title: h.kind === 'question' && question ? truncate(question, 92) : (h.title || 'Untitled'),
    subject: h.subject || '',
    chapter: h.chapter || '',
    url: h.deepUrl || h.url || '/',
    snippet: truncate(question || h.description || '', 160),
    kind: h.kind === 'question' ? 'question' : 'chapter',
    score: 0,
  };
}

export default function SearchPage({ initialQuery = '' }: { initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState<SearchResult[]>(() =>
    initialQuery.trim() ? smartSearch(initialQuery) : []
  );
  const [listening, setListening] = useState(false);
  const recogRef = useRef<SpeechRecognition | null>(null);
  const requestRef = useRef(0);

  // Algolia first; the local engine paints instantly and remains the fallback
  // when Algolia is unconfigured, rate-limited, empty or unreachable.
  const doSearch = useCallback(async (q: string) => {
    const reqId = ++requestRef.current;
    if (!q.trim()) { setResults([]); return; }

    const local = smartSearch(q);
    setResults(local);

    const res = await searchContent(q, { hitsPerPage: 12 });
    if (reqId !== requestRef.current) return; // a newer keystroke won
    if (!res.fallback && res.hits.length) {
      // Merge instead of replace: the Algolia index and the local index do not
      // cover exactly the same documents, so replacing made the result count
      // flicker between runs (e.g. the chapter hit appearing only sometimes).
      const remote = res.hits.map(hitToResult);
      const seen = new Set(remote.map(r => r.url));
      setResults([...remote, ...local.filter(l => !seen.has(l.url))]);
    }
    // fallback (or zero Algolia hits): keep the local results already shown
  }, []);

  useEffect(() => { const t = setTimeout(() => doSearch(query), 120); return () => clearTimeout(t); }, [query, doSearch]);

  function toggleMic() {
    if (typeof window === 'undefined') return;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) return;

    if (listening) { recogRef.current?.stop(); setListening(false); return; }

    const recog = new SR() as SpeechRecognition;
    recog.lang = 'en-IN'; recog.continuous = false; recog.interimResults = true;
    recogRef.current = recog;

    recog.onstart = () => setListening(true);

    recog.onresult = (e: SpeechRecognitionEvent) => {
      let transcript = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        transcript += e.results[i][0].transcript;
      }
      // Show transcript live in the search bar
      setQuery(transcript);
    };

    recog.onend = () => setListening(false);
    recog.onerror = () => setListening(false);
    recog.start();
  }

  return (
    <Layout title="Search NCERT Solutions — Class 9 CBSE" description="Search across all NCERT Class 9 solutions — Maths, Science, English. Finds chapters and questions by topic, synonym or near-match." canonical="/search" noindex>
      <div className="max-w-screen-md mx-auto px-6 py-10">
        <div className="mb-8">
          <h1 className="text-2xl font-display font-bold text-[var(--text-primary)] mb-1">Search</h1>
          <p className="text-sm text-[var(--text-muted)]">Search chapters and questions — handles synonyms, Hindi words and spelling mistakes.</p>
        </div>

        {/* Search input with live voice transcript */}
        <div className="relative mb-6">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none" />
          <AutoGrowTextarea
            autoFocus
            value={query}
            onChange={setQuery}
            onEnter={() => {}}
            lineHeightPx={24}
            placeholder={listening ? 'Listening…' : 'Search chapters, topics, questions…'}
            className={cn('input-field pl-11 pr-20 text-base', listening && 'ring-2 ring-red-400')}
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
            {query && !listening && (
              <button onClick={() => setQuery('')} className="p-1.5 rounded text-[var(--text-muted)] hover:text-[var(--text-primary)]"><X size={15} /></button>
            )}
            <button onClick={toggleMic} title={listening ? 'Stop' : 'Search by voice'}
              className={cn('p-2 rounded-lg transition-all', listening ? 'bg-red-500 text-white animate-pulse' : 'bg-[var(--surface-2)] text-[var(--text-muted)] hover:text-blue-500')}>
              {listening ? <MicOff size={14} /> : <Mic size={14} />}
            </button>
          </div>
        </div>

        {listening && (
          <p className="text-center text-sm text-red-500 mb-4 flex items-center justify-center gap-2">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse inline-block" />
            Listening… speak your question
          </p>
        )}

        {results.length > 0 ? (
          <div className="space-y-2">
            <div className="flex items-center gap-2 mb-3">
              <p className="text-xs text-[var(--text-muted)]">{results.length} results</p>
            </div>
            {results.map((r, i) => (
              <Link key={i} href={r.url} className="card p-4 flex items-start gap-3 hover:scale-[1.01] transition-transform">
                <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <BookOpen size={14} className="text-blue-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-[var(--text-primary)] line-clamp-2">{r.title}</p>
                  <div className="flex items-center gap-2 mt-1 flex-wrap">
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-[var(--surface-2)] text-[var(--text-muted)]">{r.subject}</span>
                    <span className="text-[10px] text-[var(--text-muted)]">{r.chapter}</span>
                    {r.snippet && <span className="text-[10px] text-[var(--text-muted)] hidden sm:inline">· {r.snippet}</span>}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : query ? (
          <div className="text-center py-12">
            <Search size={32} className="mx-auto text-[var(--text-muted)] mb-3" />
            <p className="font-semibold text-[var(--text-primary)] mb-1">No results for &ldquo;{query}&rdquo;</p>
            <p className="text-sm text-[var(--text-muted)]">Try different keywords or browse below.</p>
          </div>
        ) : (
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--text-muted)] mb-3">Browse by Subject</p>
            <div className="grid grid-cols-2 gap-3">
              {CLASS_9_SUBJECTS.filter(s => s.id !== 'it-part-a' && s.id !== 'sanskrit-sharda' && s.id !== 'hindi' && s.id !== 'sst-part-2' && s.id !== 'maths-part-2').map(s => (
                <Link key={s.id} href={`/class-9/${s.slug}`} className="card p-4 flex items-center gap-3">
                  <span className="text-xl">{s.icon}</span>
                  <div>
                    <p className="text-sm font-semibold text-[var(--text-primary)]">{s.id === 'it-part-b' ? 'IT' : (s.id === 'sanskrit-reva' || s.id === 'hindi-reva') ? s.name : s.name}</p>
                    <p className="text-xs text-[var(--text-muted)]">{s.id === 'it-part-b' ? '5 chapters' : s.id === 'sanskrit-reva' ? '22 chapters' : s.id === 'hindi-reva' ? '22 chapters' : s.id === 'maths' ? '14 chapters (Parts I & II)' : `${s.chapters.length} chapters`}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}

// Search Console cleanup (see pages/index.tsx): the old SearchAction schema made
// Google crawl `/search?q={search_term_string}` literally, and it still reports
// that URL as "Alternate page with proper canonical tag" (last crawled 24 Nov,
// before the schema was removed). 308 the phantom template URL to the clean
// /search (noindex) so it drops out of the index report. Real ?q= values are
// passed through and run as an actual search instead of being ignored.
export const getServerSideProps: GetServerSideProps<{ initialQuery: string }> = async ({ query }) => {
  const raw = Array.isArray(query.q) ? query.q[0] : query.q;
  const q = typeof raw === 'string' ? raw : '';
  let decoded = q;
  try { decoded = decodeURIComponent(q); } catch { /* keep raw value */ }
  if (decoded.includes('{search_term_string}')) {
    return { redirect: { destination: '/search', permanent: true } };
  }
  return { props: { initialQuery: q } };
};
