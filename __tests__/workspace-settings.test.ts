/**
 * Tests for the workspace settings store (lib/db/workspace-settings.ts) and
 * the integrations storage on top of it (lib/db/integrations.ts): a read of a
 * missing key, a write, a delete by writing undefined, and the locked
 * read-modify-write with its category cap.
 */

import { describe, it, expect, vi, beforeEach } from 'vitest';

const { rows, db } = vi.hoisted(() => {
  const rows = new Map<string, unknown>();
  const db = {
    workspaceSetting: {
      findUnique: vi.fn(async ({ where }: { where: { key: string } }) => (rows.has(where.key) ? { key: where.key, value: rows.get(where.key) } : null)),
      upsert: vi.fn(async ({ where, create }: { where: { key: string }; create: { value: unknown } }) => {
        rows.set(where.key, create.value);
        return { key: where.key, value: create.value };
      }),
      deleteMany: vi.fn(async ({ where }: { where: { key: string } }) => ({ count: rows.delete(where.key) ? 1 : 0 })),
    },
  };
  return { rows, db };
});
vi.mock('@/lib/db', () => ({ prisma: db }));
vi.mock('@/lib/db/workspace-lock', () => ({
  LOCK_NAMES: { settings: 'quiver:settings' },
  withWorkspaceLock: (_k: string, fn: (tx: unknown) => unknown) => fn(db),
}));

import { readSetting, writeSetting } from '@/lib/db/workspace-settings';
import { getIntegrations, IntegrationLimitError, removeIntegration, setIntegration } from '@/lib/db/integrations';
import { MAX_INTEGRATION_CATEGORIES } from '@/lib/integrations/config';

beforeEach(() => {
  rows.clear();
  vi.clearAllMocks();
});

describe('workspace settings', () => {
  it('reads undefined for a missing key, then what was written', async () => {
    expect(await readSetting('doorLimits')).toBeUndefined();
    await writeSetting('doorLimits', { writes_per_day: 10 });
    expect(await readSetting('doorLimits')).toEqual({ writes_per_day: 10 });
  });

  it('deletes the key when written undefined', async () => {
    await writeSetting('doorLimits', { a: 1 });
    await writeSetting('doorLimits', undefined);
    expect(db.workspaceSetting.deleteMany).toHaveBeenCalledWith({ where: { key: 'doorLimits' } });
    expect(await readSetting('doorLimits')).toBeUndefined();
  });
});

describe('integrations storage', () => {
  it('sets and removes one category without touching the others', async () => {
    await setIntegration('crm', { tool: 'attio', fields: {} });
    await setIntegration('email', { tool: 'resend', fields: { list: 'audience' } });
    expect(Object.keys(await getIntegrations()).sort()).toEqual(['crm', 'email']);
    await removeIntegration('crm');
    expect(await getIntegrations()).toEqual({ email: { tool: 'resend', fields: { list: 'audience' } } });
  });

  it('refuses a category past the cap, but still replaces an existing one', async () => {
    const full = Object.fromEntries(Array.from({ length: MAX_INTEGRATION_CATEGORIES }, (_, i) => [`c${i}`, { tool: 't', fields: {} }]));
    rows.set('integrations', full);
    await expect(setIntegration('one-more', { tool: 't', fields: {} })).rejects.toBeInstanceOf(IntegrationLimitError);
    await expect(setIntegration('c0', { tool: 'other', fields: {} })).resolves.toMatchObject({ c0: { tool: 'other' } });
  });
});
