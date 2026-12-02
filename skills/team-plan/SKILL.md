---
name: team-plan
description: "When the person wants a plan for the marketing and developer relations team: who covers each of the five pillars (community, education, feedback, GTM, partnerships), when a pillar needs its own specialist, and how to hire for range. Also use when they say 'team plan', 'who should we hire next', 'do we need a community manager', 'how should the team be structured', 'pillar coverage', 'headcount plan', or, casually, 'what role should we hire first'. For one role's description, see job-post. For a new hire's plan, see plan-30-60-90."
metadata:
  artemis-inputs: "headcount or budget limit, current people and time per pillar (estimates from the person), company stage"
  artemis-reads: "positioning, audience, hypotheses, voice"
  artemis-pulls: "strategy, team reference, vendors, budget, metrics, tasks, research"
  artemis-writes: "artifact, decision"
  artemis-adapters: "none"
  artemis-output-type: "team-plan"
  artemis-public: "false"
  artemis-decision: "yes_no"
---

# Team plan

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

A team plan shows how the five pillars (community, education, feedback, GTM, partnerships) are covered by the people, contractors and agencies the workspace has, where coverage is thin, when a pillar needs a specialist, and which hire gives the most range. It ranks hires with stated reasons and records the options it skipped.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, the audience entries, `activeHypotheses`, `brandVoice`, `wordsToAvoid`.
2. **Lists.** `list_artifacts` filtered to the tags `strategy` (measures and bets), `team-reference` (people), `vendor-tracker` (agencies, contractors), `budget` (spend by category) and `team-plan` (the previous plan); `get_metrics(source, metric, since)` for the strategy measures; `list_tasks` for open work with and without owners; `list_research_entries` for feedback volume.
3. **Adapters.** None.
4. **Memory.** `recall(query: <the task>, scope: "me")` and `recall(query: <the task>, scope: "workspace")` when the memory tools exist.
5. **Rubric.** `get_rubric(output_type: "team-plan")`; else offer `references/team-plan-rubric.md` (conventions, section 5).
6. **Questions.** Time per person per pillar is an estimate only the person has: ask for it as a table of people against pillars, in percentages of a working week, once. Headcount or budget limits, once. Confirm the company stage and the strategy's bets in one line. Everything else comes from Quiver.

## Method

Load `references/method.md` for the pillar definitions, the demand estimate, the specialise triggers and the range rule.

1. **Define each pillar's demand.** For each pillar, list the strategy bets and measures that need it and the open tasks that belong to it. Convert to a demand in percent of one person's week using the table in `references/method.md`; every conversion is labelled an estimate, with who gave it.
2. **Map current coverage.** People and contractors per pillar, with their share of the week (from the person) and their track record on the pillar's measures (from metrics). An agency or contractor counts at the share of work the register's scope covers.
3. **Find the gaps.** Coverage minus demand per pillar. A pillar with demand above coverage by more than 0.2 of a person is "short". A pillar covered by one person with the single owner also holding another pillar's measure is "single point".
4. **Apply the specialise triggers.** A pillar needs its own specialist when it meets at least two of the triggers in `references/method.md`: demand over 0.6 of a person for two measurement periods, an owned measure outside its usual range in the wrong direction for two periods with no time cited as the cause, a function that now needs a skill the team lacks (moderation, technical writing at depth), or a handoff between two people that takes more than a week on average. Otherwise a generalist covers it.
5. **Rank the hires.** Apply the range rule: the first hire is the generalist who can work at a competent level in at least three pillars and lead in one, placed on the short pillar with the most strategy weight. The second hire specialises in the pillar with the most triggers met. For each candidate hire, a ranked row: role, pillars, why now, what it frees, the measure it serves, cost range if the person supplied one, and the option it was chosen over.
6. **Record the skipped options.** At least two options not chosen, each with the reason: use an agency for the gap, extend the contractor, train an existing person, do nothing.
7. **Sequence by dependency, not date.** State what must be true before a hire makes sense (for example, "the quickstart has an owner"), not when.
8. **Write, score, save.** Fill `references/team-plan-template.md`, score against the rubric, save.
9. **Raise the decision.** One `yes_no`.

## Output

- **Deliverable.** Follows `references/team-plan-template.md`, every section in order and within its word range. Match the specificity of `references/example-kestrel-forge.md`, not its lengths, pillars or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Team plan: <period or stage>", skill_used: "artemis:team-plan", tags: ["artemis", "team-plan"])`. A same-day rerun uses `update_artifact`.
- **Score.** Against the rubric, routed by conventions section 6.
- **Ends with.** One `yes_no` decision created with `create_decision`: "Adopt the team plan as drafted, with <first role> as the first hire?", with `recommend`, the score, the biggest reason, `evidence_url` set to the Strategy artifact, and `action: { "skill": "team-plan", "params": { "artifact_id": "<id>", "mark": "approved" } }`. A yes sets the artifact's status to approved with `update_artifact_status` and creates one `create_task` for the owner to run `artemis:job-post` for the first role.

## Pitfalls

- Treating estimates of time per pillar as measurements. They carry the name of whoever gave them.
- Hiring a specialist for a pillar with demand under 0.6 of a person and fewer than two triggers.
- A plan that names only roles and not what each frees or which measure it serves.
- Listing only the chosen option. The skipped ones with reasons are part of the plan.
- Counting an agency's retainer as a person without checking its scope.
- Writing dates. The plan states conditions.

## Related

- `artemis:job-post`: writes the post for the first role.
- `artemis:plan-30-60-90`: what the hire does on arrival.
- `artemis:team-reference`: current people and owners.
- `artemis:vendor-tracker`: agencies and contractors counted as coverage.
- `artemis:budget-proposal`: where the cost of a hire is argued.
- `artemis:strategy`: the bets that set demand.
