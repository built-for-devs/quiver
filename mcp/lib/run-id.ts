/**
 * run_id on the save tools (mcp/lib/run-id.ts)
 *
 * `save_artifact` and `save_content` take the `run_id` `get_skill` returned
 * and store it on what they write. A run id must name a recorded run that
 * is still running; anything else is refused before the write, so a typo or
 * a finished run never lands on a new deliverable.
 *
 * A run id is a correlation id, not proof: it says which run a write belongs
 * to, and any caller with full access who knows a running run's id can use
 * it. It authorizes nothing.
 */

import { getRun } from '@/lib/db/agent-runs';

export type RunLookup = Awaited<ReturnType<typeof getRun>>;

/**
 * `{ run }` (null when no id was given) or `{ error }` for an id that names
 * no run or, with `open` (the default, for new writes), a run that is no
 * longer running. Reading an existing artifact's run passes `open: false`.
 */
export async function resolveRunId(runId: string | undefined, options: { open?: boolean } = {}): Promise<{ run: RunLookup } | { error: string }> {
  if (runId === undefined) return { run: null };
  const run = await getRun(runId);
  if (!run) return { error: `No run '${runId}'. Use the run_id get_skill returned, or leave it out.` };
  if ((options.open ?? true) && run.status !== 'running') {
    return { error: `Run '${runId}' is ${run.status}: save into a running run. Load the skill again with get_skill for a new run_id, or leave run_id out.` };
  }
  return { run };
}

/** Null when absent or a run of this workspace, else the refusal. */
export async function checkRunId(runId: string | undefined): Promise<string | null> {
  const result = await resolveRunId(runId);
  return 'error' in result ? result.error : null;
}
