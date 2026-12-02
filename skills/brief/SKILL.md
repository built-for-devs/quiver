---
name: brief
description: "The session start: what's due, pending decisions, artifacts in review, context proposals and the last agent runs, in that order, short. Runs when a session starts in a workspace connected to Quiver, and when the person says \"brief me\", \"what's on my plate\", \"what needs me\", \"morning\", \"anything pending?\" or \"what did the agent do\". For answering the pending decisions, see decisions."
metadata:
  artemis-inputs: "none"
  artemis-reads: "none"
  artemis-pulls: "this-week, decisions, artifacts, proposals, runs"
  artemis-writes: "none"
  artemis-adapters: "none"
  artemis-output-type: "none"
  artemis-public: "false"
  artemis-decision: "none"
---

# Brief

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

The brief is the first thing a person sees in a session. It reads five lists from Quiver, prints them in a fixed order, and stops. It writes nothing, scores nothing and raises no decision. It is short: a person reads it in under a minute.

## Intake

1. **Connection.** `get_context`. Read no fields from it; the call only proves the connection and that context exists. When it errors with "No active context version found", print one line offering `/artemis:onboarding` and stop. When the Quiver tools are missing or return 401, print the conventions line about the connector and stop.
2. **Lists**, in this order, all read-only:
   - **Due.** `get_this_week()` for the current week. Take overdue tasks, tasks due this week and content scheduled this week. When its `unavailable` field names a list, say which list could not be read; never treat it as empty.
   - **Pending decisions.** `list_decisions(status: "pending")`. Also `list_decisions(status: "answered")` for the count waiting on the agent.
   - **In review.** `list_artifacts(status: "review")`.
   - **Context proposals.** `list_proposals(status: "pending")`.
   - **Last agent runs.** The run state: `list_jobs()` for each job, its paused state and its last run's finding record, `list_runs(status: "failed", limit: 10)` for recent failures, and `spend(period: "7d")` for the week's cost. The finding record (the `summary` each run writes with `run_finished`: `headline`, `line`, `noted`, `produced`, `failed_step`).
3. **Memory.** `recall(query: "session brief", scope: "me")` and `recall(query: "session brief", scope: "workspace")` when the memory tools exist. Apply what comes back to the brief's shape (for example "only show my tasks", "skip the runs section"), never to its facts.
4. **Rubric.** None. The brief doesn't score.
5. **Questions.** None. The brief asks nothing. It ends by naming the one command that acts on what it showed.

## Method

1. **Read all five lists before printing anything.** A list whose tool is missing gets one line ("Decisions: not available from this Quiver connector.") and the brief continues. A call that fails twice gets the same treatment, with the error named.
2. **Due.** Overdue first, then due this week, then scheduled content. Each line: title, owner, due date, link. Cap at seven lines; past seven, show seven and "and <n> more in Quiver". Judgment: a task with no owner is listed with "no owner", because that is the line most likely to slip.
3. **Pending decisions.** Numbered D1, D2, in the order `list_decisions` returns them (oldest first). Each line: the question, the recommendation, the score when there is one. Then the count answered and waiting for the agent, when non-zero. The numbers here are the numbers `/artemis:decisions` uses in the same session.
4. **In review.** Title, type, how long in review, link. Cap at five.
5. **Context proposals.** Field, a one-line summary of the change, who proposed it (skill or person). Cap at five. Close with "Approve or reject them on the Context page in Quiver."
6. **Last agent runs.** One line per job from its last finding: job name, `headline` exactly as written (a count or a pass ratio), and `line`. Failed runs first, with `failed_step`. Then the week's cost from `spend`. When there is no run state (no agent connected, `list_jobs` missing or returning no jobs, and no runs), print exactly "No agent runs in this workspace."; never "no failed runs" in its place. When a finding lists `noted` metrics outside their usual range, add them under the job, one per line, with value and delta.
7. **Empty sections.** Always print all five sections, in order, every run, including a session-start run where everything is empty. A section with nothing in it is its heading and one line saying "none": "Due: none.", "Pending decisions: none.", "In review: none.", "Context proposals: none.", and for runs either the last findings or "No agent runs in this workspace." The silent rule (conventions section 7) does not apply to the brief: it is not a recurring skill with a threshold, and an empty brief is still five lines a person reads.
8. **Close.** One line naming the next command: `/artemis:decisions` when anything is pending, otherwise nothing. No suggestions beyond that.

## Output

- **Deliverable.** The brief, printed in the session, following `references/brief-template.md`, every section in order and within its word range. Match the specificity of `references/example-lintwell.md`, not its counts.
- **Becomes.** Nothing. The brief writes no Quiver object.
- **Score.** None. `artemis-output-type` is `none`.
- **Shape when empty.** Five headed sections, each with one "none" line, then no closing line.
- **Ends with.** No decision. It ends with the closing line from step 8. Answering decisions happens in `/artemis:decisions`.

## Pitfalls

- Reordering the sections. The order is fixed: due, pending decisions, in review, context proposals, last agent runs.
- Printing `brief: nothing new (threshold 0).` or any one-line silent output. The brief always prints its five sections, each saying "none" when empty.
- Answering or acting on a decision from the brief. The brief only shows them.
- Treating an `unavailable` list from `get_this_week` as nothing due.
- Summarising the agent's findings into a verdict. Quote `headline` and `line` as the agent wrote them.
- Padding: greetings, a summary paragraph, advice on what to do first.
- Reading context fields "to add colour". The brief reads none.

## Related

- `artemis:decisions`: answer the pending decisions shown here and carry out each yes.
- `artemis:context-proposal`: propose a context change.
- `artemis:context-health`: when the proposals list is long or contradictory.
- `artemis:onboarding`: when Quiver isn't connected or context is empty.
