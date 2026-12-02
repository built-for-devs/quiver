/**
 * Known output types (lib/skills/output-types.ts)
 *
 * What it does: Refuses an explicit `output_type` on save_artifact,
 *   update_artifact and save_content that nothing in the workspace can check
 *   or score: no catalog skill declares it, no enabled installed skill
 *   declares it, and the workspace has no rubric for it. Such a value would
 *   otherwise be accepted and silently ignored, so a typo would turn the
 *   checks off.
 *
 * What it reads from: the vendored catalog, the workspace's enabled
 *   installed skills and its rubric artifacts.
 *
 * What it produces: `outputTypeOverride(raw)`, `unknownScoreOutputTypeError`
 *   (the same for update_artifact's `score.rubric_output_type`),
 *   `unknownOutputTypeError(outputType)`: null when the
 *   type is known, else the refusal as JSON `{ error: "unknown_output_type",
 *   output_type, closest, message }`.
 *
 * Edge cases:
 *   - `none` is not an override (`outputTypeOverride`): it is the catalog's
 *     own `artemis-output-type` for a skill with no deliverable, so it is
 *     never refused and never turns off the check of the run's skill.
 *   - A rubric artifact may name an output type nothing declares yet: the
 *     rubric defines it, so the callers skip this check for type `rubric`.
 *   - Only names and SKILL.md are read: the output types are in SKILL.md's
 *     frontmatter, and the references are never needed here.
 *   - An installed skill whose name a catalog skill or adapter has is not
 *     served, so its output types do not count.
 *   - Archived rubrics do not count (the score lines ignore them too).
 */

import { getArtifacts } from '@/lib/db/artifacts';
import { getEnabledInstalledSkillBodies } from '@/lib/db/installed-skills';
import { RUBRIC_ARTIFACT_TYPE, selectRubric } from '@/lib/artifacts/rubric';
import { getCatalog, type Catalog } from '@/lib/skills/catalog';
import { installedOutputTypes } from '@/lib/skills/installed';
import { closestNames } from '@/lib/skills/skill-payload';

/** The catalog's `artemis-output-type` for a skill with no deliverable. */
const NO_OUTPUT_TYPE = 'none';

/**
 * A call's `output_type` as an override of the skill's own: trimmed and
 * lowercased, and undefined for an empty value or `none`, which names no
 * deliverable and so overrides nothing (the run's or skill_used's output
 * type still applies, and with it the shape check).
 */
export function outputTypeOverride(raw: string | undefined | null): string | undefined {
  const value = raw?.trim().toLowerCase();
  return value && value !== NO_OUTPUT_TYPE ? value : undefined;
}

/** The installed skills' names and SKILL.md, read lazily and at most once by the caller. */
export type InstalledBodies = () => Promise<readonly { name: string; skillContent: string }[]>;

function catalogOutputTypes(catalog: Catalog): string[] {
  return Array.from(new Set(Array.from(catalog.skills.values()).flatMap((e) => e.outputTypes)));
}

/**
 * The value save_artifact stores as a score's `rubric_output_type` when the
 * deliverable has no output type (mcp/lib/skill-save.ts), so a score copied
 * back from an artifact must not be refused for it.
 */
const STORED_NO_OUTPUT_TYPE = 'unknown';

/** `unknownOutputTypeError` for a score's `rubric_output_type`: also lets through the value Quiver itself stores. */
export async function unknownScoreOutputTypeError(
  raw: string | undefined,
  installedBodies: InstalledBodies = getEnabledInstalledSkillBodies,
  catalog: Catalog = getCatalog()
): Promise<string | null> {
  if (raw?.trim().toLowerCase() === STORED_NO_OUTPUT_TYPE) return null;
  const refusal = await unknownOutputTypeError(raw, installedBodies, catalog);
  if (!refusal) return null;
  const body = JSON.parse(refusal) as { message: string };
  return JSON.stringify({ ...body, field: 'score.rubric_output_type', message: `score.rubric_output_type: ${body.message}` });
}

export async function unknownOutputTypeError(
  raw: string | undefined,
  installedBodies: InstalledBodies = getEnabledInstalledSkillBodies,
  catalog: Catalog = getCatalog()
): Promise<string | null> {
  const outputType = outputTypeOverride(raw);
  if (!outputType) return null;
  const shipped = catalogOutputTypes(catalog);
  if (shipped.includes(outputType)) return null;
  const installed = installedOutputTypes(await installedBodies(), catalog);
  if (installed.includes(outputType)) return null;
  const rubrics = await getArtifacts({ type: RUBRIC_ARTIFACT_TYPE, excludeArchived: true });
  if (selectRubric(rubrics, outputType, null)) return null;
  const closest = closestNames(outputType, Array.from(new Set(shipped.concat(installed))));
  return JSON.stringify({
    error: 'unknown_output_type',
    output_type: outputType,
    closest,
    message:
      `Unknown output_type "${outputType}": no catalog or installed skill declares it and this workspace has no rubric for it, so nothing could check or score it. ` +
      `Closest valid output types: ${closest.join(', ')}. list_skills shows every skill's output_type; leave output_type out to use the skill's own.`,
  });
}
