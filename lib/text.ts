/**
 * Text helpers (lib/text.ts)
 *
 * What it does: `truncateText(text, max, ellipsis)` cuts text to at most
 *   `max` UTF-16 units (what JavaScript's `.length` and the field caps
 *   count), ellipsis included, without splitting a surrogate pair: an emoji
 *   or other astral character is kept whole or dropped whole. When the
 *   ellipsis would not leave room for any text, it is left off.
 *
 * What it reads from: nothing. Pure.
 */

export function truncateText(text: string, max: number, ellipsis = '…'): string {
  const limit = Math.max(0, max);
  if (text.length <= limit) return text;
  // An ellipsis that does not fit is left off; the result never exceeds max.
  const suffix = ellipsis.length < limit ? ellipsis : '';
  let end = limit - suffix.length;
  // Never end on the high half of a pair.
  const last = text.charCodeAt(end - 1);
  if (end > 0 && last >= 0xd800 && last <= 0xdbff) end -= 1;
  return text.slice(0, end) + suffix;
}
