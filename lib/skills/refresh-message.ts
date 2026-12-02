/**
 * Installed-skill refresh message (lib/skills/refresh-message.ts)
 *
 * What it does: The Settings toast after a refresh, from the PATCH
 *   /api/skills/[id] response: the previous and new commit, "commit
 *   recorded" when the skill had none before, or "up to date". Pure.
 */

const short = (sha: string) => sha.slice(0, 7);

export function skillRefreshMessage(result: { previous_sha?: string | null; sha?: string | null }): string {
  const { previous_sha: previous, sha } = result;
  if (!sha) return 'Skill updated.';
  if (!previous) return `Skill updated. Commit recorded: ${short(sha)}.`;
  if (previous === sha) return `Skill is up to date at ${short(sha)}.`;
  return `Skill updated from ${short(previous)} to ${short(sha)}.`;
}
