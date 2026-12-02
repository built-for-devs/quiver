/** Tests for the Settings toast after an installed skill is refreshed (lib/skills/refresh-message.ts). */

import { describe, it, expect } from 'vitest';
import { skillRefreshMessage } from '@/lib/skills/refresh-message';

const A = 'a'.repeat(40);
const B = 'b'.repeat(40);

describe('skillRefreshMessage', () => {
  it('shows the previous and new sha when the commit changed', () => {
    expect(skillRefreshMessage({ previous_sha: A, sha: B })).toBe('Skill updated from aaaaaaa to bbbbbbb.');
  });

  it('says the commit was recorded when none was before', () => {
    expect(skillRefreshMessage({ previous_sha: null, sha: B })).toBe('Skill updated. Commit recorded: bbbbbbb.');
  });

  it('says it is unchanged when the sha is the same', () => {
    expect(skillRefreshMessage({ previous_sha: A, sha: A })).toBe('Skill is up to date at aaaaaaa.');
  });

  it('falls back when the response carries no sha', () => {
    expect(skillRefreshMessage({})).toBe('Skill updated.');
  });
});
