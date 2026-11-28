import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('Supabase middleware migration', () => {
  it('grants only SELECT on the two PostgREST tables to service_role', () => {
    const migration = readFileSync(
      new URL('../prisma/migrations/0009_grant_middleware_reads/migration.sql', import.meta.url),
      'utf8'
    );

    expect(migration.match(/\bGRANT\s+[^;]+;/g)).toEqual([
      'GRANT SELECT ON TABLE "public"."team_members", "public"."context_versions" TO "service_role";',
    ]);
  });
});
