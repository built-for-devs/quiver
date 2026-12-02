/**
 * Every table Quiver creates has row-level security enabled by a migration,
 * with no policies. On Supabase the Data API exposes the public schema to the
 * `anon` and `authenticated` roles with the project's public anon key; with
 * RLS on and no policy they see nothing. Prisma (the table owner), the
 * service role and a direct owner connection bypass RLS, so the app is
 * unaffected. A table added without it fails here.
 */

import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = process.cwd();

function tablesInSchema(): string[] {
  const schema = readFileSync(join(ROOT, 'prisma', 'schema.prisma'), 'utf8');
  return Array.from(schema.matchAll(/@@map\("([a-z_]+)"\)/g), (m) => m[1]).sort();
}

function migrationsSql(): string {
  const dir = join(ROOT, 'prisma', 'migrations');
  return readdirSync(dir, { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .map((e) => readFileSync(join(dir, e.name, 'migration.sql'), 'utf8'))
    .join('\n');
}

describe('row-level security', () => {
  const sql = migrationsSql();
  // Tables are named in RLS migrations as string literals: ARRAY['a', 'b'].
  const rlsSql = sql.split(/\n-- /).filter((s) => /ENABLE ROW LEVEL SECURITY/i.test(s)).join('\n');

  it('is enabled on every table the schema maps, and on the migrations table', () => {
    const missing = [...tablesInSchema(), '_prisma_migrations'].filter((t) => !rlsSql.includes(`'${t}'`));
    expect(missing, `enable RLS in a migration for: ${missing.join(', ')}`).toEqual([]);
  });

  it('adds no policy and never forces RLS on the owner', () => {
    const statements = sql.split('\n').filter((l) => !l.trim().startsWith('--')).join('\n');
    expect(statements).not.toMatch(/CREATE POLICY/i);
    expect(statements).not.toMatch(/FORCE ROW LEVEL SECURITY/i);
  });
});
