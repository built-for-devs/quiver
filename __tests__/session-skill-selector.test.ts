/**
 * Tests that `assembleSystemPrompt` correctly merges `extraInstalledSkillNames`
 * into the system prompt and the persisted `skillNames`.
 *
 * The Prisma client and skill loader are mocked.
 */

import { describe, it, expect, vi, beforeEach } from 'vitest';

vi.mock('@/lib/db', () => {
  const installedSkill = { findFirst: vi.fn() };
  return {
    prisma: {
      contextVersion: {
        findFirst: vi.fn().mockResolvedValue({
          id: 'ctx-1',
          positioningStatement: 'Quiver is a marketing command center.',
          icpDefinition: null,
          messagingPillars: null,
          competitiveLandscape: null,
          customerLanguage: null,
          proofPoints: null,
          activeHypotheses: null,
          brandVoice: null,
          wordsToUse: [],
          wordsToAvoid: [],
        }),
        findUnique: vi.fn(),
      },
      researchQuote: { findMany: vi.fn().mockResolvedValue([]) },
      contentPiece: { findMany: vi.fn().mockResolvedValue([]) },
      artifact: { findMany: vi.fn().mockResolvedValue([]) },
      installedSkill,
    },
  };
});

vi.mock('@/lib/db/installed-skills', () => ({
  getInstalledSkillByName: vi.fn(),
  getEnabledInstalledSkillRows: vi.fn(),
  matchInstalledSkill: (rows: { name: string }[], name: string) => rows.find((r) => r.name.toLowerCase() === name.toLowerCase()) ?? null,
}));

import { assembleSystemPrompt, SKILL_SESSION_NOTE } from '@/lib/ai/session';
import { getEnabledInstalledSkillRows } from '@/lib/db/installed-skills';

beforeEach(() => {
  vi.clearAllMocks();
  vi.mocked(getEnabledInstalledSkillRows).mockResolvedValue([]);
});

describe('assembleSystemPrompt skill frameworks', () => {
  it('tells the model, before the skills, that this session has no Quiver tools', async () => {
    const { systemPrompt } = await assembleSystemPrompt({ mode: 'feedback' });
    const note = systemPrompt.indexOf('This session has no tools');
    expect(note).toBeGreaterThan(-1);
    expect(note).toBeLessThan(systemPrompt.indexOf('## Skill: customer-research'));
    expect(systemPrompt).toMatch(/produce the deliverable in your reply/);
  });

  it('asks for the artifact-ready line only on a reply that is a complete deliverable', async () => {
    const { systemPrompt } = await assembleSystemPrompt({ mode: 'feedback' });
    expect(SKILL_SESSION_NOTE).toMatch(/only when the reply is the complete deliverable/);
    expect(SKILL_SESSION_NOTE).toMatch(/never on a reply that asks a question, gives a partial draft or reports a step/);
    expect(systemPrompt).toMatch(/Only when a reply is a complete piece of work[\s\S]*?ARTIFACT READY/);
    expect(systemPrompt).toMatch(/not on every reply/);
  });
});

describe('assembleSystemPrompt extra skills', () => {
  it('does not change skill content when extras is empty', async () => {
    const result = await assembleSystemPrompt({ mode: 'feedback' });
    expect(result.systemPrompt).toContain('## Skill: customer-research');
    expect(result.skillNames).toEqual(['customer-research']);
  });

  it('appends installed skill content when extras is provided', async () => {
    // A name no shipped skill has: a shipped name would load the shipped skill.
    vi.mocked(getEnabledInstalledSkillRows).mockResolvedValue([
      { id: 'inst-1', name: 'acme-devrel-kit', skillContent: '# DevRel content', isEnabled: true },
    ] as never);

    const result = await assembleSystemPrompt({
      mode: 'feedback',
      extraInstalledSkillNames: ['acme-devrel-kit'],
    });

    expect(result.systemPrompt).toContain('## Skill: customer-research');
    expect(result.systemPrompt).toContain('# DevRel content');
    expect(result.skillNames).toEqual(['customer-research', 'acme-devrel-kit']);
  });

  it('skips extras already loaded by mode default', async () => {
    const result = await assembleSystemPrompt({
      mode: 'feedback',
      extraInstalledSkillNames: ['customer-research'],
    });
    expect(result.skillNames).toEqual(['customer-research']);
    // Only one occurrence of the section header
    expect(result.systemPrompt.match(/## Skill: customer-research/g)).toHaveLength(1);
  });
});
