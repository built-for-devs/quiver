/**
 * MCP rubric tools (mcp/tools/rubrics.ts)
 *
 * A rubric is an artifact of type `rubric` (lib/artifacts/rubric.ts): what a
 * 0, 2, 4 and 5 look like on each dimension of one output type, the sure-yes
 * and sure-no lines and the high/low thresholds a scorer routes on. Skills
 * read one with `get_rubric`; they are written with `save_artifact(type:
 * "rubric")` and edited in the app like any artifact.
 */

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { getArtifacts } from '@/lib/db/artifacts';
import { RUBRIC_ARTIFACT_TYPE, selectRubric } from '@/lib/artifacts/rubric';
import { text, error } from '../lib/response.js';

export const getRubricArgs = {
  output_type: z.string().trim().min(1).max(64).describe('The output type slug a skill declares, e.g. "content-draft"'),
  audience: z.string().trim().max(64).optional().describe('Audience slug; the audience-specific rubric is preferred'),
};

export function registerRubricTools(server: McpServer) {
  server.tool(
    'get_rubric',
    'Get the scoring rubric for an output type: dimensions with what a 0, 2, 4 and 5 look like, sure_yes and sure_no lines, high and low thresholds, and the shape_prompt for the summary paragraph. The audience-specific rubric comes first, then one for every audience, then any other for that output type. When none exists, ask for one (save_artifact with type "rubric") rather than scoring without it.',
    getRubricArgs,
    async ({ output_type, audience }) => {
      try {
        const candidates = await getArtifacts({ type: RUBRIC_ARTIFACT_TYPE, excludeArchived: true });
        const selected = selectRubric(candidates, output_type, audience ?? null);
        if (!selected) {
          return error(
            `No rubric for output type '${output_type}'. Create one with save_artifact (type "rubric") or in the Quiver app before scoring.`
          );
        }
        return text(JSON.stringify({ artifact_id: selected.artifactId, title: selected.title, match: selected.match, ...selected.rubric }, null, 2));
      } catch (err) {
        console.error('[quiver-mcp] get_rubric error:', err);
        return error(err instanceof Error ? err.message : 'Failed to read the rubric');
      }
    }
  );
}
