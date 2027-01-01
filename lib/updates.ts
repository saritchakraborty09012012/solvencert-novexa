/**
 * ─────────────────────────────────────────────────────────────────────────────
 * What's New — the site's update log
 * ─────────────────────────────────────────────────────────────────────────────
 * This is a *code-defined* list, not a database table. To announce a front-end
 * change (a single question, a new diagram, a correction, a new feature, a new
 * chapter/book/part/class/subject, …) add a new entry at the TOP of `UPDATES`
 * with a fresh unique `id` and the date it goes live.
 *
 * IMPORTANT — for question-level updates (any single question, diagram or
 * answer change), the `title` and `summary` MUST name the exact location:
 * section/exercise name + question number, e.g. "Think & Reflect, Page 8,
 * Q1 in Maths Ch10". For Think & Reflect / Pause and Ponder boxes in Maths
 * and Science, ALWAYS include the book page number too. Generic summaries
 * like "questions now match the book" are not allowed.
 *
 * Two things read this list:
 *   1. components/features/WhatsNewPopup.tsx — the dismissible popup shown to
 *      every visitor (guest, free, premium) on their first visit after an update.
 *   2. pages/settings/updates.tsx — the Updates page inside Settings, which only
 *      shows entries dated on/after the logged-in user's signup date.
 *
 * Keep `UPDATES` sorted newest-first. Dates are plain `YYYY-MM-DD` strings so
 * they compare correctly and never depend on the server's timezone.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type UpdateType = 'feature' | 'content' | 'fix' | 'release';

export interface UpdateEntry {
  /** Stable unique id. Changing it makes the popup appear again — use a new id for a new update. */
  id: string;
  /** Date the update went live, `YYYY-MM-DD`. */
  date: string;
  type: UpdateType;
  /** Short headline, ideally under 40 characters. */
  title: string;
  /** One short value point (about 90 characters max), shown in the popup and Settings. */
  summary: string;
  /** Optional extra detail. Keep it short; the popup shows one update at a time. */
  body?: string;
  /**
   * Link to the thing that changed. Append `#anchor` to land exactly on a
   * question or section, e.g.
   * `/class-9/maths/ganita-manjari/0904ch09/...#q-ex9.1-q17`.
   */
  href?: string;
  hrefLabel?: string;
  /** Mark Part II books so the UI can show a Part II tag. */
  partTwo?: boolean;
  /** Optional poster/image shown with the update (public path, e.g. /updates/poster.jpg). */
  image?: string;
  /** Alt text for the optional image. */
  imageAlt?: string;
}

export const UPDATE_TYPE_LABEL: Record<UpdateType, string> = {
  feature: 'New feature',
  content: 'New content',
  fix: 'Correction',
  release: 'Release',
};

/** Newest first. Add new updates at the top. */
export const UPDATES: UpdateEntry[] = [
  {
    id: 'youtube-channel-launched',
    date: '2027-01-01',
    type: 'feature',
    title: 'SolveNCERT is now on YouTube',
    summary: 'Lectures for every chapter and subject on our new YouTube channel — new videos posted as we make them.',
    body: 'We are introducing our YouTube channel with chapter-wise lecture videos covering every subject. We are still working on it — videos are posted as soon as we make them, so subscribe to the channel and check back often for new lessons.',
    href: 'https://www.youtube.com/channel/UCREEK1CoNhCx0CvYrnIuCjw',
    hrefLabel: 'Visit our YouTube channel',
  },
  {
    id: 'homepage-hydration-maths-page-speed',
    date: '2027-01-01',
    type: 'fix',
    title: 'Faster Maths pages + footer year fix',
    summary: 'Fixed the footer year mismatch across time zones and cut Maths Part I page data by over half.',
    body: 'Home-page footer no longer shows a different year before hydration and no longer logs a React mismatch error in other time zones. Nine embedded Maths Part I diagrams now load as image files, so chapter and exercise pages send far less data (for example Maths Ch1 page data dropped from about 830 kB to 60 kB) while every diagram still displays.',
    href: '/class-9/maths/ganita-manjari/0904ch01/orienting-yourself-the-use-of-coordinates',
    hrefLabel: 'Open Maths Ch1',
  },
  {
    id: 'soulrise-class10-11-coming-soon',
    date: '2026-12-31',
    type: 'release',
    title: 'SoulRise: Class 10 & 11 coming soon',
    summary: 'A new era begins — Class 10th and Class 11th NCERT solutions are coming to SolveNCERT.',
    body: 'The SoulRise update is on its way: complete Class 10th and Class 11th solutions in the same hassle-free, exam-ready style. Stay tuned — Learn, Practice, Succeed.',
    image: '/updates/soulrise-class10-11.jpg',
    imageAlt: 'SoulRise — A New Era Begins: Class 10th and 11th Solutions coming soon on SolveNCERT',
  },
  {
    id: 'kaushal-ch4-ch8-notice',
    date: '2026-12-28',
    type: 'content',
    title: 'Kaushal Ch4 & Ch8 now listed',
    summary: 'Chapters 4 and 8 now appear with a notice that they have no exercises in the book.',
    body: 'Kaushal Vikas (Class 9): Chapters 4 (Additional Vocations — Work with Life Forms) and 8 (Additional Vocations — Work with Machines and Materials) are now listed in chapter order. The book gives no exercises for these chapters, so each one simply says: "This chapter has no exercises in the book."',
    href: '/class-9/kaushal-vikas/kaushal-vikas/0907kv04/additional-vocations-life-forms/s1',
    hrefLabel: 'Open Kaushal Ch4',
  },
  {
    id: 'english-listening-pictures-fixes',
    date: '2026-12-28',
    type: 'fix',
    title: 'English: listening pictures added, Ch7 essay completed',
    summary: 'Listen-and-Respond pictures in Ch1 (p.30), Ch3 (p.93) and Ch6 (p.188) now show; Ch7 Writing Task essay is complete, simile label and Ch6 reported-speech item 1 fixed.',
    body: 'English Kaveri (Class 9): the three Listen-and-Respond picture tasks now display their book pictures — Ch1 travellers (book p.30), Ch3 school-garden pictures (book p.93) and Ch6 stringed instruments including the yazh (book p.188). Ch4 picture answers were made concrete (walking-stick options, sensory phrase mapping), Ch6 reported speech now includes item 1, Ch7 poem devices label the weeds comparison correctly as a simile, and the Ch7 outline-only Writing Task now has a complete model essay.',
    href: '/class-9/english/kaveri/0903ch01/bharat-our-land/s7',
    hrefLabel: 'Open Ch1 listening',
  },
  {
    id: 'advanced-maths-science-audit-fixes',
    date: '2026-12-27',
    type: 'fix',
    title: 'Advanced Maths & Science: errors fixed',
    summary: 'Ex 2.2(1e), 3.3 Q1, 4.2 Q3 in Advanced Maths and the gravitation/torque/A–R keys in Advanced Science corrected; missing Ex 3.4 Q3–Q5 graphs added.',
    body: 'Advanced Mathematics (Optional) and Advanced Science (Optional) were audited against their textbooks. In Advanced Maths: corrected Ex 1.1 Q2 rational/irrational lists, Ex 1.2(1vii) to 2ⁿ, Ex 1.3 set operands, Ex 2.2(1e) to log₃9 = 2, Ex 2.3 Q8 repeating base 43/30, Ex 3.3 Q1 function classification, Ex 4.2 Q3 to √(ac−bd) = 5, Ex 4.4 steps/answer, and added the missing Ex 3.4 Q3–Q5 graph questions. In Advanced Science: fixed the reversed gravitation reasoning (Ex 3.3 Q1), swapped torque directions (Ex 3.5 Q5), corrected the assertion–reason letter (Ch7 Q17), and gave data-based growth phases (Ch10 Ex 10.4 Q2, Ex 10.6 Q6).',
    href: '/class-9/advanced-science/science-advanced',
    hrefLabel: 'Open Advanced Science',
  },
  {
    id: 'iravati-ch1-10-audit-fixes',
    date: '2026-12-27',
    type: 'fix',
    title: 'Iravati Ch1–10: wrong answers corrected',
    summary: 'Ch1 Ex1 Q1(c)–Q3(b), Ch2 Q1–Q2, Ch3 Q2, Ch7 Q2(a), Ch10 Q3(c) and more now match the book; missing Ch6 activity Q3 added.',
    body: 'Sanskrit Iravati (Class 9) was verified chapter by chapter against the textbook. Wrong one-word answers, true/false keys and full-sentence answers were corrected in Ch1–Ch4 and Ch6–Ch10 (e.g. Ch2 पर्यङ्कस्य/आम् keys, Ch3 middle-region and Himalaya rivers, Ch7 भारकारि fill, Ch10 मधुर विपाक), a grammar slip in the Ch8 activity paragraph was fixed, and the missing Ch6 क्रियाकलाप Q3 (lesson verbs, book p.48) was added.',
    href: '/class-9/sanskrit/iravati/0904ir01/aham-namami/s1',
    hrefLabel: 'Open Iravati Ch1',
  },
  {
    id: 'iravati-q3c-grammar',
    date: '2026-12-25',
    type: 'fix',
    title: 'Iravati Ch1, Exercise 1, Q3(c)',
    summary: 'Exercise 1 Q3(c) answer corrected to match the verse form.',
    href: '/class-9/sanskrit/iravati/0904ir01/aham-namami/s1',
    hrefLabel: 'Open Iravati Ch1',
  },
  {
    id: 'sanskrit-sharda-audit-fixes',
    date: '2026-12-25',
    type: 'fix',
    title: 'Sanskrit Sharda: 115 fixes + figures',
    summary: 'Four missing exercises restored, wrong answers corrected (incl. all of Ch9 Q10), underlines restored, park/grid/robot/varṇamālā figures shown.',
    body: 'Sanskrit Sharda (Class 9) was checked page by page against the textbook: 100 answers/texts corrected - most importantly Ch9 Q10 (all six voice conversions were missing), Ch8 Q1 (scrambled stems), Ch3 speaker attributions, and dozens of spelling/case fixes. Four entirely missing exercises were restored (Ch7 Q3, Ch8 Q6-Q7, Ch11 Q3), missing sentences in Ch5/Ch7/Ch9 prompts were put back, and रेखाङ्कित/स्थूलाक्षर underlines are rendered again. Five book figures were added: the Ch4 park picture with word box, the Ch5 9×9 word grid and robot-lab picture, and the Ch11 varṇamālā and sthāna-karaṇa charts.',
    href: '/class-9/sanskrit/sharda',
    hrefLabel: 'Open Sanskrit',
  },
  {
    id: 'maths-p1-ch4-figures',
    date: '2026-12-22',
    type: 'fix',
    title: 'Maths I Ch4: Fig. 4.4 & 4.6 added',
    summary: 'Think & Reflect Q4Q5 in Ch4 now show the book figures they ask you to label and observe.',
    body: 'Maths Part I, Chapter 4 (Exploring Algebraic Identities), Think and Reflect Q4 and Q5 referred to Fig. 4.4 and Fig. 4.6, which were missing. Both are now shown as clean crops from the textbook (the (a+b+c)² area model and the algebra-tile rows).',
    href: '/class-9/maths/ganita-manjari/0904ch04/exploring-algebraic-identities/ex4.reflect',
    hrefLabel: 'Open Chapter 4',
  },
  {
    id: 'it-sst2-kv-figures',
    date: '2026-12-22',
    type: 'content',
    title: 'IT, SST II & Kaushal figures fixed',
    summary: 'Missing IT figures added, five broken SST Part II tables re-cropped, and the fake Kaushal “stool” replaced with the real one.',
    body: 'Figures from the site-wide visual audit: IT (Code 402) got 12 figure files for 7 questions (Ch 3, Ch 4, Employability Ch 3); five broken Social Science Part II crops were re-cropped from the book (biome pyramid, LET’S EXPLORE table, e-governance chart, budget table, tax slabs); Kaushal Vikas got 6 missing figures (Figs. 7.8–9.8) and its “stool” figure is now the actual Figure 5.10 3D stool instead of a copy of the house plan.',
  },
  {
    id: 'arts-sst-figures-added',
    date: '2026-12-21',
    type: 'content',
    title: 'Arts & SST I: 44 book figures added',
    summary: 'Arts questions finally show the artworks they ask about, and SST Part I gets its missing maps and diagrams.',
    body: 'Arts (Madhurima) had no images at all although 26 questions ask about figures and artworks (Fig. 13.13 Milky Way, Fig. 14.5 Jamini Roy, dance figures 10.29–10.32 and 11.9–11.16, history figures, …) — all are now shown, cropped from the textbooks at 220 dpi and checked one by one. Social Science Part I got 17 figures for questions that said “the map above” or “Fig. 9.8 shows …”.',
    href: '/class-9/arts/madhurima',
    hrefLabel: 'Open Arts',
  },
  {
    id: 'science-text-audit-fixes',
    date: '2026-12-21',
    type: 'fix',
    title: 'Science: 23 answers fixed, fake exercises gone',
    summary: 'Science questions now match the book; the made-up “Chapter Exercises” in Ch6 and Ch7 were removed.',
    body: 'Science (Class 9): 10 question texts were corrected to the book wording (Ch 6, 8, 9, 10, 11, 12), 11 answer keys/solutions were fixed (Ch 2, 4, 5, 7, 9, 10, 11, 13) and 2 solutions were rewritten in full (Ch 1 Q3, Ch 4 Q13). The “Chapter Exercises” in Ch 6 and Ch 7 did not exist in the book (they duplicated Pause and Ponder), so they were removed. Ch 4 Q7 was checked against Fig. 4.28 and needed no change.',
    href: '/class-9/science/exploration',
    hrefLabel: 'Open Science',
  },
  {
    id: 'maths-p1-reflect-answers',
    date: '2026-12-21',
    type: 'content',
    title: 'Maths I: every Think & Reflect answered',
    summary: 'All 69 Think and Reflect questions in Maths Part I now have worked answers instead of “refer to the textbook”.',
    body: 'Maths Part I (Ganita Manjari), Think and Reflect boxes in Chapters 1–8: all 69 questions now carry a step-by-step answer with a boxed final line, worked out from the chapter context and checked with Python/SymPy where they compute something (e.g. the coordinate claim (x, y) = (y, x) ⇔ x = y). No “see page X” pointers remain.',
    href: '/class-9/maths/ganita-manjari',
    hrefLabel: 'Open Maths',
  },
  {
    id: 'maths-p2-ch12-end-q24-figure-recropped',
    date: '2026-12-21',
    type: 'fix',
    title: 'Maths II Ch12 end Q24: full figure',
    summary: 'Fig. 12.43 for “What fraction of the square is shaded?” now shows the complete square, not just the inner part.',
    body: 'Maths Part II, Chapter 12, End-of-Chapter Q24: the figure is now a complete high-resolution crop of Fig. 12.43 from the book (outer square with its midpoint marks, the crossing lines and the shaded inner square). A verification pass over all 85 replaced figures confirmed the other 84 are genuine improvements.',
    href: '/class-9/maths/ganita-manjari/0904ch12/quadrilaterals/ex12.end',
    hrefLabel: 'Open Chapter 12',
    partTwo: true,
  },
  {
    id: 'english-extract-passages',
    date: '2026-12-21',
    type: 'content',
    title: 'English: extract passages added',
    summary: 'All Critical Reflection extract questions now show the passage they ask about, verbatim from the book.',
    body: 'English (Kaveri): every Critical Reflection extract section was missing the passage it quotes. All 28 extracts now start with “Read this extract:” followed by the exact book text (checked against the rendered book pages). Listen-and-Respond sections point to the book’s transcript page where one exists. Also fixed: Maths I Ch 6 end-of-chapter questions 19 and 26 now appear in numeric order.',
    href: '/class-9/english/kaveri',
    hrefLabel: 'Open English',
  },
  {
    id: 'maths-p1-audit-fixes',
    date: '2026-12-21',
    type: 'fix',
    title: 'Maths I: 65 audited answers fixed',
    summary: 'Wrong answers, missing parts and unusable diagrams across Maths Part I Ch1–Ch8 corrected against the book.',
    body: 'A chapter-by-chapter comparison of Maths Part I with the textbook fixed 65 items: 53 solutions rewritten, 22 answer keys and 22 question texts corrected (e.g. Ex 4.5 Q1 simplified expressions, Ex 6 end Q26 rectangle-area formula, Ex 7 end Q12 missing sub-parts, Ex 8 end Q11 GP terms, Ex 8.1 Q1(iii) sequence). Circumcircle diagrams in Ex 5.1 now really pass through the triangle’s vertices, and every numeric answer was recomputed.',
    href: '/class-9/maths/ganita-manjari',
    hrefLabel: 'Open Maths',
  },
  {
    id: 'science-figures-fixed',
    date: '2026-12-21',
    type: 'fix',
    title: 'Science: 45 figures repaired',
    summary: 'Science diagrams that were blank, clipped or showing the wrong page now show the complete textbook figure.',
    body: 'A visual check of every Science figure found 44 broken files (blank images, text strips, wrong or clipped figures) plus one figure reused by two questions. All are now clean high-resolution crops of the correct book figure with its caption (e.g. Fig. 2.10 now really shows the bacterial, plant and animal cells). Ch7 Q12 (the Moon-throw question) no longer shows Fig. 7.38, which belongs to Q13.',
    href: '/class-9/science/exploration',
    hrefLabel: 'Open Science',
  },
  {
    id: 'maths-p2-forty-figures-fixed',
    date: '2026-12-20',
    type: 'fix',
    title: 'Maths II: 40 book figures replaced',
    summary: 'Ch12, Ch13 and Ch14 figures that showed the wrong page fragment now show the right textbook figure.',
    body: 'A figure-by-figure visual comparison against the textbook found 40 wrong images in Maths Part II (Ch12, Ch13, Ch14): some showed a neighbouring figure or a fragment of page text (e.g. the pentagon figure was the next exercise’s parallelogram, the hat figure was just letters). Each was re-cropped from the book at 300 dpi and checked against the question it belongs to. Also: Science Ch3 Q6 assertion–reason part D corrected to (iii) (A true, R false), Science Ch10 Q3 option letter corrected to (iii) 5 Hz, and the English Ch5 notice no longer carries the site author’s name.',
    href: '/class-9/maths/ganita-manjari',
    hrefLabel: 'Open Maths',
    partTwo: true,
  },
  {
    id: 'maths-p2-ch13-end-q1-figure',
    date: '2026-12-20',
    type: 'fix',
    title: 'Maths II Ch13 end Q1: real graph',
    summary: 'The figure for the y = 3x graph in Ch13 end-of-chapter Q1 was a badly cropped page scan; it is now the exact book graph.',
    body: 'Maths Part II, Chapter 13 (Two Variables, One Line), End-of-Chapter Exercises Q1: the printed graph (y = 3x through (0,0) and (2,6), with the full grid from −3 to 4 and −4 to 8) is now shown as a clean high-resolution crop of the textbook figure instead of a cut-off scan. The solution itself (slope 3, y-intercept 0, 15 cm after 5 min, 7 min for 21 cm, (4,10) not on the line, intersection (3,9)) is unchanged and correct.',
    href: '/class-9/maths/ganita-manjari/0904ch13/two-variables-one-line/ex13.end',
    hrefLabel: 'Open Chapter-end Exercises',
    partTwo: true,
  },
  {
    id: 'quiz-db-save-jwt-dec20',
    date: '2026-12-20',
    type: 'fix',
    title: 'Quizzes now save to your history',
    summary: 'Quiz attempts are stored under your own account (row-level security), and search results no longer flicker.',
    body: 'Quiz generation and submission now act as your signed-in account, so attempts, answers and scores are saved to your history and analytics (guests get no database rows at all). The 406 error on a quiz page is gone. Search now merges the Algolia and local results instead of replacing one with the other, so the same query always shows the same results. Home subject cards show the correct chapter counts (Mathematics 14 across Parts I & II, Advanced Science 9).',
  },
  {
    id: 'ui-audit-fixes-dec20',
    date: '2026-12-20',
    type: 'fix',
    title: 'Quizzes, Study Room & mobile header fixed',
    summary: 'Real quiz stats, results never lost, Study Room opens, Save stays visible, and the phone header no longer overflows.',
    body: 'Fixes from a full site audit: the Quizzes dashboard showed made-up stats (Last Quiz 8/10, Level 12) - it now shows your real attempts, accuracy and best score. A finished quiz always shows its results (graded in the browser if saving fails). The Study Room no longer bounces you to the home page while your login is still loading. The Save button stays visible in both Answer Key and School Level Solution views. Saved-page previews no longer show raw Markdown. Search shows one Mathematics card (14 chapters, Parts I & II). The quiz wizard now lists the Part II chapters. On phones the header fits the screen again (theme buttons moved to Settings in small screens). Also: the Quizzes page grid image now loads.',
  },
  {
    id: 'maths-p2-ch12-synthetic-proofs',
    date: '2026-12-20',
    type: 'content',
    title: 'Maths II Ch12: pure geometry proofs',
    summary: 'Ex 12.1 Q3 and chapter-end Q21, Q22, Q24 rewritten without coordinates, with a proper triangulation proof.',
    body: 'Maths Part II, Chapter 12: Ex 12.1 Q3(ii)–(iii) counterexamples are now built synthetically (an isosceles dart with AB = CD and reflex 225°; a symmetric dart with 30°, 90°, 30°, 210°). Chapter-end Q22(iii) uses lengths and the cosine rule instead of slopes, Q24 (shaded fraction 1/5) is proved by similar triangles (line spacing 2/√5, area 4/5 of 4), and Q21 replaces a step that only worked for convex polygons with a proper ear-triangulation induction. All rewrites verified numerically.',
    href: '/class-9/maths/ganita-manjari/0904ch12/quadrilaterals/ex12.end',
    hrefLabel: 'See Chapter 12',
    partTwo: true,
  },
  {
    id: 'maths-p2-ch13-reflect-solutions',
    date: '2026-12-20',
    type: 'content',
    title: 'Maths II Ch13 Reflect: real answers',
    summary: 'All 17 Think & Reflect questions now have worked answers instead of “see the textbook discussion”.',
    body: 'Maths Part II, Chapter 13 (Two Variables, One Line), Think & Reflect Q1–Q17 were placeholders pointing at book pages. Each now has a step-by-step answer with a boxed final line, written from the book’s own discussion (pp. 88–115) and checked independently: the paratha–dahi prices (₹110/3 and ₹80/3), the shape-puzzle values (triangle 6, rectangle 8, circle 4, hexagon 7, missing column 21), the zero-denominator ratio case split, the converses of the three solution rules, the four solving methods, and the parallel-lines proof.',
    href: '/class-9/maths/ganita-manjari/0904ch13/two-variables-one-line/ex13.reflect',
    hrefLabel: 'Open Think & Reflect',
    partTwo: true,
  },
  {
    id: 'maths-p2-small-corrections-dec20',
    date: '2026-12-20',
    type: 'fix',
    title: 'Maths II: 4 small corrections',
    summary: 'Ex 10.4 Q1 wording, Ex 11.1 Q2 column digits, Ex 13.2 Q4 equation headers, Ch14 end Q3 brick count.',
    body: 'Maths Part II corrections found in a full solution audit: Ch10 Ex 10.4 Q1 (the reptile band is described by its thickness, not as starting at the baseline), Ch11 Ex 11.1 Q2 (the column-by-column digits for 54321 + 789 now show the correct carries: units 0, tens 1, hundreds 1, thousands 5, ten-thousands 5), Ch13 Ex 13.2 Q4 (the garbled repeated equation after each “(i) 5x + 3y = 7:” header removed), Ch14 chapter-end Q3 (answer key now matches the worked estimate: about 4100 bricks).',
    href: '/class-9/maths/ganita-manjari',
    hrefLabel: 'Open Maths',
    partTwo: true,
  },
  {
    id: 'maths-p2-ch12-diagram-audit-fixes',
    date: '2026-12-20',
    type: 'fix',
    title: 'Maths II Ch12: 9 diagrams fixed',
    summary: 'Medians, kite, rhombus, pentagon diagonals and more redrawn to match their solutions exactly.',
    body: 'A geometry audit of every inline diagram in Maths Part II Ch12 found 7 wrong drawings and 2 misleading ones; all 9 are fixed: Ex 12.1 Q3 (reflex angle now drawn at the printed 206.57°), Ex 12.2 Q1 (rhombus diagonals now in the correct 6:8 proportion), Ex 12.3 Q2 (N exactly on the midpoint of AC), and chapter-end Q3 (arc at the labelled ∠AED), Q6 (the three medians now truly concurrent at the centroid), Q16 (a real kite with PR ⊥ QS, trapezium diagonals drawn), Q20 (the side no longer drawn as a diagonal), Q21 (region labels △1, △2, △3 in the correct triangles), Q22 (P and Q now on AB and AC with PQ = BC/2).',
    href: '/class-9/maths/ganita-manjari/0904ch12/quadrilaterals/ex12.end',
    hrefLabel: 'See Chapter 12',
    partTwo: true,
  },
  {
    id: 'copy-buttons-and-pdf-redesign',
    date: '2026-12-20',
    type: 'fix',
    title: 'Copy buttons fixed & prettier PDFs',
    summary: 'Copy now works everywhere (with a fallback), AI answers get Share + Regenerate, and solution PDFs have a new designed look.',
    body: 'Copy buttons across the site now use one robust clipboard helper with a fallback, so they work even when the browser blocks the modern API. AI Follow-up answers get Copy, Share and Regenerate buttons. Solution PDF downloads keep downloading directly but now come with a branded header, question chips, answer-key callouts and page numbers.',
  },
  {
    id: 'maths-p2-ch13-ex13-3-solutions',
    date: '2026-12-19',
    type: 'content',
    title: 'Maths II Ch13 Ex13.3: Exam Solutions',
    summary: 'Exercise 13.3 Q1–Q4 (slope of a line, steepness, ramps) in Maths Part II Ch13 rewritten as answer-sheet solutions.',
    body: 'Maths Part II, Chapter 13 (Two Variables, One Line), Exercise 13.3 Q1–Q4 now follow the CBSE answer-sheet format: the slope formula is stated, every substitution and simplification is one reasoned step, and each answer is boxed. Ski-hill steepness is compared as fractions (6/11 < 4/5 < 6/7), and the vertical-line case explains why the slope is undefined.',
    href: '/class-9/maths/ganita-manjari/0904ch13/two-variables-one-line/ex13.3',
    hrefLabel: 'Open Exercise 13.3',
    partTwo: true,
  },
  {
    id: 'maths-p2-ch13-ex13-2-solutions',
    date: '2026-12-19',
    type: 'content',
    title: 'Maths II Ch13 Ex13.2: Exam Solutions',
    summary: 'Exercise 13.2 Q1–Q7 (solutions of linear equations, quadrants) in Maths Part II Ch13 rewritten as answer-sheet solutions.',
    body: 'Maths Part II, Chapter 13 (Two Variables, One Line), Exercise 13.2 Q1–Q7 now follow the CBSE answer-sheet format with reasoned steps and boxed answers. Q4 includes a labelled coordinate-plane graph of all four lines with the eight verified points A–H in their quadrants, and Q6’s True/False statements each carry a proving justification.',
    href: '/class-9/maths/ganita-manjari/0904ch13/two-variables-one-line/ex13.2',
    hrefLabel: 'Open Exercise 13.2',
    partTwo: true,
  },
  {
    id: 'maths-p2-ch13-ex13-1-solutions',
    date: '2026-12-19',
    type: 'content',
    title: 'Maths II Ch13 Ex13.1: Exam Solutions',
    summary: 'Exercise 13.1 Q1–Q3 (linear equations in two variables) in Maths Part II Ch13 rewritten as answer-sheet solutions.',
    body: 'Maths Part II, Chapter 13 (Two Variables, One Line), Exercise 13.1 Q1–Q3 now follow the CBSE answer-sheet format with reasoned steps and boxed answers. Q2’s table is shown as a proper table with every equation in standard form a ≥ 0 and its coefficients a, b, c.',
    href: '/class-9/maths/ganita-manjari/0904ch13/two-variables-one-line/ex13.1',
    hrefLabel: 'Open Exercise 13.1',
    partTwo: true,
  },
  {
    id: 'maths-p2-ch12-ex12-end-solutions',
    date: '2026-12-19',
    type: 'content',
    title: 'Maths II Ch12 End: Exam Solutions',
    summary: 'Chapter-end Exercise Q1–Q24 in Maths Part II Ch12 (Quadrilaterals) rewritten as full-mark answer-sheet solutions.',
    body: 'Maths Part II, Chapter 12 (Quadrilaterals), chapter-end Exercise Q1–Q24 now follow the CBSE answer-sheet format — Given/To prove, one reasoned step per line, boxed answers — with 12 new labelled diagrams where the solution needs one (book figures printed with questions are unchanged). All numerical claims were coordinate-checked, including Q6 (assembled-triangle medians are AB/3, BC/3, AC/3) and Q24 (shaded fraction 1/5). Chapter 12 is now complete in this format.',
    href: '/class-9/maths/ganita-manjari/0904ch12/quadrilaterals/ex12.end',
    hrefLabel: 'Open Chapter-end Exercise',
    partTwo: true,
  },
  {
    id: 'maths-p2-ch12-ex12-reflect-solutions',
    date: '2026-12-19',
    type: 'content',
    title: 'Maths II Ch12 Reflect: Exam Solutions',
    summary: 'Think & Reflect Q1–Q19 in Maths Part II Ch12 (Quadrilaterals, tilings) rewritten as full-mark answer-sheet solutions.',
    body: 'Maths Part II, Chapter 12 (Quadrilaterals), Think & Reflect box Q1–Q19 now follow the CBSE answer-sheet format — reasoned steps, boxed answers, no teaching text. Midpoint-theorem and centroid constructions (Q6–Q7) are coordinate-verified, the SOME tiling arguments (Q11–Q18) are step-by-step, and Q19 explains the 2023 aperiodic ‘hat’ monotile. New diagram added for the Q7 centroid construction; book figures printed with the questions are unchanged.',
    href: '/class-9/maths/ganita-manjari/0904ch12/quadrilaterals/ex12.reflect',
    hrefLabel: 'Open Think & Reflect',
    partTwo: true,
  },
  {
    id: 'maths-p2-ch12-ex12-4-solutions',
    date: '2026-12-19',
    type: 'content',
    title: 'Maths II Ch12 Ex12.4: Exam Solutions',
    summary: 'Exercise 12.4 Q1–Q2 (pentagon tiling, DART tiling) in Maths Part II Ch12 rewritten as full-mark answer-sheet solutions.',
    body: 'Maths Part II, Chapter 12 (Quadrilaterals), Exercise 12.4 Q1–Q2 now follow the CBSE answer-sheet format. Q1 proves a regular pentagon cannot tile the plane (108°b + 180°a = 360° has no solution with b ≥ 1). Q2 tiles the plane with the non-convex DART by both book methods, with a labelled DART + Varignon diagram and a tiling patch; Method 1 (half-turns about side midpoints) is preferred.',
    href: '/class-9/maths/ganita-manjari/0904ch12/quadrilaterals/ex12.4',
    hrefLabel: 'Open Exercise 12.4',
    partTwo: true,
  },
  {
    id: 'maths-p2-ch12-ex12-3-solutions',
    date: '2026-12-19',
    type: 'content',
    title: 'Maths II Ch12 Ex12.3: Exam Solutions',
    summary: 'Exercise 12.3 Q1–Q5 (Midpoint Theorem) in Maths Part II Ch12 rewritten as full-mark answer-sheet solutions.',
    body: 'Maths Part II, Chapter 12 (Quadrilaterals), Exercise 12.3 Q1–Q5 now follow the CBSE answer-sheet format — Given/To prove, one reasoned step per line, boxed answers — with labelled diagrams for Q2, Q3, Q4 and Q5. Q5 is answered honestly: the Varignon parallelogram alone does not determine the original quadrilateral up to congruence (two convex quadrilaterals share the same PQRS), and PQRS is a square exactly when AC = BD and AC ⊥ BD.',
    href: '/class-9/maths/ganita-manjari/0904ch12/quadrilaterals/ex12.3',
    hrefLabel: 'Open Exercise 12.3',
    partTwo: true,
  },
  {
    id: 'maths-p2-ch12-ex12-2-solutions',
    date: '2026-12-19',
    type: 'content',
    title: 'Maths II Ch12 Ex12.2: Exam Solutions',
    summary: 'Exercise 12.2 Q1–Q4 (Parallelograms) in Maths Part II Ch12 rewritten as full-mark, answer-sheet solutions.',
    body: 'Maths Part II, Chapter 12 (Quadrilaterals), Exercise 12.2 Q1–Q4 are now written exactly as on a CBSE answer sheet: Given/To prove lines, one reasoned step per line, and boxed answers. Q1(ii) and Q3(iii) get labelled counterexample diagrams (rhombus, isosceles trapezium), and Q4 shows why AB ≠ BC is needed. The Exercise 12.1 Q4 seven-region diagram now carries the verified classification: 1 convex, 4 non-convex, 2 self-intersecting.',
    href: '/class-9/maths/ganita-manjari/0904ch12/quadrilaterals/ex12.2',
    hrefLabel: 'Open Exercise 12.2',
    partTwo: true,
  },
  {
    id: 'sst2-ch01-prompts-and-figures-fixed',
    date: '2026-12-06',
    type: 'content',
    title: 'SST II Ch 1: In-text Qs & Figures',
    summary: 'In-text questions on textbook pp. 3–18 now match the book; diagrams re-extracted, Fig. 1.4 added.',
    body: 'Social Science Part II, Chapter 1 (Oceans and Life): the in-text questions on textbook pp. 3–18 now use the printed wording and sub-questions. The p. 4 question shows both Fig. 1.3 and Fig. 1.4. Ocean-floor, fishing and maritime-zone diagrams and both ocean-current maps were re-extracted from the textbook PDF for clarity. Big Question 2 also matches the book now.',
    href: '/class-9/sst/sst-part-2/0908ch01/oceans-and-life',
    hrefLabel: 'Open Chapter',
    partTwo: true,
  },
  {
    id: 'ai-chat-history-saved',
    date: '2026-11-24',
    type: 'feature',
    title: 'Your AI chats are saved now',
    summary: 'AI chats and question follow-ups stay for 30 days and open on any of your devices.',
    body: 'Tap the history button in the AI window to see your past chats and follow-ups. Rename them, download as PDF, or delete them any time. Saved chats are for signed-in users and sync across your phone, tablet and computer. Free accounts keep them for up to 30 days from the last message.',
    href: '/settings/ai',
    hrefLabel: 'AI Settings',
  },
  {
    id: 'missing-book-figures-added',
    date: '2026-11-20',
    type: 'content',
    title: 'Missing Pictures Now Added',
    summary: 'Errors corrected and missing questions and diagrams added — everything now matches the book.',
    body: 'Social Science Part II and Skill Education questions now show the maps, graphs, tables and diagrams printed beside them in the book. 61 book figures were added.',
    href: '/class-9/sst/sst-part-2',
    hrefLabel: 'Open Solutions',
  },
  {
    id: 'all-subjects-solutions-better',
    date: '2026-11-19',
    type: 'content',
    title: 'Solutions Updated Across All Subjects',
    summary: 'Errors corrected and missing questions added — everything now matches the book.',
    body: 'Every subject was checked page by page against the NCERT books. Wrong wordings, missing questions and diagrams were fixed across Maths, Science, Social Science, Hindi, Sanskrit, IT, Arts and Skill Education.',
    href: '/answers',
    hrefLabel: 'See all Solutions',
  },
  {
    id: 'arts-solutions-better',
    date: '2026-11-19',
    type: 'content',
    title: 'Arts Solutions Improved',
    summary: 'Errors corrected and missing questions added — everything now matches the book',
    body: 'Music, dance, theatre and visual arts questions were checked again against the book. Four missing music questions were added and wrong wordings were fixed.',
    href: '/class-9/arts/madhurima',
    hrefLabel: 'Open Arts',
  },
  {
    id: 'more-subjects-solutions-better',
    date: '2026-11-19',
    type: 'content',
    title: 'More Subject Solutions Improved',
    summary: 'Errors corrected and missing questions added — everything now matches the book.',
    body: 'Social Science Part II, Sanskrit (Sharda and Iravati) and IT solutions were checked again against the book. Wrong wordings and dropped questions were fixed.',
    href: '/class-9/sst/sst-part-2',
    hrefLabel: 'Open Solutions',
  },
  {
    id: 'sst-it-solutions-better',
    date: '2026-11-18',
    type: 'content',
    title: 'Social Science & IT Solutions Improved',
    summary: 'Errors corrected and missing questions and diagrams added — everything now matches the book.',
    body: 'Questions in Social Science Part I and IT Part B were checked again against the book. Wrong wordings, missing options and dropped figures were fixed.',
    href: '/class-9/sst/understanding-society-india-and-beyond',
    hrefLabel: 'Open Social Science',
  },
  {
    id: 'science-exact-wording-figures',
    date: '2026-11-18',
    type: 'content',
    title: 'Science Solutions Are Even Better Now',
    summary: 'Errors corrected and missing questions and diagrams added — everything now matches the book.',
    body: 'Answer keys checked again, wrong options fixed, and all the pictures, graphs and tables from the book are now shown with the questions.',
    href: '/class-9/science/exploration',
    hrefLabel: 'Open Science',
  },
  {
    id: 'maths-part1-think-reflect-added',
    date: '2026-11-18',
    type: 'content',
    title: 'Maths Part I Solutions Improved',
    summary: 'Errors corrected and missing questions and diagrams added — everything now matches the book.',
    body: 'All the Think and Reflect questions from the book are now included in their chapters, with the right wording and diagrams.',
    href: '/class-9/maths/ganita-manjari/0904ch01/orienting-yourself-the-use-of-coordinates',
    hrefLabel: 'See Chapter 1',
  },
  {
    id: 'maths-part2-think-reflect-complete',
    date: '2026-11-18',
    type: 'content',
    title: 'Maths Chapters 12 & 13 Are Better Now',
    summary: 'Errors corrected and missing questions and diagrams added — everything now matches the book.',
    body: 'All the missing reflection questions and their diagrams are now on the site. Wrong and repeated questions were removed.',
    href: '/class-9/maths/ganita-manjari/0904ch13/two-variables-one-line/ex13.reflect',
    hrefLabel: 'See Chapter 13',
  },
  {
    id: 'maths-part2-ch12-ch14-book-exact',
    date: '2026-11-17',
    type: 'content',
    title: 'Maths Chapters 12–14 Improved',
    summary: 'Errors corrected and missing questions and diagrams added — everything now matches the book.',
    body: 'All the questions and diagrams from the book are now in place. Reflection questions, missing pictures and starred questions were fixed.',
    href: '/class-9/maths/ganita-manjari/0904ch12/quadrilaterals/ex12.end',
    hrefLabel: 'See Chapter 12',
  },
  {
    id: 'maths-ch10-ex10-4-charts-visible',
    date: '2026-11-15',
    type: 'fix',
    title: 'Charts visible again in Exercise Set 10.4, Ch10',
    summary: 'Q1 IUCN stacked column chart and Q2 both stacked-bar charts were showing as blank space — they render now.',
    href: '/class-9/maths/ganita-manjari/0904ch10/how-quantities-combine-understanding-data/ex10.4#q-ex10.4-q1',
    hrefLabel: 'View Q1',
  },
  {
    id: 'settings-saved-list',
    date: '2026-11-13',
    type: 'feature',
    title: 'Your Saved solutions are back',
    summary: 'Everything you kept with the Save button now has a list in Settings — tap one to jump straight to it.',
    href: '/settings/saved',
    hrefLabel: 'Open Saved',
  },
  {
    id: 'maths-ch10-exercise-10-4',
    date: '2026-11-11',
    type: 'content',
    title: 'Exercise Set 10.4 fixed in Ch10',
    summary: 'Q1 IUCN chart and Q2 table + both stacked-bar charts now on the page.',
    href: '/class-9/maths/ganita-manjari/0904ch10/how-quantities-combine-understanding-data/ex10.4#q-ex10.4-q1',
    hrefLabel: 'View questions',
  },
  {
    id: 'maths-ch10-exercise-10-3',
    date: '2026-11-11',
    type: 'content',
    title: 'Exercise Set 10.3 fixed in Ch10',
    summary: 'Q1–Q8 now match the book, with the Q3 options and Q6–Q8 tables (pp. 15–18).',
    href: '/class-9/maths/ganita-manjari/0904ch10/how-quantities-combine-understanding-data/ex10.3#q-ex10.3-q6',
    hrefLabel: 'View questions',
  },
  {
    id: 'page-loader-holds-until-loaded',
    date: '2026-11-11',
    type: 'fix',
    title: 'Page loader now waits for the page',
    summary: 'The solar loader stays until the next page has actually painted.',
    body: 'It now appears only if a page takes more than a moment, then stays on screen while the next page loads in the background and leaves the instant that page is ready. A “Loading” label with three bouncing dots sits under the planets.',
  },
  {
    id: 'exercise-pages',
    date: '2026-11-08',
    type: 'feature',
    title: 'Every exercise has its own page',
    summary: 'Open any exercise or section as a dedicated page now.',
    href: '/class-9/maths/ganita-manjari/0904ch10/how-quantities-combine-understanding-data/ex10.1',
    hrefLabel: 'View an example',
  },
  {
    id: 'maths-ch10-exercise-10-2',
    date: '2026-11-08',
    type: 'content',
    title: 'Exercise Set 10.2 Q1 fixed in Ch10',
    summary: 'Savitri Kashmiri question now has the book sub-parts (i)–(iv).',
    href: '/class-9/maths/ganita-manjari/0904ch10/how-quantities-combine-understanding-data#q-ex10.2-q1',
    hrefLabel: 'View question',
  },
  {
    id: 'maths-ch10-exercise-10-1',
    date: '2026-11-08',
    type: 'content',
    title: 'Exercise Set 10.1 fixed in Ch10',
    summary: 'Q1–Q5 now match the book wordings, with full answers.',
    href: '/class-9/maths/ganita-manjari/0904ch10/how-quantities-combine-understanding-data#q-ex10.1-q1',
    hrefLabel: 'View questions',
  },
  {
    id: 'maths-ch10-reflect-zakir',
    date: '2026-11-08',
    type: 'content',
    title: 'Think & Reflect, Page 30 fixed in Ch10',
    summary: "Zakir's week Q1–Q3 now match the book, with full answers.",
    href: '/class-9/maths/ganita-manjari/0904ch10/how-quantities-combine-understanding-data#q-ex10.reflect-q6',
    hrefLabel: 'View questions',
  },
  {
    id: 'maths-ch10-reflect-strip-say',
    date: '2026-11-08',
    type: 'content',
    title: 'Think & Reflect, Page 28 fixed in Ch10',
    summary: "What Can A Strip Say? Q1 now matches the book, with the answer.",
    href: '/class-9/maths/ganita-manjari/0904ch10/how-quantities-combine-understanding-data#q-ex10.reflect-q5',
    hrefLabel: 'View question',
  },
  {
    id: 'maths-ch10-reflect-time-use',
    date: '2026-11-08',
    type: 'content',
    title: 'Think & Reflect, Page 27 fixed in Ch10',
    summary: 'Time Use Survey Q1–Q4 now match the book, with full answers.',
    href: '/class-9/maths/ganita-manjari/0904ch10/how-quantities-combine-understanding-data#q-ex10.reflect-q4',
    hrefLabel: 'View questions',
  },
  {
    id: 'maths-ch10-reflect-stacked-bars',
    date: '2026-11-08',
    type: 'content',
    title: 'Think & Reflect, Page 26 fixed in Ch10',
    summary: 'Stacked bars Q1–Q4 now match the book, with full answers.',
    href: '/class-9/maths/ganita-manjari/0904ch10/how-quantities-combine-understanding-data#q-ex10.reflect-q3',
    hrefLabel: 'View questions',
  },
  {
    id: 'maths-ch10-reflect-answer',
    date: '2026-11-08',
    type: 'content',
    title: 'Think & Reflect, Page 8 answer in Ch10',
    summary: 'Why Method 1 fails (Q1) — now added with the full answer.',
    href: '/class-9/maths/ganita-manjari/0904ch10/how-quantities-combine-understanding-data#q-ex10.reflect-q1',
    hrefLabel: 'View answer',
  },
  {
    id: 'simplify-button',
    date: '2026-11-07',
    type: 'feature',
    title: 'Simplify button on every solution',
    summary: 'Tap Simplify to get any solution explained in the simplest words.',
    href: '/class-9/maths/ganita-manjari/0904ch05/im-up-and-down-and-round-and-round#q-ex5.eoc-q2',
    hrefLabel: 'Try it',
  },
  {
    id: 'maths-ch5-diagrams',
    date: '2026-11-06',
    type: 'content',
    title: 'Diagrams in Maths Chapter 5',
    summary: 'Circle diagrams added to Chapter 5 solutions.',
    href: '/class-9/maths/ganita-manjari/0904ch05/im-up-and-down-and-round-and-round#q-ex5.eoc-q2',
    hrefLabel: 'View diagrams',
  },
  {
    id: 'whats-new',
    date: '2026-11-06',
    type: 'feature',
    title: "What's New is here",
    summary: 'A quick popup now tells you what changed on SolveNCERT.',
    href: '/settings/updates',
    hrefLabel: 'See all updates',
  },
  {
    id: 'sst-part-2',
    date: '2026-10-31',
    type: 'release',
    title: 'SST Part II is live',
    summary: 'Social Science Part II solutions are now available.',
    href: '/class-9/sst/sst-part-2',
    hrefLabel: 'View Part II',
    partTwo: true,
  },
  {
    id: 'sst-part-chooser',
    date: '2026-10-31',
    type: 'feature',
    title: 'Pick your SST part',
    summary: 'Social Science now opens with a Part I / Part II chooser.',
    href: '/class-9/sst',
    hrefLabel: 'Choose a part',
  },
  {
    id: 'chapter-tab-restore',
    date: '2026-10-31',
    type: 'fix',
    title: 'Chapter tabs fixed',
    summary: 'Switching chapters right after opening a solution now works.',
  },
  {
    id: 'maths-part-2',
    date: '2026-10-30',
    type: 'release',
    title: 'Maths Part II is live',
    summary: 'Ganita Manjari Part II solutions are now available.',
    href: '/class-9/maths/ganita-manjari#part-2',
    hrefLabel: 'View Part II',
  },
  {
    id: 'maths-ch9-corrections',
    date: '2026-10-30',
    type: 'fix',
    title: 'Chapter 9 answers updated',
    summary: 'Think-and-Reflect answers now match the NCERT book.',
    href: '/class-9/maths/ganita-manjari/0904ch09/propositions-and-their-converses',
    hrefLabel: 'View Chapter 9',
  },
  {
    id: 'maths-ch9-fig-9-2',
    date: '2026-10-19',
    type: 'content',
    title: 'New diagram in Maths Ch 9',
    summary: 'Fig. 9.2 added for Q17, redrawn to match the textbook.',
    href: '/class-9/maths/ganita-manjari/0904ch09/propositions-and-their-converses#q-ex9.1-q17',
    hrefLabel: 'View Q17',
  },
  {
    id: 'settings-pages',
    date: '2026-10-18',
    type: 'feature',
    title: 'Settings, split into pages',
    summary: 'Profile, account, notifications and appearance now have their own pages.',
    href: '/settings/profile',
    hrefLabel: 'Open Settings',
  },
  {
    id: 'theme-controls',
    date: '2026-10-18',
    type: 'feature',
    title: 'Theme controls everywhere',
    summary: 'Switch theme and mood from the header on every page.',
  },
];

/** The most recent update, or null when the log is empty. */
export function latestUpdate(): UpdateEntry | null {
  return UPDATES[0] ?? null;
}

/**
 * Updates dated on/after a signup timestamp. `createdAt` may be a full ISO
 * timestamp (Supabase) or a plain `YYYY-MM-DD`; null/undefined means "no
 * cutoff" (a guest, or a profile that has not loaded yet).
 */
export function getUpdatesForSignup(createdAt: string | null | undefined): UpdateEntry[] {
  if (!createdAt) return UPDATES;
  const signupDay = createdAt.slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(signupDay)) return UPDATES;
  return UPDATES.filter((u) => u.date >= signupDay);
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** Deterministic `6 Nov 2026` formatting (safe for SSR and hydration). */
export function formatUpdateDate(iso: string): string {
  const [year, month, day] = iso.slice(0, 10).split('-').map(Number);
  if (!year || !month || !day || month < 1 || month > 12) return iso;
  return `${day} ${MONTHS[month - 1]} ${year}`;
}
