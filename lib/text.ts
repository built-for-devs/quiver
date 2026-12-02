/**
 * Text helpers (lib/text.ts)
 *
 * What it does: `truncateText(text, max, ellipsis)` cuts text to at most
 *   `max` UTF-16 units (what JavaScript's `.length` and the field caps
 *   count), ellipsis included, without splitting a surrogate pair: an emoji
 *   or other astral character is kept whole or dropped whole.
 *
 * What it reads from: nothing. Pure.
 */

export function truncateText(text: string, max: number, ellipsis = '…'): string {
  if (text.length <= max) return text;
  let end = Math.max(0, max - ellipsis.length);
  // Never end on the high half of a pair.
  const last = text.charCodeAt(end - 1);
  if (end > 0 && last >= 0xd800 && last <= 0xdbff) end -= 1;
  return text.slice(0, end) + ellipsis;
}
