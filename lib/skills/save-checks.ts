/**
 * Save-time checks for skill deliverables (lib/skills/save-checks.ts)
 *
 * What it does: What `save_artifact` enforces in code for a deliverable of
 *   an Artemis output type, where the model cannot skip it:
 *
 *   - Shape: the output type's template sections must all be there
 *     (lib/skills/shape.ts). The refusal names the missing sections and,
 *     with no run_id, says to load the skill with get_skill first.
 *   - Score lines: the reported score is routed by the rubric's high and low
 *     (lib/skills/score-routing.ts), the workspace's rubric over the shipped
 *     one.
 *
 *   The output type comes from, in order: the call's `output_type`, the
 *   skill of the run (`run_id`), the catalog skill named by `skill_used`
 *   (`artemis:<name>` or `<name>`). With none of them there is no shape or
 *   score line to apply, and the save is unchanged. When the skill declares
 *   several output types (competitors: comparison-page and
 *   competitive-asset-audit) and the call names none, the one whose
 *   template the content matches best (fewest missing sections; the first
 *   declared on a tie) is used, so a run's second deliverable is checked
 *   and scored against its own template and rubric.
 *
 *   Also used by update_artifact (new content on a skill-linked artifact),
 *   update_artifact_status (review needs a score) and save_content.
 *
 * What it reads from: the vendored catalog and the workspace's rubric
 *   artifacts.
 *
 * What it produces: `resolveDeliverable`, `resolveSaveDeliverable`,
 *   `deliverableSkillName`, `shapeRefusal`, `scoreLines`.
 */

import { getArtifacts } from '@/lib/db/artifacts';
import { RUBRIC_ARTIFACT_TYPE, selectRubric } from '@/lib/artifacts/rubric';
import { getCatalog, readCatalogFile, rubricFileFor, type Catalog, type CatalogEntry } from '@/lib/skills/catalog';
import { missingSections, templateForOutputType } from '@/lib/skills/shape';
import { shippedThresholds, type Thresholds } from '@/lib/skills/score-routing';

export interface Deliverable {
  skill: CatalogEntry | null;
  outputType: string | null;
}

/** The name of the skill that produced the deliverable. */
export function deliverableSkillName(deliverable: Deliverable): string | undefined {
  return deliverable.skill?.name;
}

function skillFromName(name: string | null | undefined, catalog: Catalog): CatalogEntry | null {
  if (!name) return null;
  const bare = name.trim().toLowerCase().replace(/^artemis:/, '');
  return catalog.skills.get(bare) ?? null;
}

/** The skill's output type whose template `content` fits best; the first declared on a tie. */
function bestFitOutputType(skill: CatalogEntry, content: string, catalog: Catalog): string {
  let best = skill.outputTypes[0];
  let fewest = Number.POSITIVE_INFINITY;
  for (const outputType of skill.outputTypes) {
    const found = templateForOutputType(catalog, outputType, skill.name);
    if (!found) continue;
    const missing = missingSections(found.template, content).length;
    if (missing < fewest) {
      fewest = missing;
      best = outputType;
    }
  }
  return best;
}

export interface DeliverableInput {
  outputType?: string | null;
  runSkill?: string | null;
  skillUsed?: string | null;
  content?: string;
}

export function resolveDeliverable(input: DeliverableInput, catalog: Catalog = getCatalog()): Deliverable {
  const skill = skillFromName(input.runSkill, catalog) ?? skillFromName(input.skillUsed, catalog);
  const explicit = input.outputType?.trim().toLowerCase();
  if (explicit) return { skill, outputType: explicit };
  if (!skill || skill.outputTypes.length === 0) return { skill, outputType: null };
  if (skill.outputTypes.length === 1 || input.content === undefined) return { skill, outputType: skill.outputTypes[0] };
  return { skill, outputType: bestFitOutputType(skill, input.content, catalog) };
}

/** The deliverable a save belongs to. */
export async function resolveSaveDeliverable(input: DeliverableInput, catalog: Catalog = getCatalog()): Promise<Deliverable> {
  return resolveDeliverable(input, catalog);
}

export interface ShapeRefusal {
  error: 'missing_sections';
  output_type: string;
  missing: string[];
  message: string;
}

export function shapeRefusal(
  deliverable: Deliverable,
  content: string,
  hasRun: boolean,
  catalog: Catalog = getCatalog()
): ShapeRefusal | null {
  if (!deliverable.outputType) return null;
  const found = templateForOutputType(catalog, deliverable.outputType, deliverable.skill?.name);
  if (!found) return null;
  const missing = missingSections(found.template, content);
  if (missing.length === 0) return null;
  const hint = hasRun
    ? `Add them in the template's order and save again.`
    : `Load the skill with get_skill (name "${found.skill}") first: it returns the template, then save with its run_id.`;
  const choices = deliverable.skill && deliverable.skill.outputTypes.length > 1
    ? ` (${deliverable.skill.name} has: ${deliverable.skill.outputTypes.join(', ')})`
    : '';
  return {
    error: 'missing_sections',
    output_type: deliverable.outputType,
    missing,
    message:
      `This ${deliverable.outputType} is missing ${missing.length === 1 ? 'a section' : `${missing.length} sections`} its template requires: ${missing.join('; ')}. ${hint} ` +
      `The output_type argument selects the template${choices}; pass it when this is a different deliverable.`,
  };
}

export interface ScoreLines extends Thresholds {
  source: 'workspace' | 'shipped';
}

/** The high and low lines for an output type: the workspace's rubric, else the shipped one. */
export async function scoreLines(
  deliverable: Deliverable,
  audience: string | null,
  catalog: Catalog = getCatalog()
): Promise<ScoreLines | null> {
  const outputType = deliverable.outputType;
  if (!outputType) return null;
  const own = selectRubric(await getArtifacts({ type: RUBRIC_ARTIFACT_TYPE, excludeArchived: true }), outputType, audience);
  if (own) return { high: own.rubric.high, low: own.rubric.low, source: 'workspace' };
  const owners = deliverable.skill ? [deliverable.skill] : [];
  for (const entry of owners.concat(Array.from(catalog.skills.values()))) {
    if (!entry.outputTypes.includes(outputType)) continue;
    const file = rubricFileFor(entry, outputType);
    const lines = file ? shippedThresholds(readCatalogFile(entry, file.path) ?? '') : null;
    if (lines) return { ...lines, source: 'shipped' };
  }
  return null;
}
