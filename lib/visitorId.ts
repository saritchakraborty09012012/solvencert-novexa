// Anonymous, device-local identifier used to tie a submitted query back to the
// browser it came from (e.g. to show a reply only on that device). It is NOT an
// account, NOT an IP, and is never sent anywhere except alongside a query row.
// Persisted in localStorage so it survives reloads; regenerated only if the
// browser storage is cleared.

const VISITOR_ID_KEY = 'sn_visitor_id';

function makeId(): string {
  try {
    if (typeof globalThis.crypto?.randomUUID === 'function') return globalThis.crypto.randomUUID();
  } catch {}
  // Fallback for older browsers without crypto.randomUUID.
  return `v-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}

/** Returns the browser's stable anonymous visitor ID, creating it on first use. */
export function getVisitorId(): string {
  try {
    let id = localStorage.getItem(VISITOR_ID_KEY);
    if (!id) {
      id = makeId();
      localStorage.setItem(VISITOR_ID_KEY, id);
    }
    return id;
  } catch {
    // localStorage unavailable (private mode / blocked) — still return a stable
    // value for this page load so the query write never fails because of it.
    return makeId();
  }
}
