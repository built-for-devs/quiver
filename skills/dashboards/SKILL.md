---
name: dashboards
description: "When the person wants dashboards defined for specific roles, with benchmarks and anomaly alerts, and built in the analytics tool where it allows. Also use when they say 'dashboard for the founder', 'marketing dashboard', 'what should we be watching', 'set up alerts on our numbers', 'KPI dashboard', or, casually, 'our dashboards are a mess'. For defining events, see tracking-plan. For the weekly numbers, see weekly-report."
metadata:
  artemis-inputs: "role (who reads the dashboard), audience (optional)"
  artemis-reads: "audience, hypotheses"
  artemis-pulls: "artifacts, metrics"
  artemis-writes: "artifact, task, decision"
  artemis-adapters: "analytics"
  artemis-output-type: "dashboard-spec"
  artemis-public: "true"
  artemis-decision: "yes_no"
---

# Dashboards

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

A dashboard is a set of answers to the questions one role asks on a rhythm. This skill defines each role's questions, turns each into a tile with an exact definition, sets benchmarks from the workspace's own history and strategy, and adds alerts only where an unusual reading calls for an action. It builds in the analytics tool only after a yes, and only where the tool allows it.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: the audience entry (`audiences.<slug>`, else `icpDefinition`) and `activeHypotheses`.
2. **Lists.** `list_artifacts` filtered to the tags `strategy`, `tracking-plan` and `journey-metrics` for the measures, events and stage definitions; `get_metrics(source, metric, since)` for the last nine weeks of each candidate measure and the slugs recorded.
3. **Adapter.** The workspace's `analytics` adapter: query events, funnel, page results by UTM. The tool's existing dashboards are listed when the connected tool exposes them. If the adapter is not connected, stop at step 3 of the method with: "This step needs analytics (PostHog, GA4 or Plausible). Connect one and run again."
4. **Memory.** `recall(query: <the task>, scope: "me")` and `recall(query: <the task>, scope: "workspace")` when the memory tools exist.
5. **Rubric.** `get_rubric(output_type: "dashboard-spec")`; else offer `references/dashboard-spec-rubric.md` (conventions, section 5).
6. **Questions.** Ask only what Quiver does not answer: which roles exist and who holds each, how often each role looks (the cadence), and who is notified for alerts. Confirm measures from the strategy in one line: "The strategy sets two key results. Use them as the founder's top tiles?"

## Method

Load `references/method.md` for the tile format, benchmark rules, alert rules and build checks.

1. **List the roles and their questions.** For each role the person names (for example founder, marketing lead, content, DevRel, growth, partnerships), three to five questions they ask on a cadence, in their words. A role with no holder is skipped and listed as skipped.
2. **Turn each question into a tile.** One tile answers one question. Eight tiles at most per dashboard. A tile has a metric slug, a definition (event, filter, aggregation, window), a source, a chart type and a benchmark. A question with no event behind it becomes "needs tracking" and is handed to `tracking-plan`; it is not drawn from a guess.
3. **Check what can be built where.** Analytics-tool data can be charted in the analytics tool. Numbers from other sources (search console, CRM, social, visibility) are recorded in Quiver and appear on Quiver's Analytics page. Mark each tile with where it lives.
4. **Set benchmarks.** Three kinds, each labelled: the metric's own usual range (the middle six of its last eight readings), the strategy's target for it, and an external benchmark only when the person supplies a source and its date. Without a source the cell reads "no external benchmark". Never write an industry figure from memory.
5. **Choose alerts.** An alert exists only for a measure with an owner and a named action. Condition: the reading falls outside its usual range, or crosses the strategy's target, at the reading's cadence. At most five alerts per role. Each names who is notified and through which channel (the workspace's notification webhook, or the analytics tool's own alert).
6. **Plan the build.** For each dashboard, say whether the connected analytics tool can create it and its alerts. Where it cannot, the spec stands as the build instructions and each dashboard gets a task for its owner on a yes.
7. **Score and decide.**

## Output

- **Deliverable.** Follows `references/dashboard-spec-template.md`, every section in order and within its word range. Match the specificity of `references/example-gantry.md`, not its lengths, roles or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Dashboard spec: <role or set> <YYYY-MM-DD>", skill_used: "artemis:dashboards", tags: ["artemis", "dashboards", "<audience slug>"])`. A same-day rerun uses `update_artifact`.
- **Score.** Against the rubric, routed by conventions section 6.
- **Ends with.** One `yes_no` decision: "Build these <n> dashboards and <m> alerts in <analytics tool>?", with the score, the biggest reason and the evidence link (the strategy artifact whose measures they show). Action: `{ "skill": "dashboards", "params": { "mode": "build", "artifact_id": "<id>" } }`.

### Build mode

Runs only on a decision answered yes. Using the workspace's `analytics` adapter, create each dashboard in the spec as a new dashboard named `Artemis: <role>`, with its tiles and alerts, to the definitions in the artifact. Never edit or delete an existing dashboard. For each dashboard the tool cannot create, `create_task` for its owner with the spec section. Then `complete_decision(id, result_url)` with the first dashboard's URL, or the artifact URL when nothing could be built, or `complete_decision(id, error)` naming what failed. The run lists what was built and what became a task.

## Pitfalls

- Dashboards with twenty tiles that no question needs.
- Tiles drawn from events that do not exist.
- Industry benchmarks written from memory.
- Alerts with no owner, which become noise.
- Putting search console or CRM numbers in the analytics tool's dashboard as if it held them.
- Overwriting someone's existing dashboard.

## Related

- `artemis:strategy`: sets the measures the top tiles show.
- `artemis:tracking-plan`: adds the events a "needs tracking" tile requires.
- `artemis:journey-metrics`: supplies stage definitions and slugs.
- `artemis:daily-review`: records the readings the Analytics page shows.
- `artemis:weekly-report`: the same measures in a weekly scorecard.
- `artemis:decisions`: carries out the build on a yes.
