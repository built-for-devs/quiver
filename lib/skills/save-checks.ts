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
 *   An installed skill (`resolveSaveDeliverable`): when no catalog skill
 *   names the deliverable, the workspace's enabled installed skill named by
 *   the run or `skill_used` (or declaring the explicit output type) owns it,
 *   and its score lines come from the rubric get_skill shows for it: the
 *   workspace's, else the catalog's for a shipped output type (an installed
 *   rubric never stands in for a vetted one), else its own (`installed`),
 *   else the generic one. Its shape is not checked.
 *
 *   Also used by update_artifact (new content on a skill-linked artifact),
 *   update_artifact_status (review needs a score) and save_content.
 *
 * What it reads from: the vendored catalog, the workspace's rubric
 *   artifacts, its enabled installed skills.
 *
 * What it produces: `resolveDeliverable`, `resolveSaveDeliverable`,
 *   `deliverableSkillName`, `shapeRefusal`, `scoreLines`.
 */

import { getArtifacts } from '@/lib/db/artifacts';
import { getEnabledInstalledSkillRows } from '@/lib/db/installed-skills';
import { installedDeliverableFor, installedRubric, type InstalledDeliverable, type InstalledSkillRow } from '@/lib/skills/installed';
import { RUBRIC_ARTIFACT_TYPE, selectRubric } from '@/lib/artifacts/rubric';
import { getCatalog, readCatalogFile, rubricFileFor, type Catalog, type CatalogEntry } from '@/lib/skills/catalog';
import { missingSections, templateForOutputType } from '@/lib/skills/shape';
import { shippedThresholds, type Thresholds } from '@/lib/skills/score-routing';

export interface Deliverable {
  skill: CatalogEntry | null;
  outputType: string | null;
  /** The installed skill that owns it, when no catalog skill does. */
  installed?: InstalledDeliverable | null;
}

/** The name of the skill that produced the deliverable, catalog or installed. */
export function deliverableSkillName(deliverable: Deliverable): string | undefined {
  return deliverable.skill?.name ?? deliverable.installed?.name;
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

export function resolveDeliverable(
  input: { outputType?: string | null; runSkill?: string | null; skillUsed?: string | null; content?: string },
  catalog: Catalog = getCatalog()
): Deliverable {
  const skill = skillFromName(input.runSkill, catalog) ?? skillFromName(input.skillUsed, catalog);
  const explicit = input.outputType?.trim().toLowerCase();
  if (explicit) return { skill, outputType: explicit };
  if (!skill || skill.outputTypes.length === 0) return { skill, outputType: null };
  if (skill.outputTypes.length === 1 || input.content === undefined) return { skill, outputType: skill.outputTypes[0] };
  return { skill, outputType: bestFitOutputType(skill, input.content, catalog) };
}

function catalogDeclares(catalog: Catalog, outputType: string): boolean {
  return Array.from(catalog.skills.values()).some((e) => e.outputTypes.includes(outputType));
}

/**
 * `resolveDeliverable`, then, when no catalog skill owns the deliverable, the
 * workspace's installed skill that does (see the header). Reads the installed
 * skills only when there is a name the catalog does not have, or an explicit
 * output type it does not declare.
 */
export async function resolveSaveDeliverable(
  input: { outputType?: string | null; runSkill?: string | null; skillUsed?: string | null; content?: string },
  installedRows: () => Promise<readonly InstalledSkillRow[]> = getEnabledInstalledSkillRows,
  catalog: Catalog = getCatalog()
): Promise<Deliverable> {
  const base = resolveDeliverable(input, catalog);
  if (base.skill) return base;
  const names = [input.runSkill, input.skillUsed].filter((n): n is string => Boolean(n?.trim()));
  if (names.length === 0 && (!base.outputType || catalogDeclares(catalog, base.outputType))) return base;
  const installed = installedDeliverableFor(await installedRows(), names, base.outputType, catalog);
  return installed ? { skill: null, outputType: installed.outputType, installed } : base;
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
  source: 'workspace' | 'shipped' | 'installed';
}

/**
 * The high and low lines for an output type: the workspace's rubric, else
 * the shipped one, else, for an installed skill's deliverable, the rubric
 * get_skill shows for it (its own, else the generic one).
 */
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
  const installed = deliverable.installed;
  if (installed && installed.outputType === outputType) {
    const rubric = installedRubric(catalog, outputType, installed.ownRubric, null);
    const lines = rubric ? shippedThresholds(rubric.content) : null;
    if (rubric && lines) return { ...lines, source: rubric.source === 'installed' ? 'installed' : 'shipped' };
  }
  return null;
}
