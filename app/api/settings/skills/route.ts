import { NextResponse } from 'next/server';
import { requireRole } from '@/lib/auth';
import { readFileSync } from 'fs';
import { join } from 'path';
import { listBuiltinSkills } from '@/lib/skills/builtin';

/**
 * GET /api/settings/skills: the vendored Artemis catalog's pin
 * (skills/PINNED_VERSION, written by scripts/vendor-artemis.mjs) and the
 * skills it offers. Viewer and up.
 */
export async function GET() {
  const auth = await requireRole('viewer');
  if (!auth) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  let pinnedVersion = 'unknown';
  try {
    pinnedVersion = readFileSync(join(process.cwd(), 'skills', 'PINNED_VERSION'), 'utf-8').trim();
  } catch {
    // File may not exist
  }

  const skillNames = listBuiltinSkills().map((s) => s.name);
  return NextResponse.json({
    pinnedVersion,
    skillCount: skillNames.length,
    skillNames,
  });
}
