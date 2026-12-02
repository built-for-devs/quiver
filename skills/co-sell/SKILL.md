---
name: co-sell
description: "When the person wants joint sales plays with a named partner: the shared pitch, the materials, and who does what. Also use when they say 'co-sell with X', 'joint pipeline with a partner', 'partner referral plan', 'how do we sell together with X', 'partner intro process', or, casually, 'X's sales team wants to work with ours'. For the program that partners join, see partner-program. For joint content and campaigns, see co-marketing."
metadata:
  artemis-inputs: "audience, partner, partner's public site URL, account lists the partner shares"
  artemis-reads: "positioning, audience, messaging, voice, proof, objections"
  artemis-pulls: "research, competitors"
  artemis-writes: "artifact, task, decision"
  artemis-adapters: "crm"
  artemis-output-type: "co-sell-plan"
  artemis-public: "true"
  artemis-decision: "yes_no"
---

# Co-sell

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

A co-sell plan says how our sellers and a named partner's sellers help each other win accounts: where our customer lists overlap, the one-sentence joint pitch, up to three plays, the materials each side needs and the owner of every task. The plan is shared with the partner, so it ends with a decision before anything is sent.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, `productCategory`, the audience entry, `messagingPillars`, `keyDifferentiators`, `competitiveLandscape`, `brandVoice`, `wordsToUse`, `wordsToAvoid`, `proofPoints`, `objections`. If `objections` is absent, say so and take objections from research.
2. **Lists.** `list_research_entries` for the partner's name and the joint workflow; `list_competitors` for who the joint offer displaces; `list_artifacts` filtered to the tags `integrations-marketing`, `partner-program` and `co-sell` for what exists with this partner.
3. **Adapter.** The workspace's `crm` adapter: find the partner's company record; list accounts by stage. The partner field comes from the workspace's `integrations` config for the CRM. If the `crm` adapter is not connected, do steps 1 and 2 of the method only, then stop with: "This step needs crm (Attio, HubSpot, Airtable, Folk or a Notion database). Connect one and run again." Never estimate account counts.
4. **Memory.** `recall(query: <the task>, scope: "me")` and `recall(query: <the task>, scope: "workspace")` when the memory tools exist.
5. **Rubric.** `get_rubric(output_type: "co-sell-plan")`; else offer `references/co-sell-plan-rubric.md` (conventions, section 5).
6. **Questions.** Ask only what is not in Quiver or the CRM: the partner's public site URL, any account list the partner shares, who owns the relationship on our side and the partner's named contact, and the team's weekly capacity for the plan. Confirm context in one line.

## Method

Load `references/method.md` for the overlap table, the play scoring and the ownership rules.

1. **Confirm the relationship.** Find the partner in the CRM. Record what exists: an integration live (from artifacts), joint customers, past joint work. If the partner is not in the CRM, say so; the person decides whether to add it (the skill does not upsert without a decision).
2. **Measure the overlap.** From the CRM, count our accounts that use the partner's product (by the mapped field), our open opportunities at each stage that use it, and, where the partner shared a list, accounts on their list that are in our CRM and at which stage. Show counts and the top accounts by stage. Counts come from the CRM only; a figure the person says aloud is labelled "stated by <name>".
3. **Write the joint pitch.** One sentence: for `<audience>` who `<job>`, using `<our product>` with `<partner's product>` lets them `<outcome>`, instead of `<alternative from competitiveLandscape>`. Our half comes from `positioningStatement` and `proofPoints`. The partner's half comes from their public site, cited by URL. If the two products overlap in part, name the boundary in one line.
4. **Choose up to three plays** from the list in `references/method.md`. Score each on evidence an account list exists, effort and owner capacity. Write every skipped play with its reason.
5. **Write the materials** each play needs: a joint one-pager outline, a talk track for our sellers on how to bring up the partner (and when not to), a talk track for theirs, the answers to the objections from `objections` that appear in joint deals, and the intro message template.
6. **Set the working rules.** Who owns an account both sides touch, how a deal is registered, how an intro is made and acknowledged, and what is shared and not shared. Rules are stated as proposals for both sides to agree.
7. **Assign every task** to a named owner on one side with an output and a date. Dates are confirmed by the person, not invented.
8. **Define the measures** the CRM can answer: joint opportunities created, stage movement, wins. Reporting is `revenue-influence`'s work.
9. **Score and decide.**

## Output

- **Deliverable.** Follows `references/co-sell-plan-template.md`, every section in order and within its word range. Match the specificity of `references/example-switchyard.md`, not its lengths, plays or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Co-sell plan: <partner> <YYYY-MM-DD>", skill_used: "artemis:co-sell", tags: ["artemis", "co-sell", "<audience slug>"])`. A same-day rerun uses `update_artifact`.
- **Score.** Against the rubric, routed by conventions section 6.
- **Ends with.** One `yes_no` decision: "Share this co-sell plan with <partner contact>?", with the score, the biggest reason and the evidence link (the CRM view or the research entry). On a yes the owner shares it; the skill does not send it. The action is `{ "skill": "co-sell", "params": { "mode": "handoff", "artifact_id": "<id>" } }`.

### Handoff mode

Runs only on a decision answered yes. `create_task` per task in the plan's ownership table that belongs to our side, then `create_task` for the owner to send the plan, then `complete_decision(id, result_url)` with the sending task's URL, or `complete_decision(id, error)`.

## Pitfalls

- Writing the joint pitch from our side only.
- Plays that depend on a partner list nobody has.
- Counting accounts by memory instead of from the CRM.
- No rule for an account both sides touch, so two sellers email one buyer.
- Tasks without a named owner or a date.
- Promising the partner leads, discounts or exclusivity no one approved.

## Related

- `artemis:partner-program`: the program partners join.
- `artemis:co-marketing`: joint campaigns and partner candidates.
- `artemis:integrations-marketing`: the integration page and announcement.
- `artemis:sales-kit`: objection handling and decks for our own sellers.
- `artemis:revenue-influence`: reports the plan's measures.
