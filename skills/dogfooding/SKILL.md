---
name: dogfooding
description: "When the person wants the team to use its own product on real work and turn the friction and findings into feedback: a plan for what to use it for, a friction log, and a report that checks each finding against the tracker. Also use when they say 'dogfood the new release', 'friction log', 'we should use our own product for this', 'internal test of the quickstart', 'what's broken when we use it ourselves', or the casual 'the team is using our cli for the launch week, capture what breaks'. For outside developers, see developer-evaluation. For routing a finding into a ticket, see feedback-route."
metadata:
  artemis-inputs: "product area, who is dogfooding, real work they will do, period"
  artemis-reads: "positioning, audience, hypotheses"
  artemis-pulls: "research"
  artemis-writes: "artifact, research, task"
  artemis-adapters: "tracker"
  artemis-output-type: "dogfooding-report"
  artemis-public: "false"
  artemis-decision: "none"
---

# Dogfooding

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, the audience entry (`audiences.<slug>`, else `icpDefinition`) so friction is judged as the audience would meet it, and `activeHypotheses`.
2. **Lists.** `list_research_entries(source_type: "other", limit: 100)` filtered to titles starting `Dogfooding:` for earlier dogfooding entries, and `list_research_entries(product_signal: true, limit: 200)` (paged as conventions section 13 says: repeat with `limit` doubled while a call returns exactly `limit` rows), keeping the feedback records (entries whose `productNote` starts with `feedback;`, the line defined in `feedback-capture`, `references/method.md`) for audience complaints that overlap. `list_artifacts` for a "Dogfooding report" on the same product area.
3. **Memory.** `recall(query: "dogfooding", scope: "me")` and `recall(query: "dogfooding", scope: "workspace")` when the memory tools exist.
4. **Rubric.** Look up the workspace rubric for `dogfooding-report` (conventions, section 5). When there is none, offer the shipped one in `references/dogfooding-report-rubric.md`.
5. **Tracker.** This skill needs the workspace's `tracker` adapter (Linear, GitHub Issues or Jira) to find issues that already exist and their status. When none is connected, stop at the step that needs it: "This step needs tracker (Linear, GitHub Issues or Jira). Connect one and run again." The plan and the friction log can still be written; the report cannot be finished.
6. **Mode.** Plan (before the team starts) or report (friction log exists). A friction log pasted in means report mode.
7. **Questions.** Ask only what Quiver doesn't answer: the product area, who is dogfooding, the real work they will do, and the period. Confirm the audience in one line.

## Method

Load `references/method.md` for the friction log format, the severity scale and the dedupe rules.

**Plan mode**

1. **Pick real work.** Work the team must do anyway: ship the launch post with the product's own tool, debug a real incident with its logs, onboard the new hire through the quickstart. A staged exercise is not dogfooding; say so and ask for a real task.
2. **Pick the persona.** Assign each person the audience profile they will use the product as, and name where they differ (a team member knows internals the audience doesn't). Instruct them to log every time they use knowledge the audience would not have.
3. **Write the friction log rules.** One line per event, written at the moment: where, what they tried, what happened, what they did instead, severity. No fixing in the log.
4. **Set the period and the check-in.** A fixed number of working days and one short review at the end. Name the owner who collects the logs.

**Report mode**

5. **Normalise the log.** One row per event: person, journey stage, area, what happened, workaround, severity, time lost when stated.
6. **Dedupe against the tracker.** For each event, use the `tracker` adapter to find an existing issue. Record the issue, its status and its age. An event matching an open issue strengthens that issue; one matching a closed issue is a regression candidate; one matching nothing is new.
7. **Cluster by cause.** Group events by cause, not by who logged them. Two people hitting the same cause is one finding with two occurrences.
8. **Severity and stage.** Blocked, slowed, annoyed; journey stage per finding. Order by severity, then occurrences, then time lost.
9. **Mark insider knowledge.** Any finding where the person used knowledge the audience wouldn't have is reported as `insider workaround`; these are usually the most important documentation gaps.
10. **Turn into feedback.** `save_research_entry(title: "Dogfooding: <area> <YYYY-MM-DD>", source_type: "other", raw_notes: <the findings>, product_signal: true, product_note: "dogfooding; <n> new findings; area: <area slug>")`. Research entries have no tags; the title prefix finds it. The `product_note` does not start with `feedback;`, so feedback skills do not count the team's own use as developer voices. `create_task` for each new finding, with the evidence and the tracker match, ready for `feedback-route`. This skill never files in the tracker; it reads it.
11. **Check hypotheses.** Mark any `activeHypotheses` touched by the findings.

## Output

- **Deliverable.** Follows `references/dogfooding-report-template.md`, every section in order and within its word range. Match the specificity of `references/example-hollowpath.md`, not its lengths or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Dogfooding report: <area> <YYYY-MM-DD>", skill_used: "artemis:dogfooding", tags: ["artemis", "dogfooding", "<audience slug>"])`; one research entry; one task per new finding.
- **Score.** Against the rubric, routed by conventions section 6.
- **Ends with.** No decision. The run ends with the artifact link, the coverage line (log events read, tracker queried or not), the score, and the number of new findings.

## Pitfalls

- Logging after the fact, from memory, which drops the small frictions.
- Staged tasks that nobody needed done.
- Fixing a problem silently instead of logging it.
- Treating team members as the audience without marking insider knowledge.
- Filing duplicates because the tracker was not searched.
- A report that ranks by who complained loudest.

## Related

- `artemis:developer-evaluation`: outside developers on the same questions.
- `artemis:feedback-route`: turn a finding into a ticket on a yes.
- `artemis:feedback-trends`: themes across dogfooding and other feedback.
- `artemis:research-ingest`: file raw notes from the team.
