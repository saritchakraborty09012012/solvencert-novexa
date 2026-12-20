/**
 * Copy text to the clipboard with graceful fallbacks.
 *
 * The Clipboard API can fail for many real reasons (permission denied, the
 * document not being focused, an insecure origin, an older browser, an
 * embedded webview). Callers used to `await navigator.clipboard.writeText`
 * directly, so any failure silently left the button stuck on "Copy".
 * This helper tries the modern API first and falls back to the legacy
 * textarea + execCommand path, returning whether the copy actually worked.
 */
export async function copyText(text: string): Promise<boolean> {
  const value = text ?? '';
  if (!value) return false;

  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(value);
      return true;
    }
  } catch {
    // fall through to the legacy path
  }

  try {
    const ta = document.createElement('textarea');
    ta.value = value;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    ta.style.left = '0';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, value.length);
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

/**
 * Turn solution/AI HTML or markdown into clean plain text for the clipboard:
 * tags and entities removed, block tags become line breaks, markdown emphasis
 * dropped. Math is kept as written (e.g. `$\\dfrac{7}{9}$` stays readable LaTeX).
 */
export function cleanForCopy(text: string): string {
  return text
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div|li|h[1-6]|tr)>/gi, '\n')
    .replace(/<li[^>]*>/gi, '• ')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/__(.+?)__/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}
