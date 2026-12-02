---
name: plan-30-60-90
description: "When the person wants a 30/60/90/365-day plan for a new marketing or developer relations lead or hire, built from the strategy: what they learn, change, own and deliver at each mark. Also use when they say '30 60 90 plan', 'plan for the new head of marketing', 'first year plan for the hire', 'what should Priya do in her first 90 days', 'ramp plan', or, casually, 'make a plan for the new person'. For the setup guide, see teammate-onboarding. For the role description, see job-post."
metadata:
  artemis-inputs: "person or role, start date, manager, scope (lead or individual contributor)"
  artemis-reads: "positioning, audience, hypotheses, learnings, voice"
  artemis-pulls: "strategy, team reference, team plan, vendors, budget, weekly report, decisions, research"
  artemis-writes: "artifact, decision"
  artemis-adapters: "none"
  artemis-output-type: "plan-30-60-90"
  artemis-public: "false"
  artemis-decision: "yes_no"
---

# Plan 30/60/90

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

The plan gives a new lead or hire four marks: 30, 60, 90 and 365 days. At each mark it says what they will have learned, changed, owned and delivered, in terms of the strategy's measures and bets. Targets come from the Strategy artifact; the first 30 days hold no targets, because the person is learning.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, the audience entries, `activeHypotheses`, `learnings`, `brandVoice`, `wordsToAvoid`.
2. **Lists.** `list_artifacts` filtered to the tags `strategy` (objectives, measures, bets), `team-reference` (people and reviewers), `team-plan` (the pillar and gap), `budget` and `vendor-tracker` (what the person inherits), and the latest `weekly-report`; `list_decisions(since)` for the last 30 days; `list_research_entries` for what customers say; `list_tasks` for work without an owner.
3. **Adapters.** None.
4. **Memory.** `recall(query: <the task>, scope: "me")` and `recall(query: <the task>, scope: "workspace")` when the memory tools exist.
5. **Rubric.** `get_rubric(output_type: "plan-30-60-90")`; else offer `references/plan-30-60-90-rubric.md` (conventions, section 5).
6. **Questions.** Person or role, scope (lead or individual contributor) and manager, if not given. Confirm the pillar from the team plan in one line. Ask whether the person inherits vendors, a budget or direct reports only if the register, budget report and team reference do not show it.

## Method

Load `references/method.md` for what each mark holds, the target rule and the week-by-week check-in format.

1. **Read the situation.** From the Strategy artifact and the latest weekly report: the measures the role touches, their readings and usual ranges; the bets; what the team learned recently. State the situation in six lines at most, each with a link.
2. **List what is inherited.** Vendors and budget lines the person takes over (from the register and the budget report), open tasks with no owner in their pillar, people who report to them, pending decisions in their area.
3. **Write the first 30 days: learn.** Reading and listening, not changes. A list of people to meet with a question for each, systems to get access to, the artifacts to read, five customer or developer conversations or research entries to review, and one written summary of what they found, due to the manager at day 30. No targets.
4. **Write days 31 to 60: change one thing.** One small change per pillar they own, each tied to a measure and a hypothesis from the learnings, each with a reviewer. Include the decisions they will answer. Targets only for the change's own output (for example, "one page updated"), not for the measure.
5. **Write days 61 to 90: own a result.** One measure they own end to end, its starting reading, the usual range and the target the Strategy artifact holds, or "target set with the manager at day 45" if it holds none. The first report in their own words.
6. **Write the 365-day view.** Three outcomes tied to the strategy's objectives, with the measure and the reading it starts from. Where a measure has no target, say so. Include what the person hands off by then, and what they have taught someone else.
7. **Set check-ins.** A weekly one-to-one with the manager, a 30, 60 and 90 day review with a named reviewer, and what each review reads (the artifact, the weekly report). The reviews check the plan's own items, not performance in general.
8. **Say what could stop it.** At most four risks: missing access, an inherited vendor past notice, a measure with no tracking, an owner who has left. From records only.
9. **Write, score, save.** Fill `references/plan-30-60-90-template.md`, score against the rubric, save.
10. **Raise the decision.** One `yes_no`.

## Output

- **Deliverable.** Follows `references/plan-30-60-90-template.md`, every section in order and within its word range. Match the specificity of `references/example-ravenmoor.md`, not its lengths, measures or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "30/60/90 plan: <person or role>", skill_used: "artemis:plan-30-60-90", tags: ["artemis", "plan-30-60-90", "<pillar>"])`. A same-day rerun uses `update_artifact`.
- **Score.** Against the rubric, routed by conventions section 6.
- **Ends with.** One `yes_no` decision created with `create_decision`: "Share the 30/60/90 plan with <person> as drafted?", with `recommend`, the score, the biggest reason, `evidence_url` set to the Strategy artifact, and `action: { "skill": "plan-30-60-90", "params": { "artifact_id": "<id>", "mark": "approved" } }`. A yes sets the artifact's status to approved with `update_artifact_status` and creates one `create_task` for the manager to hold the day 30 review. Artemis does not send the plan.

## Pitfalls

- Targets in the first 30 days. The first mark is learning.
- A 365-day view that restates the strategy with new numbers. Targets come from the Strategy artifact or are marked unset.
- Activities with no measure. Every item ties to a measure, a bet or a person.
- Giving the new person every inherited vendor to review on day one.
- A plan for a lead that has no people items, or for a contributor that has direct-report items.
- Check-ins that review the person instead of the plan.

## Related

- `artemis:teammate-onboarding`: the setup and reading guide for the first week.
- `artemis:job-post`: the outcomes the post promised.
- `artemis:team-plan`: the pillar and the gap the person covers.
- `artemis:strategy`: the objectives, measures and bets.
- `artemis:team-reference`: people and reviewers named in the plan.
