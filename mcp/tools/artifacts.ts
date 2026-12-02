import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { prisma } from '@/lib/db';
import {
  getArtifact,
  getArtifacts,
  createArtifact,
  createArtifactVersion,
  updateArtifact,
  transitionArtifactStatus,
  deleteArtifact,
} from '@/lib/db/artifacts';
import { checkArtifactContent, RUBRIC_ARTIFACT_TYPE } from '@/lib/artifacts/rubric';
import { outputTypeOverride, unknownOutputTypeError, unknownScoreOutputTypeError } from '@/lib/skills/output-types';
import { artifactScoreSchema, toStoredScore } from '@/lib/artifacts/score';
import { resolveRunId } from '../lib/run-id.js';
import { checkUpdateShape, planRescore, planSkillSave, raiseScoreDecision, reviewWithoutScoreError, saveArtifactSkillArgs, scoreRouteBody, storedOutputType } from '../lib/skill-save.js';
import { getEnabledInstalledSkillBodies, getEnabledInstalledSkillRows } from '@/lib/db/installed-skills';
import { text, error } from '../lib/response.js';
import { resolveCampaignId } from '../lib/resolvers.js';

/** A lazy read that runs at most once, so one call reads the installed skills once. */
function once<T>(read: () => Promise<T>): () => Promise<T> {
  let pending: Promise<T> | null = null;
  return () => (pending ??= read());
}

export function registerArtifactTools(server: McpServer) {
  // -----------------------------------------------------------------------
  // list_artifacts
  // -----------------------------------------------------------------------
  server.tool(
    'list_artifacts',
    'List artifacts with optional filtering.',
    {
      campaign_id: z.string().optional().describe('Filter by campaign ID'),
      campaign_name: z
        .string()
        .optional()
        .describe('Filter by campaign name (case-insensitive partial match)'),
      type: z.string().optional().describe('Filter by artifact type'),
      status: z
        .enum(['draft', 'review', 'approved', 'live', 'archived'])
        .optional()
        .describe('Filter by status'),
      limit: z
        .number()
        .optional()
        .default(20)
        .describe('Maximum number of artifacts to return'),
    },
    async ({ campaign_id, campaign_name, type, status, limit }) => {
      try {
        const resolvedCampaignId = await resolveCampaignId(campaign_id, campaign_name);

        const artifacts = await getArtifacts({
          campaignId: resolvedCampaignId,
          type,
          status,
        });

        const sliced = artifacts.slice(0, limit);
        const summaries = sliced.map((a) => ({
          id: a.id,
          title: a.title,
          type: a.type,
          status: a.status,
          campaign: a.campaign?.name,
          skill_used: a.skillUsed,
          created_at: a.createdAt,
        }));
        return text(JSON.stringify(summaries, null, 2));
      } catch (err) {
        console.error('[quiver-mcp] list_artifacts error:', err);
        return error(
          err instanceof Error ? err.message : 'Failed to list artifacts'
        );
      }
    }
  );

  // -----------------------------------------------------------------------
  // get_artifact
  // -----------------------------------------------------------------------
  server.tool(
    'get_artifact',
    'Get the full content and metadata of a specific artifact including its performance log entries.',
    {
      artifact_id: z.string().optional().describe('Artifact ID (exact)'),
      title: z
        .string()
        .optional()
        .describe('Artifact title (case-insensitive partial match, returns most recent if multiple)'),
    },
    async ({ artifact_id, title }) => {
      try {
        if (!artifact_id && !title) {
          return error('Provide either artifact_id or title.');
        }

        if (artifact_id) {
          const artifact = await getArtifact(artifact_id);
          if (!artifact) {
            return error(`No artifact found with ID '${artifact_id}'.`);
          }
          return text(JSON.stringify(artifact, null, 2));
        }

        // Title-based search: case-insensitive partial match (Postgres)
        const matches = await prisma.artifact.findMany({
          where: { title: { contains: title, mode: 'insensitive' } },
          orderBy: { createdAt: 'desc' },
          include: {
            campaign: { select: { id: true, name: true } },
            session: { select: { id: true, title: true, mode: true } },
            contextVersion: { select: { id: true, version: true } },
            performanceLogs: { orderBy: { recordedAt: 'desc' }, take: 5 },
          },
        });

        if (matches.length === 0) {
          return error(`No artifact found matching '${title}'.`);
        }

        if (matches.length > 1) {
          const shown = matches.slice(0, 5);
          const list = shown.map((a) => `${a.title} (${a.id})`).join(', ');
          const suffix = matches.length > 5 ? ` … and ${matches.length - 5} more` : '';
          return text(
            `Found ${matches.length} artifacts matching '${title}': ${list}${suffix}. Provide the artifact_id.`
          );
        }

        return text(JSON.stringify(matches[0], null, 2));
      } catch (err) {
        console.error('[quiver-mcp] get_artifact error:', err);
        return error(
          err instanceof Error ? err.message : 'Failed to fetch artifact'
        );
      }
    }
  );

  // -----------------------------------------------------------------------
  // save_artifact
  // -----------------------------------------------------------------------
  server.tool(
    'save_artifact',
    'Save a new artifact to the artifact library. A skill deliverable (with run_id, skill_used or output_type) must have every section its template requires, and its score is routed by the rubric\'s high and low lines.',
    {
      title: z.string().describe('Artifact title'),
      type: z
        .enum([
          'copywriting', 'email_sequence', 'cold_email', 'social_content',
          'launch_strategy', 'content_strategy', 'positioning', 'messaging',
          'ad_creative', 'competitor_analysis', 'seo', 'cro', 'ab_test',
          'landing_page', 'one_pager', 'rubric', 'other',
        ])
        .describe('Artifact type. A rubric\'s content is the rubric JSON (see get_rubric).'),
      content: z.string().describe('Artifact content (markdown)'),
      campaign_id: z.string().optional().describe('Campaign ID'),
      campaign_name: z
        .string()
        .optional()
        .describe('Campaign name (case-insensitive partial match)'),
      tags: z.array(z.string()).optional().describe('Tags'),
      skill_used: z.string().optional().describe('Skill used to generate this artifact'),
      run_id: z.string().trim().min(1).max(64).optional().describe('The run_id get_skill returned; stored on the artifact'),
      ...saveArtifactSkillArgs,
    },
    async ({ title, type, content, campaign_id, campaign_name, tags, skill_used, run_id, output_type, audience, score, score_notes }) => {
      try {
        // One read of the installed skills serves both checks below.
        const installedRows = once(getEnabledInstalledSkillRows);
        // A rubric defines its own output type, so it may name a new one.
        if (type !== RUBRIC_ARTIFACT_TYPE) {
          const unknownType = await unknownOutputTypeError(output_type, installedRows);
          if (unknownType) return error(unknownType);
        }
        const runLookup = await resolveRunId(run_id);
        if ('error' in runLookup) return error(runLookup.error);
        // Shape and score lines for an Artemis deliverable (mcp/lib/skill-save.ts).
        const planned = await planSkillSave({
          type, content, run: runLookup.run, skillUsed: skill_used, outputType: outputTypeOverride(output_type), audience, score, scoreNotes: score_notes, installedRows,
        });
        if ('refusal' in planned) return error(planned.refusal);
        const { plan } = planned;
        const resolvedCampaignId = await resolveCampaignId(
          campaign_id,
          campaign_name,
          { fallbackToDefault: true }
        );

        if (content && content.length > 50000) {
          return error(JSON.stringify({
            error: 'content_too_large',
            message: `Content exceeds 50,000 character limit. Current length: ${content.length.toLocaleString()}. Split into multiple artifacts or shorten.`,
            current_length: content.length,
            limit: 50000,
          }));
        }

        // A rubric's body must be a valid rubric, stored normalized.
        const checked = checkArtifactContent(type, content);
        if (!checked.ok) return error(checked.message);
        content = checked.content;

        // 60s dedupe guard — if a matching MCP artifact was just created, return it
        // instead of inserting a duplicate (handles Claude Desktop retries).
        // Scoped to createdBy='mcp' so a UI-created artifact with the same
        // (campaignId,title,type) doesn't suppress a legitimate MCP write.
        // A scored or run-linked save is a deliberate deliverable (a redraft
        // can follow its draft within seconds), so the retry guard never
        // swallows one; any other save is a retry only with the same content.
        const recentDuplicate = score || run_id
          ? null
          : await prisma.artifact.findFirst({
              where: {
                campaignId: resolvedCampaignId!,
                title,
                type,
                content,
                createdBy: 'mcp',
                createdAt: { gte: new Date(Date.now() - 60_000) },
              },
              orderBy: { createdAt: 'desc' },
            });
        if (recentDuplicate && recentDuplicate.content === content) {
          return text(JSON.stringify({ ...recentDuplicate, _duplicate: true }, null, 2));
        }

        const artifact = await createArtifact({
          title,
          type,
          content,
          campaignId: resolvedCampaignId!,
          tags,
          skillUsed: skill_used,
          runId: run_id,
          status: plan.status,
          score: plan.score,
          createdBy: 'mcp',
        });
        const decision = await raiseScoreDecision(plan, artifact, score_notes);
        const scoreRoute = plan.route && plan.lines
          ? scoreRouteBody(plan, artifact.status, decision)
          : score
            ? { outcome: null, note: 'Score stored. No rubric with high and low lines for this output type, so nothing was routed.' }
            : undefined;
        return text(JSON.stringify({ ...artifact, ...(scoreRoute ? { score_route: scoreRoute } : {}) }, null, 2));
      } catch (err) {
        console.error('[quiver-mcp] save_artifact error:', err);
        return error(
          err instanceof Error ? err.message : 'Failed to save artifact'
        );
      }
    }
  );

  // -----------------------------------------------------------------------
  // update_artifact
  // -----------------------------------------------------------------------
  server.tool(
    'update_artifact',
    "Update an artifact's content, title, or tags, which creates a new version, or record its rubric score. A score alone is stored on the artifact itself (same ID, no new version); with new content it goes on the new version.",
    {
      artifact_id: z.string().describe('Artifact ID to update'),
      title: z.string().optional().describe('New title'),
      content: z.string().optional().describe('New content'),
      tags: z.array(z.string()).optional().describe('New tags'),
      score: z
        .object({
          value: z.number(),
          max: z.number(),
          rubric_output_type: z.string(),
          reason: z.string().optional(),
          sure_no_hits: z.array(z.string()).optional(),
        })
        .optional()
        .describe('The rubric score of this artifact: { value, max, rubric_output_type, reason, sure_no_hits[] }. Replaces any earlier score. A rubric_output_type no catalog skill declares and no workspace rubric covers is refused.'),
      output_type: z.string().trim().max(64).optional().describe("A skill deliverable's output type; selects the template the new content is checked against, on any artifact. Refused when no catalog skill declares it and the workspace has no rubric for it"),
    },
    async ({ artifact_id, title, content, tags, score, output_type }) => {
      try {
        const existing = await getArtifact(artifact_id);
        if (!existing) {
          return error(`No artifact found with ID '${artifact_id}'.`);
        }
        // A rubric defines its own output type, so it may name a new one.
        if (existing.type !== RUBRIC_ARTIFACT_TYPE) {
          const installedBodies = once(getEnabledInstalledSkillBodies);
          const unknownType =
            (await unknownOutputTypeError(output_type, installedBodies)) ??
            (await unknownScoreOutputTypeError(score?.rubric_output_type, installedBodies));
          if (unknownType) return error(unknownType);
        }
        const typeOverride = outputTypeOverride(output_type);

        let storedScore: Prisma.InputJsonValue | undefined;
        if (score !== undefined) {
          const parsedScore = artifactScoreSchema.safeParse(score);
          if (!parsedScore.success) {
            return error(`Invalid score: ${parsedScore.error.issues.map((i) => i.message).join('; ')}`);
          }
          storedScore = toStoredScore(parsedScore.data, 'mcp') as unknown as Prisma.InputJsonValue;
        }

        // A rubric's body must stay a valid rubric (lib/artifacts/rubric.ts).
        let nextContent = content;
        if (content !== undefined) {
          const checked = checkArtifactContent(existing.type, content);
          if (!checked.ok) return error(checked.message);
          nextContent = checked.content;
        }

        // New content on a skill deliverable may not drop a section its
        // template requires that the previous content had (mcp/lib/skill-save.ts).
        // An explicit output_type makes any artifact a deliverable of that type.
        if (content !== undefined && (existing.skillUsed || existing.runId || typeOverride)) {
          const runLookup = await resolveRunId(existing.runId ?? undefined, { open: false });
          const shape = checkUpdateShape({
            previousContent: existing.content,
            content,
            run: 'run' in runLookup ? runLookup.run : null,
            skillUsed: existing.skillUsed,
            outputType: typeOverride ?? outputTypeOverride(score?.rubric_output_type),
            storedOutputType: storedOutputType(existing.score),
            type: existing.type,
          });
          if (shape) return error(shape);
        }

        // A score on its own is about this artifact as it is: store it in
        // place rather than forking a version that only differs by its score.
        const edits = title !== undefined || content !== undefined || tags !== undefined;
        // A score is routed as on save: the rubric's lines set the status,
        // then the decision is raised (mcp/lib/skill-save.ts planRescore).
        const rescore = score !== undefined
          ? await planRescore({
              artifact: { status: existing.status, type: existing.type, content: nextContent ?? existing.content, skillUsed: existing.skillUsed, runId: existing.runId },
              score,
            })
          : null;

        let targetId = artifact_id;
        if (!edits && storedScore !== undefined) {
          await updateArtifact(artifact_id, { score: storedScore, ...(rescore?.status ? { status: rescore.status } : {}) });
        } else {
          const newVersion = await createArtifactVersion(artifact_id, {
            title: title ?? existing.title,
            content: nextContent ?? existing.content,
            tags,
            createdBy: 'mcp',
            ...(storedScore !== undefined ? { score: storedScore } : {}),
          });
          targetId = newVersion.id;
          // A new version starts as a draft; a score above the low line sends it to review.
          if (rescore?.status) await updateArtifact(targetId, { status: rescore.status });
        }

        const result = await getArtifact(targetId);
        if (!rescore) return text(JSON.stringify(result, null, 2));
        // The earlier score decisions for this artifact (and the version it was
        // forked from) are closed in the same transaction as the new one.
        const decision = await raiseScoreDecision(rescore.plan, { id: targetId, title: title ?? existing.title }, undefined, [artifact_id, targetId]);
        const scoreRoute = scoreRouteBody(rescore.plan, rescore.status ?? existing.status, decision);
        return text(JSON.stringify({ ...result, score_route: scoreRoute }, null, 2));
      } catch (err) {
        console.error('[quiver-mcp] update_artifact error:', err);
        return error(
          err instanceof Error ? err.message : 'Failed to update artifact'
        );
      }
    }
  );

  // -----------------------------------------------------------------------
  // update_artifact_status
  // -----------------------------------------------------------------------
  server.tool(
    'update_artifact_status',
    "Update the status of an artifact. When set to live, automatically creates a close-the-loop reminder. A skill deliverable (saved with skill_used or a run_id) goes to review only once it has a rubric score. One scored below the rubric's low line cannot be moved to review here: redraft and rescore it, or a person moves it to review only in the Quiver app.",
    {
      artifact_id: z.string().describe('Artifact ID'),
      status: z
        .enum(['draft', 'review', 'approved', 'live', 'archived'])
        .describe('New status'),
    },
    async ({ artifact_id, status }) => {
      try {
        // A skill deliverable goes to review only with a score, so the score
        // routing save_artifact applies cannot be skipped by a status move.
        if (status === 'review') {
          const before = await prisma.artifact.findUnique({
            where: { id: artifact_id },
            select: { status: true, type: true, content: true, skillUsed: true, runId: true, score: true },
          });
          if (before && before.status !== 'review') {
            const unscored = await reviewWithoutScoreError(before);
            if (unscored) return error(unscored);
          }
        }
        const updated = await transitionArtifactStatus(artifact_id, status, 'mcp');
        return text(JSON.stringify(updated, null, 2));
      } catch (err) {
        console.error('[quiver-mcp] update_artifact_status error:', err);
        return error(
          err instanceof Error ? err.message : 'Failed to update artifact status'
        );
      }
    }
  );

  // -----------------------------------------------------------------------
  // archive_artifact
  // -----------------------------------------------------------------------
  server.tool(
    'archive_artifact',
    "Archive an artifact by ID. Sets status to 'archived'. The artifact remains in the database and can be filtered out of list results.",
    {
      artifact_id: z.string().describe('Artifact ID'),
    },
    async ({ artifact_id }) => {
      try {
        const artifact = await prisma.artifact.findUnique({ where: { id: artifact_id } });
        if (!artifact) {
          return error(`Artifact ${artifact_id} not found.`);
        }
        await prisma.artifact.update({ where: { id: artifact_id }, data: { status: 'archived' } });
        return text(`Archived artifact '${artifact.title}' (${artifact_id}).`);
      } catch (err) {
        console.error('[quiver-mcp] archive_artifact error:', err);
        return error(
          err instanceof Error ? err.message : 'Failed to archive artifact'
        );
      }
    }
  );

  // -----------------------------------------------------------------------
  // delete_artifact
  // -----------------------------------------------------------------------
  server.tool(
    'delete_artifact',
    'Permanently delete an artifact. Child versions and linked performance logs/content pieces are detached (FK nulled). This cannot be undone.',
    {
      artifact_id: z.string().describe('Artifact ID to delete'),
    },
    async ({ artifact_id }) => {
      try {
        const existing = await prisma.artifact.findUnique({
          where: { id: artifact_id },
          select: { id: true, title: true },
        });
        if (!existing) {
          return error(`Artifact '${artifact_id}' not found.`);
        }

        await deleteArtifact(artifact_id);
        return text(`Deleted artifact '${existing.title}' (${artifact_id}).`);
      } catch (err) {
        console.error('[quiver-mcp] delete_artifact error:', err);
        return error(err instanceof Error ? err.message : 'Failed to delete artifact');
      }
    }
  );
}
