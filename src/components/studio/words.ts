export const wordsOf = (s: string) => (s.trim() ? s.trim().split(/\s+/).length : 0);

/** Plan limits come from the website worded for a place that sells plans. The app does not, so drop that part. */
export const neutral = (s: string) =>
  s
    .replace(/,? or go Unlimited/i, "")
    .replace(/\s*[^.]*\bUpgrade\b[^.]*\.?/i, "")
    .trim();
