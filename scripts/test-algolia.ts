/**
 * Relevance test battery for the Algolia index.
 *   npx tsx --env-file=.env.local scripts/test-algolia.ts
 * Uses only the public search key (read-only).
 */
import algoliasearch from 'algoliasearch';
import { ALGOLIA_INDEX_NAME } from '../lib/algolia';

const APP_ID = process.env.NEXT_PUBLIC_ALGOLIA_APP_ID || '';
const SEARCH_KEY = process.env.NEXT_PUBLIC_ALGOLIA_SEARCH_API_KEY || '';
const client = algoliasearch(APP_ID, SEARCH_KEY);
const index = client.initIndex(ALGOLIA_INDEX_NAME);

interface Case { q: string; expect: RegExp; }

const CASES: Case[] = [
  { q: 'polynomial',                        expect: /introduction to linear polynomials/i },
  { q: 'polynomail',                        expect: /introduction to linear polynomials/i },
  { q: 'linear polynomial',                 expect: /introduction to linear polynomials/i },
  { q: 'ganit',                             expect: /mathematics/i },
  { q: 'vigyan',                            expect: /science/i },
  { q: 'bhugol',                            expect: /shaping of the earth|social science/i },
  { q: 'mean of shuttlecocks',               expect: /how quantities combine/i },
  { q: 'how quantities combine',             expect: /how quantities combine/i },
  { q: 'cell',                              expect: /cell: the building block/i },
  { q: 'sound waves',                       expect: /sound waves/i },
  { q: 'probability',                       expect: /probability/i },
  { q: 'quadrilateral',                     expect: /quadrilaterals/i },
  { q: 'logarithms',                        expect: /logarithms/i },
  { q: 'surface area volume',               expect: /surface area and volume/i },
  { q: 'how i taught my grandmother',        expect: /how i taught my grandmother/i },
  { q: 'tissues',                           expect: /tissues in action/i },
  { q: 'reproduction',                      expect: /reproduction/i },
  { q: 'atom',                              expect: /atom|atomic/i },
  { q: 'data handling',                     expect: /understanding data/i },
  { q: 'what is a set',                      expect: /sets/i },
  { q: 'coordinate geometry',               expect: /coordinate geometry|use of coordinates/i },
  { q: 'itihas',                            expect: /social science/i },
  { q: 'average price',                     expect: /how quantities combine/i },
  { q: 'photosynthesis',                    expect: /./ },
  { q: 'nonsensexyz',                       expect: /__NONE__/ },
];

async function main() {
  let pass = 0;
  for (const c of CASES) {
    const res = await index.search(c.q, { hitsPerPage: 5 });
    const hits = res.hits as unknown as Array<{ title?: string; chapter?: string; subject?: string }>;
    const top = hits.slice(0, 3).map(h => `${h.title} · ${h.chapter} · ${h.subject}`).join(' || ');
    const ok = c.expect.source === '__NONE__' ? res.nbHits === 0 : c.expect.test(top);
    if (ok) pass++;
    console.log(`${ok ? 'PASS' : 'FAIL'}  "${c.q}"  (${res.nbHits} hits)`);
    console.log(`      ${top}`);
  }
  console.log(`\nSCORE ${pass}/${CASES.length}`);
}

main().catch(e => { console.error(e); process.exit(1); });
