import { jsPDF } from 'jspdf';

/**
 * Styled solution PDF: brand header, question chips, answer-key callouts,
 * solution blocks and footers with page numbers. Direct download via
 * doc.save() - no print dialog.
 *
 * jsPDF's built-in fonts only cover WinAnsi (Latin-1), so mathematical
 * notation is transliterated to readable ASCII before it is written.
 */

export interface PdfQuestion {
  number: string;
  question: string;
  answerKey?: string;
  solution?: string;
  /** Optional rasterised figure (PNG data URL) drawn under the question. */
  figure?: string;
}

interface PdfMeta {
  filename: string;
  title: string;
  subtitle?: string;
  questions: PdfQuestion[];
}

const MARGIN = 46;
const PAGE_W = 595.28;
const PAGE_H = 841.89;
const CONTENT_W = PAGE_W - 2 * MARGIN;

const INK = [33, 37, 41] as const;
const MUTED = [108, 117, 125] as const;
const BRAND = [30, 64, 175] as const;
const BRAND_SOFT = [239, 246, 255] as const;
const GREEN = [22, 101, 52] as const;
const GREEN_SOFT = [240, 253, 244] as const;
const LINE = [222, 226, 230] as const;

/** Strip HTML/markdown and transliterate math into WinAnsi-safe text. */
export function plainTextForPdf(input: string): string {
  let s = (input || '')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div|li|h[1-6]|tr)>/gi, '\n')
    .replace(/<li[^>]*>/gi, '\n- ')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/!\[[^\]]*\]\([^)]+\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/__(.+?)__/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/\$/g, '');
  const map: [RegExp, string][] = [
    [/\\dfrac\{([^{}]+)\}\{([^{}]+)\}/g, '($1)/($2)'],
    [/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '($1)/($2)'],
    [/\\sqrt\{([^{}]+)\}/g, 'sqrt($1)'],
    [/\\times/g, 'x'],
    [/\\cdot/g, '.'],
    [/\\angle/g, 'angle '],
    [/\\triangle/g, 'triangle '],
    [/\\parallel/g, ' || '],
    [/\\perp/g, ' _|_ '],
    [/\\cong/g, ' ~= '],
    [/\\Rightarrow/g, ' => '],
    [/\\Leftrightarrow/g, ' <=> '],
    [/\\to/g, ' -> '],
    [/\\pi/g, 'pi'],
    [/\\°/g, ' deg'],
    [/\\left|\\right/g, ''],
  ];
  for (const [re, rep] of map) s = s.replace(re, rep);
  s = s
    .replace(/\\[()[\]]/g, '')
    .replace(/[{}]/g, '')
    .replace(/\\[a-zA-Z]+/g, '')
    .replace(/∠/g, 'angle ')
    .replace(/△/g, 'triangle ')
    .replace(/⇒/g, ' => ')
    .replace(/⇔/g, ' <=> ')
    .replace(/∴/g, ' therefore ')
    .replace(/∵/g, ' because ')
    .replace(/∥/g, ' || ')
    .replace(/⊥/g, ' _|_ ')
    .replace(/≅/g, ' ~= ')
    .replace(/≡/g, ' = ')
    .replace(/≠/g, ' != ')
    .replace(/≤/g, ' <= ')
    .replace(/≥/g, ' >= ')
    .replace(/√/g, 'sqrt')
    .replace(/₹/g, 'Rs. ')
    .replace(/−/g, '-')
    .replace(/×/g, 'x')
    .replace(/÷/g, '/')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3')
    .replace(/½/g, '1/2')
    .replace(/¼/g, '1/4')
    .replace(/¾/g, '3/4')
    .replace(/½/g, '1/2')
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[–—]/g, '-')
    .replace(/…/g, '...')
    .replace(/→/g, ' -> ')
    .replace(/↔/g, ' <-> ')
    .replace(/′/g, "'")
    .replace(/″/g, '"')
    .replace(/[^\x00-\xFF]/g, '');
  return s
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export function downloadSolutionsPdf(meta: PdfMeta): void {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  let y = 0;
  let page = 1;

  const footer = () => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...MUTED);
    doc.text('SolveNCERT  -  solvencert-novexa.vercel.app', MARGIN, PAGE_H - 26);
    doc.text(`Page ${page}`, PAGE_W - MARGIN, PAGE_H - 26, { align: 'right' });
  };

  const newPage = () => {
    footer();
    doc.addPage();
    page += 1;
    y = 58;
  };

  const ensure = (h: number) => {
    if (y + h > PAGE_H - 48) newPage();
  };

  // ── Header band ──────────────────────────────────────────────────────────
  doc.setFillColor(...BRAND);
  doc.rect(0, 0, PAGE_W, 92, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(191, 219, 254);
  doc.text('SolveNCERT  -  NCERT Solutions, human verified', MARGIN, 30);
  doc.setFontSize(19);
  doc.setTextColor(255, 255, 255);
  doc.text(plainTextForPdf(meta.title), MARGIN, 55);
  if (meta.subtitle) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(219, 234, 254);
    doc.text(plainTextForPdf(meta.subtitle), MARGIN, 74);
  }
  y = 120;

  const questionBlocks = meta.questions;
  questionBlocks.forEach((q, idx) => {
    const qText = plainTextForPdf(q.question);
    const key = q.answerKey ? plainTextForPdf(q.answerKey) : '';
    const sol = q.solution ? plainTextForPdf(q.solution) : '';

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    const qLines = doc.splitTextToSize(qText, CONTENT_W - 34) as string[];
    const chipH = 17;
    ensure(chipH + qLines.length * 13.5 + 18);

    // number chip
    const chipW = 20 + String(q.number).length * 7;
    doc.setFillColor(...BRAND);
    doc.roundedRect(MARGIN, y - 12, chipW, chipH, 4, 4, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(9.5);
    doc.text(`Q${q.number}`, MARGIN + 7, y);

    doc.setTextColor(...INK);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10.5);
    doc.text(qLines, MARGIN + chipW + 10, y);
    y += Math.max(chipH, qLines.length * 13.5) + 8;

    if (q.figure) {
      try {
        const props = doc.getImageProperties(q.figure);
        const w = Math.min(CONTENT_W - 60, 260);
        const h = (w * props.height) / props.width;
        ensure(h + 14);
        doc.addImage(q.figure, 'PNG', MARGIN + (CONTENT_W - w) / 2, y, w, h);
        y += h + 10;
      } catch { /* skip a figure that cannot be embedded */ }
    }

    if (key) {
      doc.setFontSize(9.5);
      const kLines = doc.splitTextToSize(key, CONTENT_W - 24) as string[];
      const boxH = kLines.length * 12.5 + 20;
      ensure(boxH + 8);
      doc.setFillColor(...GREEN_SOFT);
      doc.roundedRect(MARGIN, y - 10, CONTENT_W, boxH, 5, 5, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(...GREEN);
      doc.text('ANSWER KEY', MARGIN + 10, y + 2);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      doc.setTextColor(17, 60, 34);
      doc.text(kLines, MARGIN + 10, y + 15);
      y += boxH + 8;
    }

    if (sol) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(...BRAND);
      ensure(16);
      doc.text('SOLUTION', MARGIN, y);
      y += 13;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      doc.setTextColor(...INK);
      const paras = sol.split(/\n{2,}/);
      for (const para of paras) {
        const lines = doc.splitTextToSize(para.replace(/\n/g, ' '), CONTENT_W - 8) as string[];
        for (const line of lines) {
          ensure(13);
          doc.text(line, MARGIN + 8, y);
          y += 12.8;
        }
        y += 5;
      }
    }

    // divider
    ensure(18);
    y += 4;
    doc.setDrawColor(...LINE);
    doc.setLineWidth(0.7);
    doc.line(MARGIN, y, PAGE_W - MARGIN, y);
    y += 16;
  });

  footer();
  doc.save(meta.filename);
}
