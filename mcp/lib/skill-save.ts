/**
 * Skill enforcement on save_artifact (mcp/lib/skill-save.ts)
 *
 * The handler half of lib/skills/save-checks.ts: before the write, the shape
 * check (a refusal names the missing sections); at the write, the status the
 * score lines decide and the stored score; after the write, the decision
 * the lines call for, keyed in code (`score:<artifact id>:<outcome>`) so a
 * retry never asks twice.
 *
 *   above high   status review, no decision
 *   between      status review, yes_no "ship it as it is?"
 *   below low    status draft, yes_no "redraft it?" carrying the skill
 */

import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { raiseDecision } from '@/lib/decisions/service';
import { truncateText } from '@/lib/text';
import { readArtifactScore, toStoredScore } from '@/lib/artifacts/score';
import { outputTypeOverride } from '@/lib/skills/output-types';
import { RUBRIC_ARTIFACT_TYPE } from '@/lib/artifacts/rubric';
import { deliverableSkillName, resolveDeliverable, resolveSaveDeliverable, scoreLines, shapeRefusal, type Deliverable, type ScoreLines } from '@/lib/skills/save-checks';
import { getCatalog } from '@/lib/skills/catalog';
import { missingSections, templateForOutputType } from '@/lib/skills/shape';
import { routeScore, scoreDecisionKey, scoreDecisionKeyPrefix, type ScoreRoute } from '@/lib/skills/score-routing';
import { SUPERSEDED_BY_RESCORE_NOTE, supersedePendingDecisionsLocked } from '@/lib/db/decisions';
import { getRun } from '@/lib/db/agent-runs';
import type { InstalledSkillRow } from '@/lib/skills/installed';
import type { RunLookup } from './run-id.js';

/** Who MCP writes are recorded as. */
const MCP_ACTOR = 'mcp';

export const saveScoreSchema = z
  .object({
    value: z.number().finite().min(0),
    max: z.number().finite().positive().max(1000),
    reason: z.string().trim().max(2000).optional(),
    sure_no_hits: z.array(z.string().trim().min(1).max(500)).max(50).optional(),
  })
  .refine((s) => s.value <= s.max, 'value is at most max');

export const saveArtifactSkillArgs = {
  output_type: z.string().trim().max(64).optional().describe("The skill's output type (artemis-output-type); defaults to the run's skill or skill_used"),
  audience: z.string().trim().max(64).optional().describe('Audience slug; picks the audience-specific workspace rubric for the score lines'),
  score: saveScoreSchema.optional().describe('Your rubric score of this draft: { value, max, reason?, sure_no_hits? }. The rubric\'s high and low lines decide what happens: above high saved for review; between saved for review with a decision; below low saved as a draft with a redraft decision.'),
  score_notes: z.string().trim().max(2000).optional().describe('The shape paragraph and the biggest reasons for the score'),
};

export interface SkillSavePlan {
  deliverable: Deliverable;
  status?: 'review' | 'draft';
  score?: Prisma.InputJsonValue;
  route: ScoreRoute | null;
  lines: ScoreLines | null;
}

export async function planSkillSave(input: {
  type: string;
  content: string;
  run: RunLookup;
  skillUsed?: string;
  outputType?: string;
  audience?: string;
  score?: z.infer<typeof saveScoreSchema>;
  scoreNotes?: string;
  /** The workspace's enabled installed skills, read at most once per call. */
  installedRows?: () => Promise<readonly InstalledSkillRow[]>;
}): Promise<{ refusal: string } | { plan: SkillSavePlan }> {
  const deliverable = await resolveSaveDeliverable(
    { outputType: input.outputType, runSkill: input.run?.skill, skillUsed: input.skillUsed, content: input.content },
    input.installedRows
  );
  if (input.type === RUBRIC_ARTIFACT_TYPE) return { plan: { deliverable, route: null, lines: null } };
  const refusal = shapeRefusal(deliverable, input.content, input.run !== null);
  if (refusal) return { refusal: JSON.stringify(refusal) };
  if (!input.score) return { plan: { deliverable, route: null, lines: null } };

  const lines = await scoreLines(deliverable, input.audience?.toLowerCase() ?? null);
  const route = lines ? routeScore(input.score, lines) : null;
  const stored = toStoredScore(
    {
      value: input.score.value,
      max: input.score.max,
      rubric_output_type: deliverable.outputType ?? 'unknown',
      reason: input.score.reason ?? input.scoreNotes,
      sure_no_hits: input.score.sure_no_hits,
    },
    MCP_ACTOR
  );
  return {
    plan: { deliverable, route, lines, status: route?.status, score: stored as unknown as Prisma.InputJsonValue },
  };
}

/**
 * The shape check alone, for a content piece (save_content) saved with an
 * explicit skill_used or output_type. Null when it passes or nothing names a
 * skill or output type; else the refusal JSON. A rubric artifact is never
 * checked.
 */
export function checkSkillShape(input: {
  content: string;
  run: RunLookup;
  skillUsed?: string | null;
  outputType?: string;
  type?: string;
}): string | null {
  if (input.type === RUBRIC_ARTIFACT_TYPE) return null;
  const deliverable = resolveDeliverable({
    outputType: input.outputType,
    runSkill: input.run?.skill,
    skillUsed: input.skillUsed,
    content: input.content,
  });
  const refusal = shapeRefusal(deliverable, input.content, input.run !== null);
  return refusal ? JSON.stringify(refusal) : null;
}

/**
 * The shape check for update_artifact's new content on a skill-linked
 * artifact. Only sections the PREVIOUS content had and the new content
 * drops are refused, so an artifact saved before the check existed (already
 * missing sections) can still be edited. The output type is, in order: the
 * call's `output_type`, the one its score names, the one stored on the
 * artifact (`score.rubric_output_type`), else the skill's output type that
 * the previous content fits best.
 */
export function checkUpdateShape(input: {
  previousContent: string;
  content: string;
  run: RunLookup;
  skillUsed?: string | null;
  outputType?: string;
  storedOutputType?: string | null;
  type?: string;
}): string | null {
  if (input.type === RUBRIC_ARTIFACT_TYPE) return null;
  const deliverable = resolveDeliverable({
    outputType: input.outputType || input.storedOutputType || undefined,
    runSkill: input.run?.skill,
    skillUsed: input.skillUsed,
    content: input.previousContent,
  });
  if (!deliverable.outputType) return null;
  const found = templateForOutputType(getCatalog(), deliverable.outputType, deliverable.skill?.name);
  if (!found) return null;
  const before = new Set(missingSections(found.template, input.previousContent));
  const dropped = missingSections(found.template, input.content).filter((section) => !before.has(section));
  if (dropped.length === 0) return null;
  const choices = deliverable.skill && deliverable.skill.outputTypes.length > 1 ? ` (${deliverable.skill.name} has: ${deliverable.skill.outputTypes.join(', ')})` : '';
  return JSON.stringify({
    error: 'missing_sections',
    output_type: deliverable.outputType,
    missing: dropped,
    message:
      `This update removes ${dropped.length === 1 ? 'a section' : `${dropped.length} sections`} the ${deliverable.outputType} template requires: ${dropped.join('; ')}. ` +
      `Keep ${dropped.length === 1 ? 'it' : 'them'} and update again. If this artifact is a different deliverable, pass output_type to update_artifact to select its template${choices}.`,
  });
}

/** The output type a stored score names, or null. */
export function storedOutputType(score: unknown): string | null {
  if (!score || typeof score !== 'object') return null;
  const value = (score as { rubric_output_type?: unknown }).rubric_output_type;
  return typeof value === 'string' && value.trim() ? value.trim().toLowerCase() : null;
}

/**
 * Why a skill-linked artifact may not move to `review` yet, or null: its
 * output type has rubric score lines and no score is stored, so moving it
 * would skip the score routing save_artifact applies.
 */
export async function reviewWithoutScoreError(artifact: {
  type: string;
  content: string;
  skillUsed: string | null;
  runId: string | null;
  score: unknown;
}): Promise<string | null> {
  if (artifact.type === RUBRIC_ARTIFACT_TYPE) return null;
  const hasScore = artifact.score !== null && artifact.score !== undefined;
  const stored = readArtifactScore(artifact.score);
  // A score Quiver cannot read (an older shape) counts as scored.
  if (hasScore && !stored) return null;
  if (!artifact.skillUsed && !artifact.runId && !stored) return null;
  const run = artifact.runId ? await getRun(artifact.runId) : null;
  const deliverable = await resolveSaveDeliverable({
    outputType: outputTypeOverride(stored?.rubric_output_type === 'unknown' ? undefined : stored?.rubric_output_type),
    runSkill: run?.skill,
    skillUsed: artifact.skillUsed,
    content: artifact.content,
  });
  if (!deliverable.outputType) return null;
  const lines = await scoreLines(deliverable, null);
  if (!lines) return null;
  if (stored) {
    // Scored: it may go to review unless the score is below the low line.
    const route = routeScore(stored, lines);
    return route.outcome === 'below_low'
      ? `This ${deliverable.outputType} scored ${route.scaled}/${route.scale}, below the rubric's low line (${lines.low}), so it cannot go to review. Redraft it, rescore it with update_artifact's score, then move it to review.`
      : null;
  }
  if (!artifact.skillUsed && !artifact.runId) return null;
  return (
    `This ${deliverable.outputType} has no rubric score, so it cannot go to review. Score it against its rubric ` +
    `(high ${lines.high}, low ${lines.low}) and record it with update_artifact's score, or save it with save_artifact's score, then move it to review.`
  );
}

/** Longest title a score-decision question quotes, so the question stays under the 500-character cap. */
const MAX_QUESTION_TITLE_CHARS = 200;

function questionTitle(title: string): string {
  return truncateText(title.replace(/\s+/g, ' ').trim(), MAX_QUESTION_TITLE_CHARS);
}

/** The pending score decisions a rescore replaces: every score key for these artifacts. */
function rescoreSupersede(artifactIds: readonly string[]) {
  return { keyPrefixes: Array.from(new Set(artifactIds)).map(scoreDecisionKeyPrefix), note: SUPERSEDED_BY_RESCORE_NOTE };
}

/**
 * The decision the score lines call for: `{ id: null }` above high or with no
 * lines. An ordinary decision, not a system one: the workspace's pending cap
 * applies, and a refusal comes back as `error` for the caller to see.
 *
 * `supersedeArtifactIds` (a rescore): the pending score decisions for these
 * artifacts are closed in the same transaction as the raise, under the
 * decisions lock, so a refused raise leaves them pending. With no decision
 * to raise, they are closed on their own.
 */
export async function raiseScoreDecision(
  plan: SkillSavePlan,
  artifact: { id: string; title: string },
  scoreNotes?: string,
  supersedeArtifactIds?: readonly string[]
): Promise<{ id: string | null; error?: string }> {
  const route = plan.route;
  if (!route || !plan.lines || route.outcome === 'above_high') {
    if (supersedeArtifactIds?.length) await supersedeScoreDecisions(supersedeArtifactIds);
    return { id: null };
  }
  const skill = deliverableSkillName(plan.deliverable);
  const scoreText = `${route.scaled}/${route.scale}`;
  const between = route.outcome === 'between';
  const title = questionTitle(artifact.title);
  const result = await raiseDecision(
    {
      type: 'yes_no',
      question: between
        ? `Ship "${title}" as it is? It scored ${scoreText}, between the rubric's low (${plan.lines.low}) and high (${plan.lines.high}) lines.`
        : `Redraft "${title}"? It scored ${scoreText}, below the rubric's low line (${plan.lines.low}), and is saved as a draft.`,
      summary: scoreNotes,
      skill,
      artifactId: artifact.id,
      recommend: between ? undefined : 'yes',
      reason: scoreNotes === undefined ? undefined : truncateText(scoreNotes, 2000, ''),
      score: Math.min(10, route.out_of_10),
      ...(between || !skill ? {} : { action: { skill, params: { step: 'redraft', artifact_id: artifact.id } } }),
      idempotencyKey: scoreDecisionKey(artifact.id, route.outcome),
    },
    MCP_ACTOR,
    {
      serverKey: true,
      // A decision closed by a rescore no longer blocks raising its key again.
      dedupe: 'open',
      ...(supersedeArtifactIds?.length ? { supersede: rescoreSupersede(supersedeArtifactIds) } : {}),
    }
  );
  if (!result.ok) {
    console.error('[quiver-mcp] score decision not raised:', result.error);
    return { id: null, error: result.error };
  }
  return { id: result.decision.id };
}

/**
 * A rescore that raises no decision (it cleared the high line): the pending
 * score decisions for the artifacts are closed under the decisions lock. A
 * failure is logged, not returned, since the rescore itself is stored.
 */
export async function supersedeScoreDecisions(artifactIds: readonly string[]): Promise<number> {
  try {
    return await supersedePendingDecisionsLocked({ ...rescoreSupersede(artifactIds), keepKey: null });
  } catch (err) {
    console.error('[quiver-mcp] earlier score decisions not superseded:', err);
    return 0;
  }
}

/** What `score_route` reports for a routed score. */
export function scoreRouteBody(plan: Pick<SkillSavePlan, 'route' | 'lines'>, status: string, decision: { id: string | null; error?: string }) {
  if (!plan.route || !plan.lines) return undefined;
  return {
    outcome: plan.route.outcome,
    score: plan.route.scaled,
    scale: plan.route.scale,
    high: plan.lines.high,
    low: plan.lines.low,
    rubric: plan.lines.source,
    status,
    decision_id: decision.id,
    ...(decision.error ? { decision_error: decision.error } : {}),
  };
}

/**
 * update_artifact's score, routed the way save_artifact routes one: the
 * rubric's lines decide the status (`review` or `draft`) and the decision.
 * The output type is the score's `rubric_output_type`, else the artifact's
 * skill. Null when the artifact is a rubric or the type has no lines.
 * `status` is set only for an artifact in draft or review: a rescore never
 * moves an approved, live or archived artifact back; it still raises the
 * decision.
 */
export async function planRescore(input: {
  artifact: { status: string; type: string; content: string; skillUsed: string | null; runId: string | null };
  score: { value: number; max: number; rubric_output_type: string };
}): Promise<{ plan: SkillSavePlan; status?: 'review' | 'draft' } | null> {
  const { artifact, score } = input;
  if (artifact.type === RUBRIC_ARTIFACT_TYPE) return null;
  const run = artifact.runId ? await getRun(artifact.runId) : null;
  const named = score.rubric_output_type.trim().toLowerCase() === 'unknown' ? undefined : score.rubric_output_type;
  const deliverable = await resolveSaveDeliverable({
    outputType: outputTypeOverride(named),
    runSkill: run?.skill,
    skillUsed: artifact.skillUsed,
    content: artifact.content,
  });
  if (!deliverable.outputType) return null;
  const lines = await scoreLines(deliverable, null);
  if (!lines) return null;
  const route = routeScore(score, lines);
  const movable = artifact.status === 'draft' || artifact.status === 'review';
  return { plan: { deliverable, route, lines }, ...(movable ? { status: route.status } : {}) };
}
