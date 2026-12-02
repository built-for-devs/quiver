---
name: decisions
description: "When the person wants to see and answer pending decisions, and have each yes carried out in the session. Takes answers in plain words. Also use when they say \"show my decisions\", \"yes to 1 and 3\", \"all as recommended\", \"no to 2\", \"approve the changelog post\", \"go with option B\" or \"what's waiting on me\". For the session overview, see brief."
metadata:
  artemis-inputs: "answers in plain words (optional), mode (optional: digest)"
  artemis-reads: "none"
  artemis-pulls: "decisions"
  artemis-writes: "decision, run-state"
  artemis-adapters: "crm (optional), tracker (optional), email (optional), social (optional), publish (optional), repo (optional), community (optional), support (optional)"
  artemis-output-type: "none"
  artemis-public: "false"
  artemis-decision: "none"
---

# Decisions

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

This skill runs as the person, with their own Quiver key, so `answer_decision` is attributed to them. The rule that the agent cannot answer decisions does not apply here. It answers only the items the person answered, in their words, and carries out each yes through the skill named in that decision's `action`.

## Intake

1. **Connection.** `get_context`, reading no fields. Stop on the conventions errors.
2. **Lists.** `list_decisions(status: "pending")`. When the `decisions` tools don't exist, read the `## Decisions` blocks at the end of artifacts instead: `list_artifacts(status: "review")`, then `get_artifact` for each, and parse the D-lines. Say that answers can't be recorded in Quiver without the decisions tools, and that a yes is carried out in session only after the person confirms each one.
3. **Memory.** `recall(query: "answering and carrying out decisions", scope: "me")` and the same with `scope: "workspace"`, when the memory tools exist. Examples that apply: "never post on Fridays", "send me the PR link for every publish".
4. **Rubric.** None. This skill doesn't score; each decision carries the score its originating skill gave it.
5. **Questions.** None before showing the list. When the person's message already contains answers ("yes to 1 and 3"), show the list once with those answers marked and confirm before acting.

## Method

Method detail, including the answer grammar and carry-out by type, is in `references/method.md`.

1. **Show the list.** Numbered D1, D2 in the order `list_decisions` returns them, the same numbering `/artemis:brief` used in this session. Each line: type, question, recommendation and reason, score, evidence link, artifact link. For `pick_one`, list the options as a, b, c. Cap at ten; say how many more exist.
2. **Take answers in plain words.** Parse the person's reply into one answer per decision they named:
   - "yes to 1 and 3", "1 and 3 yes, 2 no" → `yes_no` answers.
   - "all as recommended" → each decision shown in this list gets its `recommend` value, including a recommended no. It never reaches past the list shown.
   - "3: b" or "go with the second subject line for 3" → a `pick_one` choice.
   - "4: the problem is the CLI flag rename" → an `answer` text.
   - "yes to 2 but cut the last paragraph" → `yes_with_changes` with the note.
   - Ambiguous ("yes", with several pending; "the first one" when two lists were shown) → ask which, in one line. Never guess.
3. **Never touch an unanswered item.** A decision the person did not name stays `pending`. Silence is not a no.
4. **Read back, then record.** Print one line per answer ("D1 yes, D3 no, D4 option b") and record each with `answer_decision(id, answer)`, where `answer` is `{ "choice": "yes" | "no" | "<option>", "text": "<free text>", "note": "<change note>" }` with only the keys that apply. Record all answers before carrying out any.
5. **Carry out, one at a time, in list order.** Never in parallel.
   - `yes_no` yes: load the skill named in `action.skill` and run its carry-out step with `action.params` and the decision id. That skill checks the decision is answered yes before it publishes, posts, sends, merges or contacts anyone. On success, `complete_decision(id, result_url)`. On failure, `complete_decision(id, error)` and create one `answer` decision describing the failure, with `action.skill` set to the same skill.
   - `yes_no` no: `complete_decision(id)` with no result.
   - `yes_no` yes whose `action.skill` is `decisions`: carry it out here per conventions section 9, "Decision actions". `handoff`: print `params.text` and `params.target_url`, wait for the person to say it's done and give the link, then `complete_decision(id, result_url)`. `set_status`: `update_artifact_status(params.artifact_id, params.status)`, then complete with the artifact URL. `adapter`: check that the workspace has an adapter for `params.adapter` (`get_integrations(category: params.adapter)`) and that `params.operation` is one that category implements in docs/ADAPTERS.md; then call that one operation with `params.payload` (once per item when it is an array) exactly as the decision's summary shows it, never adding, dropping or rewriting a field. When `params.seen` is present, then call `mark_seen(params.seen.source, <the keys of the items whose call succeeded>)`. Complete with the URL the adapter returns; for an operation that returns an id and no URL (`transactional` returns `message_id`), `complete_decision(id, result_url: <the decision's artifact_url>, note: "<operation> <id>")`, or with no `result_url` when the decision has no `artifact_url`. `result_url` is only ever a URL an adapter or Quiver returned; never build or guess one. A payload that differs from the summary, an unknown operation or a missing `payload`: `complete_decision(id, error: "<what is wrong>")` and call nothing. Any other mode: `complete_decision(id, error: "unknown action mode <mode>")`.
   - `pick_one`: run the originating skill (`action.skill`) with the chosen option as input. Complete with the URL of what it produced.
   - `answer`: run the originating skill with the text as input. Complete with the URL of what it produced, or with no result when the skill's next run is scheduled in the agent.
   - `yes_with_changes`: run the originating skill with the note. It redrafts and raises a new decision. Complete the original with the new decision's id in the result.
6. **Missing adapter.** When the action needs an adapter the session doesn't have (for example `social` for a post), the answer stays recorded and the decision stays `answered`, not completed. Say in one line which adapter would let the session carry it out, and that the agent's carry-out picks up answered decisions when the agent runs for this workspace.
7. **Rate limits.** On a 429 or a documented limit, stop carrying out that connector's decisions, leave them `answered`, and report the reset time when the tool gives one. Continue with decisions that use other connectors.
8. **Report.** Print the results table from the template.

Working preferences the person states while answering ("always show me the diff before a publish") go to `remember(fact, scope: "me", source: "artemis:decisions")`.

## Scheduled digest

A scheduled run (`get_skill` with `host: "scheduled"`, see `schedule.md`) or any unattended run with `mode: digest` is a digest, not a session. It answers nothing and carries nothing out, because no person is there to give an answer.

1. `list_decisions(status: "pending")` and `list_decisions(status: "answered")`. Answered decisions are the ones a person said yes or no to that no carry-out has completed.
2. Build two lists in the template's list format: **Waiting on you** (pending, at most ten, then "and <n> more") and **Answered, waiting for carry-out** (at most ten, then "and <n> more"), each line with the question, the recommendation, the score and the link Quiver returned.
3. When both lists are empty, the whole output is `decisions: nothing new (threshold 1 decision waiting).`
4. Otherwise print both lists and finish with `run_finished(run_id, "ok", summary)` when there is a `run_id` (conventions section 11b), the two lists as the summary, so the run record and the notification webhook carry them. End with one line: "Answer these on Quiver's Decisions page, or say \"carry out my decisions\" in a Claude conversation."

## Output

- **Deliverable.** The decision list and the results table, printed in the session, following `references/decisions-session-template.md`. Match the specificity of `references/example-brackish.md`, not its decisions or counts.
- **Becomes.** Answers recorded with `answer_decision`; completed decisions with `complete_decision(id, result_url | error)`; one `answer` decision per failed carry-out via `create_decision`. No artifact.
- **Score.** None. `artemis-output-type` is `none`.
- **Ends with.** No new decision on success. The run ends with the results table: each answered decision, what was done, the result URL or error, and anything left `answered` with the reason.

## Pitfalls

- Answering a decision the person didn't name, including through "all as recommended" reaching items not shown.
- Carrying out an action before recording the answer.
- Running carry-outs in parallel, or retrying past a rate limit.
- Publishing directly instead of through the skill in `action.skill`.
- Changing an `adapter` payload at carry-out: filling a blank, fixing a typo, adding a recipient. The yes covers the payload shown and nothing else.
- Completing a decision whose carry-out didn't happen because an adapter is missing.
- Treating a comment or question about a decision as an answer. A question gets an answer; the decision stays pending.

## Related

- `artemis:brief`: the overview that numbers the decisions this skill answers.
- `artemis:content-publish`, `artemis:social-publish`, `artemis:feedback-route`: the skills most `yes_no` actions name.
- `artemis:context-proposal`: carries out a yes on an agent-raised context change.
- `artemis:rubric`: when a decision asks for a rubric to be confirmed.
