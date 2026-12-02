---
name: strategy
description: "When the person wants objectives, measures and bets set for a period, shaped by the company's stage, plus the playbook of evergreen tactics beside them. Also use when they say 'marketing strategy', 'OKRs', 'what should we focus on', 'set our measures', 'plan for next quarter', 'what are we betting on', or, casually, 'we need a plan, we're a small team'. For one campaign, see marketing-plan or launch. For a new hire's first 90 days, see plan-30-60-90."
metadata:
  artemis-inputs: "objectives (optional), company stage, audience"
  artemis-reads: "positioning, audience, messaging, competitors, proof, hypotheses, learnings"
  artemis-pulls: "research, competitors, performance, campaigns"
  artemis-writes: "artifact, context-proposal, task, decision"
  artemis-adapters: "analytics (optional)"
  artemis-output-type: "strategy, strategy-playbook"
  artemis-public: "false"
  artemis-decision: "yes_no"
---

# Strategy

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

Strategy here is a short document that names the objectives, the measures that say whether they were met, the bets that will move those measures, and what the team is not doing. It is shaped by the company's stage, because each stage fails in a different way. Beside it sits the playbook: tactics that stay true across periods, by journey stage. Other skills read the strategy: `daily-review` and `weekly-report` read its measures, `leadership-report` reports against them.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, `productCategory`, `businessModel`, the audience entry, `messagingPillars`, `competitiveLandscape`, `proofPoints`, `activeHypotheses`, `learnings`. If `learnings` is absent, say so and continue.
2. **Lists.** `list_research_entries` for the last period's themes; `list_competitors`; `get_performance_log` for what past work produced; `list_campaigns` for what is running; `list_artifacts` filtered to the tag `strategy` for the previous strategy and its measures; `get_metrics` for baselines and the slugs already recorded.
3. **Adapter.** The workspace's `analytics` adapter (optional): baselines for any measure `get_metrics` does not hold. Without it, baselines come from the metrics already recorded and the performance log, and a measure with neither says "baseline to establish" in the output's coverage line.
4. **Memory.** `recall(query: <the task>, scope: "me")` and `recall(query: <the task>, scope: "workspace")` when the memory tools exist.
5. **Rubrics.** `get_rubric(output_type: "strategy")` and `get_rubric(output_type: "strategy-playbook")`; else offer `references/strategy-rubric.md` or `references/strategy-playbook-rubric.md` (conventions, section 5).
6. **Questions.** Ask only what Quiver does not answer: the company stage (pre-PMF, Series A, Series B+, enterprise), the period the strategy covers, the team's capacity in people and hours, and any objective the person has already set. Confirm everything else in one line: "Context says the audience is backend leads at Series A companies and last period's strategy set three measures. Still right?"

## Method

Load `references/method.md` for the stage failure modes, the objective format and the playbook rules.

1. **Read the state.** Summarise facts only: the previous strategy's measures against what happened, the active hypotheses, the learnings, the performance log. A previous measure with no result is listed as unmeasured, not as missed.
2. **Name the stage and its failure mode.** Use the table in `references/method.md`. The strategy states which failure mode is the biggest risk for this workspace, with the evidence from step 1, and at least one bet addresses it. If the person's stage disagrees with the evidence (for example, "Series B" with no repeatable channel), say so in one line and ask which to plan for.
3. **Write one to three objectives.** Each is a result for the business in the audience's terms, not an activity. Under each, two to four key results: the measure, its metric slug, the baseline, the target, the source and the owner. Targets are the person's. When the person has none, propose one with reasoning from the metric's own history (its last eight points), labelled "proposed". A measure with no baseline reads "baseline to establish", and its target is "set after the first reading".
4. **Pick the bets.** Three to five. Each is a hypothesis: if we do X for audience Y, measure Z moves by W. It is tied to one key result, has an owner, a cost in hours or money, and a kill criterion: the reading that stops the bet. At most two bets are new; the rest continue or adjust earlier ones. Bets that cost money are marked "needs approval".
5. **Write what the team is not doing.** Every considered and rejected option with the reason (capacity, stage, no evidence). Include channels the competitors use that this team skips.
6. **Set the review rhythm.** Which skill reports which measure, and where: `daily-review` against each metric's usual range, `weekly-report` against the key results, `leadership-report` against the objectives.
7. **Write the playbook** as its own artifact, following `references/strategy-playbook-template.md` and the rules in `references/method.md`: tactics by journey stage, each with the condition for using it and the skill that does it. Evergreen means no dates, no campaign names and no numbers that belong to this period.
8. **Propose context.** The bets become hypotheses in `activeHypotheses`. In a session: `get_context` again, then `propose_context_update` with the complete proposed value, no repeats of existing items, and a rationale that cites the research entries and metrics. In the agent, which cannot propose: `save_research_entry` with the proposed wording, titled `Context proposal: <field>` (research entries have no tags), and the decision below carries it. The measures live in the strategy artifact; the artifact is where `weekly-report` finds them.
9. **Score and decide.**

## Output

- **Deliverables.** Two artifacts, each with its own template, every section in order and within its word range: the strategy follows `references/strategy-template.md` and the playbook follows `references/strategy-playbook-template.md`. Match the specificity of `references/example-fieldnote.md` (strategy) and `references/example-fieldnote-playbook.md` (playbook), not their lengths, measures or numbers.
- **Becomes.** Two artifacts, each with its own output type so Quiver checks it against its own template: `save_artifact(type: "other", title: "Strategy: <subject> <YYYY-MM-DD>", output_type: "strategy", skill_used: "artemis:strategy", tags: ["artemis", "strategy", "<audience slug>"])` and `save_artifact(type: "other", title: "Playbook: <subject> <YYYY-MM-DD>", output_type: "strategy-playbook", skill_used: "artemis:strategy", tags: ["artemis", "playbook", "<audience slug>"])`. A same-day rerun uses `update_artifact` on each, for the strategy with `output_type: "strategy"` and for the playbook with `output_type: "strategy-playbook"`. A context proposal as in method step 8.
- **Score.** The strategy against the `strategy` rubric and the playbook against the `strategy-playbook` rubric, each routed by conventions section 6. An artifact below its `low` line, the strategy or the playbook alone, is redrafted once against its lowest dimensions and rescored; the other is left as it is. After that the conventions section 6 score decision applies to the pair, and it is the adopt decision below.
- **Ends with.** One `yes_no` decision: "Adopt this strategy as drafted and propose the bets to context?", with the score (the lower of the strategy and playbook scores, out of 10, after any redraft), a reason that names the weaker artifact and its biggest gap, and the evidence link (the metric or research entry behind the main objective). Action: `{ "skill": "strategy", "params": { "mode": "adopt", "artifact_id": "<strategy artifact id>" } }`.

### Adopt mode

Runs only on a decision answered yes. In a session, call `propose_context_update` as in step 8 if it was not made. `create_task` for the first step of each bet, with the named owner and a date the person confirmed. `complete_decision(id, result_url)` with the strategy artifact URL, or `complete_decision(id, error)`.

## Pitfalls

- Objectives that are activities ("publish more").
- Targets invented to look ambitious. Use the person's, or label a proposal and show its basis.
- More than five bets for a small team.
- A strategy that ignores the stage's failure mode.
- Measures with no slug or source, which `daily-review` cannot read.
- A playbook full of this period's campaigns.
- Copying a competitor's channels without an audience reason.

## Related

- `artemis:daily-review`: reads each measure against its usual range.
- `artemis:weekly-report`: reports the key results every week.
- `artemis:leadership-report`: reports the objectives monthly and quarterly.
- `artemis:plan-30-60-90`: a new lead's plan, drawn from this strategy.
- `artemis:budget-proposal`: the case for spend, drawn from results.
- `artemis:revops`: when the measures need CRM definitions.
