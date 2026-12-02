/**
 * Tests for the installed-skill name lookups in lib/db/installed-skills.ts:
 * case-insensitive for sessions (loadSkills) and MCP alike, with `_` and `%`
 * compared literally (no LIKE / ILIKE pattern matching).
 */

import { describe, it, expect, vi, beforeEach } from 'vitest';

const db = vi.hoisted(() => ({
  rows: [] as { id: string; name: string; isEnabled: boolean }[],
  findMany: vi.fn(),
  findUnique: vi.fn(),
  findFirst: vi.fn(),
}));

vi.mock('@/lib/db', () => ({
  prisma: {
    installedSkill: {
      findMany: (...a: unknown[]) => db.findMany(...a),
      findUnique: (...a: unknown[]) => db.findUnique(...a),
      findFirst: (...a: unknown[]) => db.findFirst(...a),
    },
  },
}));

import { findEnabledInstalledSkill, getInstalledSkillByName } from '@/lib/db/installed-skills';

beforeEach(() => {
  vi.clearAllMocks();
  db.rows = [
    { id: 'i1', name: 'Launch-Kit', isEnabled: true },
    { id: 'i2', name: 'off-skill', isEnabled: false },
    { id: 'i3', name: 'a_b', isEnabled: true },
  ];
  db.findMany.mockImplementation(async (args: { where: { isEnabled?: boolean }; select?: Record<string, boolean> }) =>
    db.rows
      .filter((r) => args.where.isEnabled === undefined || r.isEnabled === args.where.isEnabled)
      .map((r) => (args.select ? Object.fromEntries(Object.keys(args.select).map((k) => [k, r[k as keyof typeof r]])) : { ...r }))
  );
  db.findUnique.mockRejectedValue(new Error('one query only'));
  db.findFirst.mockRejectedValue(new Error('no pattern queries'));
});

describe.each([
  ['getInstalledSkillByName (sessions)', getInstalledSkillByName],
  ['findEnabledInstalledSkill (MCP)', findEnabledInstalledSkill],
])('%s', (_label, lookup) => {
  it('finds an enabled skill whatever the case', async () => {
    expect((await lookup('launch-kit'))?.id).toBe('i1');
    expect((await lookup('LAUNCH-KIT'))?.id).toBe('i1');
  });

  it('never returns a disabled skill', async () => {
    expect(await lookup('off-skill')).toBeNull();
  });

  it('reads the full row in one query, oldest first, and never a second', async () => {
    const found = await lookup('launch-kit');
    expect(found).toMatchObject({ id: 'i1', name: 'Launch-Kit', isEnabled: true });
    expect(db.findMany).toHaveBeenCalledTimes(1);
    expect(db.findMany).toHaveBeenCalledWith({ where: { isEnabled: true }, orderBy: { installedAt: 'asc' } });
    expect(db.findUnique).not.toHaveBeenCalled();
  });

  it('treats _ and % literally', async () => {
    expect((await lookup('A_B'))?.id).toBe('i3');
    expect(await lookup('axb')).toBeNull();
    expect(await lookup('launch_kit')).toBeNull();
    expect(await lookup('%')).toBeNull();
  });
});
