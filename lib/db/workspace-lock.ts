/**
 * Named advisory lock (lib/db/workspace-lock.ts)
 *
 * What it does: Serializes a read-then-write critical section across every
 *   app and MCP instance that shares the database. `withWorkspaceLock(name,
 *   fn)` opens an interactive transaction, takes a Postgres
 *   transaction-scoped advisory lock keyed on `name`, then runs `fn(tx)`. A
 *   second caller for the same name waits until the first transaction
 *   commits or rolls back.
 *
 * What it reads from: nothing but the lock name.
 *
 * What it produces: `withWorkspaceLock`, `DbClient` (what data-layer
 *   functions accept so they can run on `prisma` or inside this
 *   transaction), `LOCK_NAMES`.
 *
 * Edge cases:
 *   - This is a documented raw SQL edge case: `SELECT
 *     pg_advisory_xact_lock(hashtext($name))`, parameterised through the
 *     tagged template, touching no table, released automatically when the
 *     transaction ends. Prisma has no advisory lock API.
 *   - `hashtext` folds the name to a 32-bit key; a collision between two
 *     names only means they briefly wait on each other.
 *   - Used where a count or a lookup must not race the write that follows:
 *     the pending decision cap, a run start, a settings read-modify-write.
 */

import type { Prisma } from '@prisma/client';
import { prisma } from '@/lib/db';

/** `prisma` or the interactive-transaction view of it. */
export type DbClient = Prisma.TransactionClient;

export const LOCK_NAMES = {
  decisions: 'quiver:decisions',
  runs: 'quiver:runs',
  settings: 'quiver:settings',
} as const;

const LOCK_TIMEOUT_MS = 30_000;

export async function withWorkspaceLock<T>(name: string, fn: (tx: DbClient) => Promise<T>): Promise<T> {
  if (!name) throw new Error('withWorkspaceLock requires a lock name');
  return prisma.$transaction(
    async (tx) => {
      await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtext(${name}))`;
      return fn(tx);
    },
    { timeout: LOCK_TIMEOUT_MS }
  );
}
