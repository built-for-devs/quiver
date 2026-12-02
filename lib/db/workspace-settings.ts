/**
 * Workspace settings (lib/db/workspace-settings.ts)
 *
 * What it does: A small key/value store for workspace-wide settings that
 *   MCP tools change at runtime (the integrations config, the MCP door
 *   limits). One deployment is one workspace, so a key is global. Each key
 *   has exactly one writer module; that module owns its shape and
 *   validation.
 *
 * What it reads from: the workspace_settings table.
 *
 * What it produces: `readSetting(key, client?)` (undefined when unset) and
 *   `writeSetting(key, value, client?)`; writing `undefined` deletes the key.
 *
 * Edge cases:
 *   - Pass the transaction client from `withWorkspaceLock` for a locked
 *     read-modify-write, so two writers of one key never lose each other.
 */

import type { Prisma } from '@prisma/client';
import { prisma } from '@/lib/db';
import type { DbClient } from '@/lib/db/workspace-lock';

export async function readSetting(key: string, client: DbClient = prisma): Promise<unknown> {
  const row = await client.workspaceSetting.findUnique({ where: { key } });
  return row?.value ?? undefined;
}

export async function writeSetting(key: string, value: unknown, client: DbClient = prisma): Promise<void> {
  if (value === undefined) {
    await client.workspaceSetting.deleteMany({ where: { key } });
    return;
  }
  const json = value as Prisma.InputJsonValue;
  await client.workspaceSetting.upsert({ where: { key }, create: { key, value: json }, update: { value: json } });
}
