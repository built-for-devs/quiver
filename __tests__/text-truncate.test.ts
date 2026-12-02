/**
 * Tests for lib/text.ts truncateText: cuts to a UTF-16 length without ever
 * splitting a surrogate pair (an emoji or other astral character).
 */

import { describe, it, expect } from 'vitest';
import { truncateText } from '@/lib/text';

describe('truncateText', () => {
  it('returns short text unchanged', () => {
    expect(truncateText('Memo', 10)).toBe('Memo');
  });

  it('cuts long text to the limit, ellipsis included', () => {
    const out = truncateText('a'.repeat(20), 10);
    expect(out).toBe(`${'a'.repeat(9)}…`);
    expect(out.length).toBe(10);
  });

  it('never splits a surrogate pair', () => {
    // 8 ASCII then an emoji (two UTF-16 units) straddling the cut.
    const text = `${'a'.repeat(8)}😀${'b'.repeat(10)}`;
    const out = truncateText(text, 10);
    expect(out).toBe(`${'a'.repeat(8)}…`);
    expect(out.length).toBeLessThanOrEqual(10);
    expect(/[\uD800-\uDBFF](?![\uDC00-\uDFFF])/.test(out)).toBe(false);
    for (let max = 2; max < 25; max++) {
      const cut = truncateText(`😀😀😀😀😀😀😀😀😀😀😀😀`, max);
      expect(cut.length, String(max)).toBeLessThanOrEqual(max);
      expect(/[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/.test(cut), String(max)).toBe(false);
    }
  });

  it('takes another ellipsis, or none', () => {
    expect(truncateText('abcdefghij', 5, '')).toBe('abcde');
  });

  it('never returns more than max, even when the ellipsis is longer than max', () => {
    expect(truncateText('abcdefghij', 2, '...')).toBe('ab');
    expect(truncateText('abcdefghij', 0)).toBe('');
    expect(truncateText('😀😀😀', 3, '[more]')).toBe('😀');
    for (let max = 0; max < 8; max++) {
      for (const ellipsis of ['', '…', '...', ' [truncated]']) {
        expect(truncateText('abcdefghijklmnop', max, ellipsis).length, `${max} ${ellipsis}`).toBeLessThanOrEqual(max);
      }
    }
  });
});
