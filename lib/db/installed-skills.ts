/**
 * Installed Skills Data Layer — lib/db/installed-skills.ts
 *
 * What it does: CRUD helpers for the installed_skills table. Installed
 *   skills are GitHub-sourced skill packs that admins can layer on top of
 *   built-in filesystem skills.
 *
 * What it reads from: The installed_skills table (via Prisma).
 *
 * What it produces: InstalledSkill records (full) for detail/CRUD paths,
 *   and InstalledSkillSummary projections for list views.
 *
 * Edge cases:
 *   - Name lookups (getInstalledSkillByName for sessions, findEnabledInstalledSkill
 *     for MCP) are case-insensitive, because rows installed before names were
 *     lowercased may carry capitals. They read the enabled names and compare
 *     them lowercased in JS, so `_` and `%` match literally (a Prisma
 *     `mode: 'insensitive'` equals may compile to ILIKE, where `_` is a
 *     wildcard). The oldest row wins if two names differ only by case.
 *   - getInstalledSkillByName filters to enabled records only because the
 *     name lookup runs at session-prompt-assembly time and disabled skills
 *     must never be injected into a system prompt.
 *   - List endpoints return summaries (no skillContent / references) so the
 *     /api/skills payload stays small for Settings and /sessions/new callers.
 */

import { prisma } from '@/lib/db';
import type { Prisma, InstalledSkill } from '@prisma/client';

export type InstalledSkillReference = { path: string; content: string };

/** Slim projection for list views — excludes the heavy skillContent + references. */
export type InstalledSkillSummary = Pick<
  InstalledSkill,
  | 'id'
  | 'name'
  | 'description'
  | 'githubRepo'
  | 'githubRef'
  | 'githubSha'
  | 'isEnabled'
  | 'installedAt'
  | 'lastFetchedAt'
  | 'fetchError'
>;

const SUMMARY_SELECT = {
  id: true,
  name: true,
  description: true,
  githubRepo: true,
  githubRef: true,
  githubSha: true,
  isEnabled: true,
  installedAt: true,
  lastFetchedAt: true,
  fetchError: true,
} satisfies Prisma.InstalledSkillSelect;

export async function getInstalledSkills(): Promise<InstalledSkillSummary[]> {
  return prisma.installedSkill.findMany({
    select: SUMMARY_SELECT,
    orderBy: { name: 'asc' },
  });
}

export async function getEnabledInstalledSkills(): Promise<InstalledSkillSummary[]> {
  return prisma.installedSkill.findMany({
    where: { isEnabled: true },
    select: SUMMARY_SELECT,
    orderBy: { name: 'asc' },
  });
}

export async function getInstalledSkillByRepo(
  githubRepo: string
): Promise<InstalledSkill | null> {
  return prisma.installedSkill.findUnique({ where: { githubRepo } });
}

/**
 * Enabled skills with their SKILL.md (no references): what list_skills and
 * the output-type check read the Artemis contract from. The output types live
 * in SKILL.md's frontmatter, so these callers need skillContent.
 */
export async function getEnabledInstalledSkillBodies(): Promise<Pick<InstalledSkill, 'name' | 'description' | 'skillContent'>[]> {
  return prisma.installedSkill.findMany({
    where: { isEnabled: true },
    select: { name: true, description: true, skillContent: true },
    orderBy: { name: 'asc' },
  });
}

/**
 * The enabled skills, whole (SKILL.md and references), oldest first. A
 * workspace installs a handful, so callers read them in one query and match
 * in JS. A caller that needs only names or SKILL.md reads
 * `getEnabledInstalledSkillNames` or `getEnabledInstalledSkillBodies`.
 */
export async function getEnabledInstalledSkillRows(): Promise<InstalledSkill[]> {
  return prisma.installedSkill.findMany({
    where: { isEnabled: true },
    orderBy: { installedAt: 'asc' },
  });
}

/** The enabled skills' names only, oldest first: for callers that list or match names. */
export async function getEnabledInstalledSkillNames(): Promise<Pick<InstalledSkill, 'name'>[]> {
  return prisma.installedSkill.findMany({
    where: { isEnabled: true },
    select: { name: true },
    orderBy: { installedAt: 'asc' },
  });
}

/** An enabled row by name, any case, matched in JS with every character literal. */
export function matchInstalledSkill<T extends { name: string }>(rows: readonly T[], name: string): T | null {
  const wanted = name.toLowerCase();
  return rows.find((row) => row.name.toLowerCase() === wanted) ?? null;
}

/**
 * An enabled skill by name, case-insensitively, with every character compared
 * literally. Used by the MCP skill tools and, through getInstalledSkillByName,
 * by session prompt assembly. One query: the enabled rows, matched here.
 */
export async function findEnabledInstalledSkill(name: string): Promise<InstalledSkill | null> {
  return matchInstalledSkill(await getEnabledInstalledSkillRows(), name);
}

/** Lookup by name, any case; restricted to enabled skills (used during prompt assembly). */
export async function getInstalledSkillByName(name: string): Promise<InstalledSkill | null> {
  return findEnabledInstalledSkill(name);
}

export interface CreateInstalledSkillInput {
  source: 'github';
  githubRepo: string;
  githubRef: string;
  /** The commit the ref resolved to when the files were fetched. */
  githubSha: string;
  name: string;
  description: string;
  skillContent: string;
  references: InstalledSkillReference[];
  installedBy: string;
}

export async function createInstalledSkill(
  data: CreateInstalledSkillInput
): Promise<InstalledSkill> {
  return prisma.installedSkill.create({
    data: data as unknown as Prisma.InstalledSkillCreateInput,
  });
}

export async function updateInstalledSkill(
  id: string,
  data: Prisma.InstalledSkillUpdateInput
): Promise<InstalledSkill> {
  return prisma.installedSkill.update({ where: { id }, data });
}

export async function deleteInstalledSkill(id: string): Promise<InstalledSkill> {
  return prisma.installedSkill.delete({ where: { id } });
}
