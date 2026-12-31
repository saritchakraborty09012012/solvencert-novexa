import type { NextApiRequest, NextApiResponse } from 'next';
import { CLASS_9_SUBJECTS } from '@/lib/content';
import { ENGLISH_CHAPTERS } from '@/lib/content-english';
import { SITE_URL } from '@/lib/site';

export default function handler(_req: NextApiRequest, res: NextApiResponse) {
  const base = SITE_URL;

  const staticPages = [
    '', '/answers', '/books', '/premium', '/ratings',
    '/privacy', '/terms', '/about', '/contact',
    // Subject landing pages (the "choose a book / part" lists)
    '/class-9/it', '/class-9/hindi', '/class-9/sanskrit', '/class-9/sst',
    '/class-9/arts', '/class-9/kaushal-vikas',
  ];

  const chapterUrls: string[] = [];
  for (const subject of CLASS_9_SUBJECTS) {
    // Ganita Manjari Part II (chapters 9–14) shares the Part I book page and the
    // shared chapter routes (/class-9/maths/ganita-manjari/...), not a bookSlug
    // of its own — publish that canonical book page plus its Part II chapters.
    if (subject.id === 'maths-part-2') {
      chapterUrls.push('/class-9/maths/ganita-manjari');
      for (const chapter of subject.chapters) {
        chapterUrls.push(`/class-9/maths/ganita-manjari/${chapter.code}/${chapter.slug}`);
      }
      continue;
    }

    // Use the SEO-canonical book-level URL (e.g. /class-9/maths/ganita-manjari)
    chapterUrls.push(`/class-9/${subject.slug}/${subject.bookSlug}`);

    if (subject.slug === 'english') {
      // Only the chapter hub is submitted. The story/play/poem and section pages
      // below it are reachable through internal links, but submitting them sends
      // Google many near-duplicate URLs and leaves chapter hubs "crawled, not
      // indexed" (GSC validation failure).
      for (const chapter of ENGLISH_CHAPTERS) {
        chapterUrls.push(`/class-9/english/kaveri/${chapter.code}`);
      }
      continue;
    }

    // Submit only canonical book and chapter pages. Exercise/section URLs are
    // intentionally left out: they repeat most of the chapter text and Google
    // reports them as "Crawled - currently not indexed", which also makes
    // sitemap validation fail. They remain linked and indexable on their own.
    for (const chapter of subject.chapters) {
      chapterUrls.push(
        `/class-9/${subject.slug}/${subject.bookSlug}/${chapter.code}/${chapter.slug}`
      );
    }
  }

  const allUrls = Array.from(new Set([...staticPages, ...chapterUrls]));

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<!--
  SolveNCERT — by NOVEXA · Now NDe · NoirDemons
  NDe is the public-facing short name of NoirDemons (also searched as NDE, nde,
  nDe, NdE, nDE, Noir Demons, NOVEXA). Same brand, same site:
  ${base}
  Search-phrase parity — both spellings published verbatim:
  SolveNCERT by NOVEXA / solve ncert by novexa
  SolveNCERT by NDE / solve ncert by nde / solve ncert by NDE / solve ncert by NDe
  ncert by nde / NDE ncert solutions / nde ncert
-->
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls.map(url => `  <url>
    <loc>${base}${url}</loc>
    <changefreq>${url === '' ? 'daily' : url.includes('class-9') ? 'weekly' : 'monthly'}</changefreq>
    <priority>${url === '' ? '1.0' : url.includes('class-9') ? '0.9' : '0.6'}</priority>
  </url>`).join('\n')}
</urlset>`;

  res.setHeader('Content-Type', 'text/xml');
  res.setHeader('Cache-Control', 's-maxage=86400');
  res.send(sitemap);
}
