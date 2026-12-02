---
name: context-health
description: "When the person wants to find contradictions, stale facts, duplicates and unfiled research across Quiver context, memory and artifacts, and get fixes proposed. Also use when they say \"is our context still right\", \"clean up quiver\", \"our context is a mess\", \"what's out of date\", \"check for contradictions\" or \"too many proposals\". Runs on demand or on a schedule in the agent. For one known change, see context-proposal; for memory alone, see memory."
metadata:
  artemis-inputs: "stores to check (optional: context, memory, artifacts, research; default all)"
  artemis-reads: "positioning, audience, messaging, competitors, voice, proof, hypotheses, objections, switchingDynamics, learnings, aiVisibility"
  artemis-pulls: "context-history, proposals, memories, artifacts, research, quotes, competitors, rubrics, sessions"
  artemis-writes: "artifact, context-proposal, research, task, decision"
  artemis-adapters: "none"
  artemis-output-type: "context-health-report"
  artemis-public: "false"
  artemis-decision: "per-item yes_no"
---

# Context health

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

Context health reads the three places a workspace keeps what it knows (context, memory, artifacts, with research as the evidence behind them), finds four kinds of problem, and routes one fix per finding. It changes nothing directly: context fixes become proposals, everything else becomes a decision or a task.

## Intake

1. **Context.** `get_context`, reading every field in `artemis-reads` (this skill is the one that checks them all). `get_context_history(limit: 10)` for when each field last changed.
2. **Lists.**
   - `list_proposals(status: "pending")` and `list_proposals(status: "rejected")`.
   - `list_memories(scope: "workspace")` and `list_memories(scope: "me")`, when the memory tools exist.
   - `list_artifacts(status: "live")`, `list_artifacts(status: "approved")` and `list_artifacts(type: "rubric")`, with `get_artifact` only for artifacts a check needs to read in full.
   - `list_research_entries(limit: 50)` and `list_quotes`.
   - `list_competitors`.
   - `list_sessions(mode: "feedback")`, with `get_session` only for sessions whose title names a customer or a call.
3. **Memory.** `recall(query: "context health review", scope: "me")` and the same with `scope: "workspace"`.
4. **Rubric.** Look up the workspace rubric for `context-health-report` (conventions section 5). When there is none, offer the shipped one in `references/context-health-report-rubric.md`.
5. **Questions.** None by default. When the person names one store ("just memory"), check only that one and say which were skipped.

## Method

The checks, their thresholds and the severity table are in `references/method.md`.

0. **Read every store before any conclusion.** Every call in Intake step 2 for each store in scope runs before a single check, and the coverage section lists each call with its count. Memory is read with `list_memories` for both scopes, never with `recall` alone (recall searches; it does not list). Context history is read with `get_context_history`. Feedback sessions are read with `list_sessions(mode: "feedback")`. A tool that is missing or fails twice is named in coverage as not read, and any check that depends on it is reported as "not run", never as "no finding". "Nothing new" is a conclusion only after all sixteen checks in `references/method.md` ran against stores that were read.
1. **Contradictions.** Two statements that can't both be true, within a store or across stores: `positioningStatement` against `icpDefinition` or the `audiences` map; a word in both `wordsToUse` and `wordsToAvoid`; `competitiveLandscape` against `list_competitors`; a live artifact claiming what `proofPoints` doesn't support or using a word in `wordsToAvoid`; a memory stating a product or audience fact that context contradicts; two memories saying opposite things; a workspace rubric's sure-no line banning a word in `wordsToUse`. Judgment: a difference in emphasis between two artifacts is not a contradiction; flag only statements a skill would act on differently.
2. **Stale facts.** A `proofPoints` item whose evidence is dated more than twelve months back; an `activeHypotheses` item at `testing` with no change in 90 days; a competitor in `competitiveLandscape` with no record in `list_competitors`; a live artifact written before the last change to the context field it quotes (by `get_context_history` date). Judgment: age alone is not staleness for `positioningStatement` or `brandVoice`; flag them only when newer research contradicts them.
3. **Duplicates.** List items in one field with the same meaning in different words; two live or approved artifacts of the same type with the same subject; two memories with the same meaning; two research entries from the same source and date. Keep the newer or the more complete; name which and why.
4. **Unfiled research.** A customer quote in an artifact or a feedback session with no research entry behind it; a research entry's quote that names a pain no `customerLanguage` item covers; a memory that reads as marketing truth (it belongs in context, by proposal). Judgment: the team's own words are never customer language.
5. **Rank.** Severity 3 (a skill would draft something wrong from it: contradictions in voice, vocabulary, proof or positioning; a live artifact with an unsupported claim), 2 (stale or duplicate context; marketing truth in memory), 1 (duplicate artifacts or research; unfiled research). Order the report by severity, then by store.
6. **Route one fix per finding.**
   - **Context.** Run `artemis:context-proposal` steps 1 to 7 in the session: smallest op, evidence cited, then `propose_context_update`. In the agent, follow that skill's agent path (research entry plus `yes_no` decision).
   - **Memory.** A `yes_no` decision per memory: "Forget memory <id>: '<fact>'?", with `action: { "skill": "memory", "params": { "memory_id": "<id>" } }`. Marketing truth in memory gets the context proposal first, then the forget decision.
   - **Duplicate artifacts.** A `yes_no` decision: "Archive '<title>' as a duplicate of '<title>'?", with `action: { "skill": "context-health", "params": { "op": "archive_artifact", "artifact_id": "<id>" } }`.
   - **Unfiled research.** A `yes_no` decision: "File the quote from <source> as a research entry?", with `action: { "skill": "context-health", "params": { "op": "save_research_entry", "title": "<title>", "source_type": "<type>", "raw_notes": "<the quote and where it appears>" } }`.
   - **Live artifact contradicting context.** `create_task`: "Revise '<title>' to match <field> (changed <date>)", dated within seven days, with the artifact link.
7. **Carry-out.** When `artemis:decisions` runs this skill with a decision answered yes, or the person names a decision answered yes, perform exactly the `op` in `action.params` (`archive_artifact(artifact_id)` or `save_research_entry(...)`), then always call `complete_decision`: `complete_decision({ "id": "<decision id>", "result_url": "<artifact or research entry URL>" })` on success, or `complete_decision({ "id": "<decision id>", "error": "<the error the op returned>" })` when the op fails or the decision or artifact can't be found. Reporting a failure only in the session text is not enough; the decision stays open until `complete_decision` records it. Nothing runs for a decision not answered yes.
8. **Silent rule, scheduled runs only.** In a scheduled agent run, when no finding reaches severity 2 after every check ran, the whole output is `context-health: nothing new (threshold 2).` and no artifact is saved. When the person runs the skill by hand, the silent rule does not apply: save the report with every section, the Counts table showing 0 where a check found nothing, the coverage section listing every store read, and the score, even when there are no findings. Severity 1 findings are listed in a scheduled run only when a severity 2 or 3 finding exists.

## Output

- **Deliverable.** A report following `references/context-health-report-template.md`, every section in order and within its word range. Match the specificity of `references/example-vanecrest.md`, not its findings or counts.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Context health: <YYYY-MM-DD>", content: <report>, skill_used: "artemis:context-health", tags: ["artemis", "context-health"])`; a same-day rerun uses `update_artifact`. Plus the context proposals, the per-item decisions via `create_decision` and the tasks via `create_task`.
- **Score.** Against the rubric, routed by conventions section 6. When the workspace has no `context-health-report` rubric (`get_rubric` errors or returns nothing), score against the shipped `references/context-health-report-rubric.md`, say so in the score line, and still print every dimension and the total.
- **Unattended runs (conventions 11a).** Never stop to ask which stores to check: check all four, state that as the assumption, and finish the report.
- **Ends with.** One `yes_no` decision per non-context fix (`per-item yes_no`), each phrased as above with the finding's evidence link. Context fixes end as pending proposals on the Context page in Quiver.

## Pitfalls

- Applying a fix directly: archiving, forgetting or filing without a decision answered yes.
- Rewriting context for style. A finding is a contradiction, a stale fact, a duplicate or unfiled evidence, nothing else.
- Proposing a correction where an add is right, or re-proposing something rejected without new evidence.
- Treating the team's own copy as customer language.
- Reading every artifact in full. List first; open only what a check needs.
- Concluding "nothing new" from `get_context` and a `recall` search. Every listed store is read with its list call first.
- Flagging age alone on positioning or voice.

## Related

- `artemis:context-proposal`: how each context fix is written and submitted.
- `artemis:memory`: carries out memory forgets.
- `artemis:decisions`: answers the per-item decisions and runs the carry-out.
- `artemis:research-ingest`: for a backlog of transcripts and documents missing from Quiver.
- `artemis:os-health`: the same kind of sweep for agent jobs and decision sources.
