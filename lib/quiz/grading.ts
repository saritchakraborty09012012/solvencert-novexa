/**
 * Grade a student's quiz answer against the stored correct answer.
 *
 * Generated questions store correctAnswer either as an option letter ("C") or
 * as option text ("C. 0"), while the UI submits the full option label
 * ("C. 0"). This helper compares by letter and by option text so either form
 * is graded correctly.
 */
function norm(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, ' ');
}

function parseChoice(raw: string): { letter: string | null; rest: string } {
  const s = norm(raw);
  const single = s.match(/^\(?([a-d])\)?$/);
  if (single) return { letter: single[1], rest: '' };
  const prefixed = s.match(/^\(?([a-d])[\.\)\:\-]\s*(.*)$/);
  if (prefixed) return { letter: prefixed[1], rest: prefixed[2].trim() };
  return { letter: null, rest: s };
}

function stripOptionLabel(opt: string): string {
  return norm(opt).replace(/^\(?[a-d][\.\)\:\-]\s*/, '').trim();
}

export function isQuizAnswerCorrect(
  studentAnswer: string | null | undefined,
  correctAnswer: string | null | undefined,
  options?: unknown
): boolean {
  if (!studentAnswer || !correctAnswer) return false;
  const student = norm(studentAnswer);
  const correct = norm(correctAnswer);
  if (!student || !correct) return false;

  // Preserve order for match-the-following style answers.
  if (student === correct) return true;

  const opts = Array.isArray(options)
    ? options.map((o: any) => (typeof o === 'string' ? o : String(o?.text ?? o?.label ?? '')))
    : [];

  const s = parseChoice(student);
  const c = parseChoice(correct);

  // Both sides reference a choice letter (e.g. "C. 0" vs "C").
  if (s.letter && c.letter) {
    return s.letter === c.letter;
  }

  const optAt = (letter: string) => {
    const idx = letter.charCodeAt(0) - 97;
    if (idx < 0 || idx >= opts.length) return null;
    return {
      full: norm(opts[idx]),
      text: stripOptionLabel(opts[idx]),
    };
  };

  // Correct answer is a letter; student may have submitted the option text.
  if (c.letter) {
    const target = optAt(c.letter);
    if (s.rest) {
      const studentText = stripOptionLabel(student);
      if (target && (studentText === target.text || student === target.full)) return true;
      if (c.rest && studentText === c.rest) return true;
    }
    if (target && (student === target.full || stripOptionLabel(student) === target.text)) return true;
    // Correct answer had text after the letter (e.g. "C. 0") and student typed "0".
    if (c.rest && stripOptionLabel(student) === c.rest) return true;
    return false;
  }

  // Correct answer is option text; student may have selected the option label.
  if (s.letter) {
    const chosen = optAt(s.letter);
    if (chosen && (chosen.text === stripOptionLabel(correct) || chosen.full === correct)) return true;
  }

  return stripOptionLabel(student) === stripOptionLabel(correct);
}
