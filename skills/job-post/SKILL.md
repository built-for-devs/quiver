---
name: job-post
description: "When the person wants a job description for a marketing or developer relations role, written from the strategy and the gaps in the team. Also use when they say 'job post', 'job description', 'write the JD for a DevRel hire', 'we're hiring a content marketer', 'role description', 'what should this role own', or, casually, 'help me write up the new role'. For the case across all roles, see team-plan. For what the person does once hired, see plan-30-60-90."
metadata:
  artemis-inputs: "role title, level, location or remote policy, compensation range (supplied by the person), reports to"
  artemis-reads: "positioning, audience, voice"
  artemis-pulls: "strategy, team reference, team plan, research, tasks"
  artemis-writes: "artifact, decision"
  artemis-adapters: "none"
  artemis-output-type: "job-post"
  artemis-public: "true"
  artemis-decision: "yes_no"
---

# Job post

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

A job post says what the person will own, what outcomes the first year is judged on, what they need to bring, and what the workspace offers. The outcomes come from the Strategy artifact and the gap named in the team plan, so a candidate can read the post and see the measure they would move.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, the audience entry (names), `brandVoice`, `wordsToUse`, `wordsToAvoid`.
2. **Lists.** `list_artifacts` filtered to the tags `strategy` (measures, bets), `team-reference` (existing roles), `team-plan` (the gap and the pillar), and the latest weekly report for the measures' current readings; `list_research_entries` for what developers or customers say about the product, to describe the work's context; `list_tasks` for the work that has no owner.
3. **Adapters.** None. The post is saved and approved; it is not published to any job board by Artemis.
4. **Memory.** `recall(query: <the task>, scope: "me")` and `recall(query: <the task>, scope: "workspace")` when the memory tools exist.
5. **Rubric.** `get_rubric(output_type: "job-post")`; else offer `references/job-post-rubric.md` (conventions, section 5).
6. **Questions.** Role title, level and reporting line if not given. Compensation range, location policy and application path are asked once if the person has not supplied them; they are never invented, and the post does not go out with them blank. Confirm the pillar and the gap from the team plan in one line: "The team plan puts this role in education, covering the docs and tutorial gap. Right?"

## Method

Load `references/method.md` for the outcome format, the requirement rules and the language checks.

1. **Find the gap.** From the team plan and the team reference: which pillar the role covers, what work has no owner now (open tasks with no assignee, measures with no owner), and the roles next to it. If no team plan exists, derive the gap from those two sources and say so.
2. **Write three outcomes.** Each ties to a Strategy measure or bet, states what the person owns, and the reading it starts from: "Own `docs_visits_28d`, now 3,980, and the quickstart path." No numerical target the strategy does not hold; where the strategy has none, say "target set with the manager in the first month".
3. **Describe the work.** Four to six responsibilities in plain verbs, drawn from the outcomes and the open tasks. Include what the person does not own, so the boundary with neighbouring roles is clear.
4. **Set requirements.** At most five "you have" items, each something that can be shown in an interview, and at most four "helps" items, labelled so. Remove any item that is a filter without a reason (a degree, a number of years) unless the person gives the reason.
5. **Describe the team and the product.** From positioning and research, in the workspace's voice: what the product is, who it is for, what the team looks like (from the team reference), how the team works (Quiver, decisions, weekly report). No claims not in context.
6. **State the offer.** Compensation range, location, hours, and benefits the person supplied, each as given. A missing item is asked for, not left blank in the post.
7. **State the process.** The steps and who is in each, as the person gave them. Do not invent stages or timelines.
8. **Check the language.** Run the checks in `references/method.md`: no superlatives about the company, no "rockstar" or "ninja", no gendered pronouns, no idioms that do not translate, no requirement that excludes without a reason. Use `wordsToUse`; remove `wordsToAvoid`.
9. **Write, score, save.** Fill `references/job-post-template.md`, score against the rubric, save.
10. **Raise the decision.** One `yes_no`.

## Output

- **Deliverable.** Follows `references/job-post-template.md`, every section in order and within its word range. Match the specificity of `references/example-tidewell.md`, not its lengths, role or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Job post: <role>", skill_used: "artemis:job-post", tags: ["artemis", "job-post", "<pillar>"])`. A same-day rerun uses `update_artifact`.
- **Score.** Against the rubric, routed by conventions section 6. Public results always become a decision, whatever the score.
- **Ends with.** One `yes_no` decision created with `create_decision`: "Approve the <role> job post for posting as drafted?", with `recommend`, the score, the biggest reason, `evidence_url` set to the team plan or strategy, and `action: { "skill": "job-post", "params": { "artifact_id": "<id>", "mark": "approved" } }`. A yes sets the artifact's status to approved with `update_artifact_status`. Artemis does not post it; the person posts it.

## Pitfalls

- Outcomes that restate the strategy's measures with invented targets.
- A requirements list that is a wishlist. Five, shown in interview, with reasons.
- Compensation missing, or invented.
- Describing the company with adjectives instead of what it makes and who it serves.
- Leaving out what the role does not own.
- Copying another company's post.

## Related

- `artemis:team-plan`: where the gap and the pillar come from.
- `artemis:plan-30-60-90`: the plan the hire gets on arrival.
- `artemis:team-reference`: the roles next to this one.
- `artemis:strategy`: the measures and bets the outcomes tie to.
- `artemis:teammate-onboarding`: the guide after the offer is accepted.
