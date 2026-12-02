/**
 * GET /api/skills
 *
 * What it does: Returns the list of installed skills for the workspace.
 * What it reads: InstalledSkill rows via lib/db/installed-skills.
 * What it produces: JSON { skills: Array<InstalledSkill & { shadowed }> }
 * Edge cases:
 *   - ?enabled=true filters to only enabled skills.
 *   - A shipped skill or adapter wins over an installed skill with its name,
 *     here as in sessions (loadSkills) and over MCP (list_skills): every
 *     row carries `shadowed`, true when a shipped skill or adapter has its
 *     name (any case).
 *   - Requires viewer role; returns 401 for unauthenticated requests.
 */

import { NextResponse } from 'next/server';
import { requireRole } from '@/lib/auth';
import {
  getInstalledSkills,
  getEnabledInstalledSkills,
} from '@/lib/db/installed-skills';
import { getCatalog } from '@/lib/skills/catalog';
import { isShadowed } from '@/lib/skills/installed';

export async function GET(request: Request) {
  const auth = await requireRole('viewer');
  if (!auth) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const url = new URL(request.url);
  const enabledOnly = url.searchParams.get('enabled') === 'true';

  const skills = enabledOnly
    ? await getEnabledInstalledSkills()
    : await getInstalledSkills();

  const catalog = getCatalog();
  return NextResponse.json({ skills: skills.map((row) => ({ ...row, shadowed: isShadowed(row.name.toLowerCase(), catalog) })) });
}
