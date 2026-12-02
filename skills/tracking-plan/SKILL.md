---
name: tracking-plan
description: "When the person wants a tracking plan: the events, properties, identity rules, UTMs and dashboards needed to measure the developer journey from first visit to advocacy. Also use when they say 'what should we track', 'set up analytics for our product', 'audit our events', 'our funnel has holes', 'UTM naming convention', or 'we track everything and answer nothing'. For attribution models, see attribution. For building the dashboards, see dashboards. For stage conversion numbers once tracking exists, see journey-metrics."
metadata:
  artemis-inputs: "audience, journey stages in scope, product surfaces, the activation definition"
  artemis-reads: "positioning, audience, hypotheses, learnings"
  artemis-pulls: "campaigns, research"
  artemis-writes: "artifact, task, decision"
  artemis-adapters: "analytics"
  artemis-output-type: "tracking-plan"
  artemis-public: "false"
  artemis-decision: "yes_no"
---

# Tracking plan

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, `productCategory`, the audience entry, `activeHypotheses`, `learnings`.
2. **Lists.** `list_campaigns` for the campaign names the UTM convention has to match. `list_research_entries` filtered to the audience for what the first working result looks like in their words.
3. **Memory.** `recall(query: "tracking plan", scope: "me")` and `recall(query: "tracking plan", scope: "workspace")` when the memory tools exist.
4. **Rubric.** Look up the workspace rubric for `tracking-plan` (conventions, section 5). When there is none, offer the shipped one in `references/tracking-plan-rubric.md`.
5. **Adapter.** The `analytics` adapter reads events, funnels and page results by UTM. It is required to audit what is live. Without it the skill stops at step 3 and says: "This step needs analytics (PostHog, GA4 or Plausible). Connect one and run again."
6. **Questions.** Ask only what Quiver didn't answer: the product's activation definition (the first working result), the surfaces that exist (web app, CLI, API, docs) and which engineers own each. Confirm context in one line: "Context says the audience is DevOps engineers at mid-size teams. Is the plan for them?"

## Method

Load `references/method.md` for the stage-question table, the naming rules and the example event payload.

1. **Start from questions.** For each of the seven stages in scope, write the question the team needs answered and the decision it informs. Take questions from `activeHypotheses` and `learnings` first. An event with no question is not in the plan. A plan that tracks everything and answers nothing is the failure this step prevents.
2. **Define the milestones.** One milestone event per stage, with a written definition. First Value is the product's first working result in the audience's words; if neither context nor research states it, ask the person and stop on that milestone.
3. **Audit what is live.** With the `analytics` adapter, list the events firing, their volume over the period you choose and say so, their properties and their naming style. Mark each as in the plan, duplicate, renamed, or firing with no question. Mark each planned event as live, needs a change or missing.
4. **Specify events.** Name events as object then past-tense action in snake case. Give each event its trigger, required and optional properties, the surface and whether it fires on the client or the server. Developers run blockers, so every milestone after signup fires on the server; client-side events cover the website and docs. CLI and SDK events are sent only with disclosed, documented telemetry that can be turned off.
5. **Set identity and properties.** Anonymous visitor to user to account, with an account identifier on every product event because developer tools sell to teams. No email addresses, tokens or source code in properties. Property types and allowed values are listed.
6. **Set the UTM convention.** Five parameters, lowercase and hyphenated, campaign values matching Quiver campaign slugs, source and medium values from a fixed list. First-touch and last-touch UTMs are stored on the user at signup.
7. **List the dashboards.** Each with its audience, the question it answers and the chart list. Building them belongs to `artemis:dashboards`.
8. **Write implementation tasks.** Per event: where it fires (the engineer answers; the skill reads no code), who owns it, and a verification step: trigger it, then query the event in the `analytics` adapter and confirm the properties. Each becomes a `create_task`.
9. **Flag privacy.** Consent, telemetry opt-out, region rules and retention. Flagged for counsel and never drafted.
10. **Score and save.** Fill `references/tracking-plan-template.md`, score against the rubric and route by conventions section 6.

## Output

- **Deliverable.** Follows `references/tracking-plan-template.md`, every section in order and within its word range. Match the specificity of `references/example-kettlefire.md`, not its lengths, channels or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Tracking plan: <product> <YYYY-MM-DD>", skill_used: "artemis:tracking-plan", tags: ["artemis", "tracking-plan", "<audience slug>"])`. A rerun the same day on the same audience calls `update_artifact`. After D1 is answered yes, each implementation row becomes `create_task` with an owner, a date and the verification step. When a run finds that a stated activation definition contradicts context, call `propose_context_update` with the evidence.
- **Score.** Against the rubric, routed by conventions section 6.
- **Ends with.** D1, a `yes_no`: "Adopt this tracking plan and open the implementation tasks?" with the score, the biggest reason and the evidence link. Nothing leaves the workspace; the tasks are created after a yes.

## Pitfalls

- Starting from a list of events instead of a list of questions.
- Defining First Value as signup or page views.
- Client-side milestones after signup, which blockers hide from the numbers.
- Events without an account identifier, so team usage cannot be counted.
- UTM values invented per campaign, so reports split one channel into five.
- Properties holding emails, tokens or code.
- Assuming an event is live because it is in the plan. Query it.

## Related

- `artemis:analytics`: the vendored guidance on setting up analytics tools.
- `artemis:conversion-tracking`: ad and conversion events.
- `artemis:attribution`: models that read the UTMs and touches this plan records.
- `artemis:dashboards`: builds the dashboards this plan defines.
- `artemis:journey-metrics`: reads the milestones once they fire.
- `artemis:crm-sync`: sends signups and usage to the CRM using these identities.
- `artemis:distribution`: uses the same UTM convention in post drafts.
