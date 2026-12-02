---
name: partner-program
description: "When the person wants a partner program designed or revised for technology partners and agency partners: tiers, benefits, asks, application and onboarding flow. Also use when they say 'partner program', 'partner tiers', 'agency partners', 'technology partners', 'what do partners get', or, casually, 'agencies keep asking if we have a partner thing'. For one partner's joint plays, see co-sell. For campaigns with a partner, see co-marketing. For customer referrals, see referrals."
metadata:
  artemis-inputs: "audience, partner types, team capacity in hours per week"
  artemis-reads: "positioning, audience, messaging, voice, proof"
  artemis-pulls: "research, competitors, artifacts"
  artemis-writes: "artifact, task, decision"
  artemis-adapters: "none"
  artemis-output-type: "partner-program"
  artemis-public: "true"
  artemis-decision: "yes_no"
---

# Partner program

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

A partner program is a published offer to two kinds of partner: technology partners, who build or maintain an integration with the product, and agency partners, who build with the product for their clients. The skill designs the tiers, benefits, asks, the application and onboarding flow and the page that presents it. It does not contact partners and does not promise money, discounts or revenue share without the person's confirmation.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, `productCategory`, `businessModel`, the audience entry, `messagingPillars`, `brandVoice`, `wordsToUse`, `wordsToAvoid`, `customerLanguage`, `proofPoints`.
2. **Lists.** `list_research_entries` for partner, agency and integration requests; `list_competitors` and `get_competitor` for the partner programs competitors publish, as recorded; `list_artifacts` filtered to the tags `partner-program`, `integrations-marketing` and `co-sell`, so existing integrations and plays count as evidence.
3. **Memory.** `recall(query: <the task>, scope: "me")` and `recall(query: <the task>, scope: "workspace")` when the memory tools exist.
4. **Rubric.** `get_rubric(output_type: "partner-program")`; else offer `references/partner-program-rubric.md` (conventions, section 5).
5. **Questions.** Ask only what Quiver does not answer: how many integrations exist and who built them, how many agencies or consultancies already work with the product, what the team can commit per week and who owns the program, and whether any money terms (discount, revenue share, credits) are approved. Confirm context in one line rather than asking again.

## Method

Load `references/method.md` for the evidence test, the tier table and the capacity check.

1. **Test whether a program is warranted.** Count the evidence: integrations built, inbound partner or agency requests in research, agencies already working with the product. If the count is below the evidence line in `references/method.md`, say a program is premature, recommend `integrations-marketing` and a single agency list instead, and stop with that as the deliverable's conclusion. Never design a program to fill a template.
2. **Define the partner types.** For each type: who they are, what they want from us, what we want from them. Keep to technology and agency partners unless research shows a third type with evidence.
3. **Design the tiers.** Two or three tiers per type. Criteria are things a partner can do and the team can verify (an integration live in the docs, certified developers, referred signups the team can count). Thresholds come from the workspace's own numbers or the person; a proposed threshold is labelled "proposed" with its reasoning.
4. **Cost every benefit.** Each benefit has an owner on our side and a cost line: hours per week, money, or product work. Benefits that spend money or promise terms are marked "needs approval" and change only when the person confirms. Check the sum of hours against capacity. If the program asks more hours than the team has, cut benefits, not the capacity figure.
5. **Write the asks.** What each tier does: keep the integration current, list us, name a contact, attend a session. Every ask is verifiable.
6. **Write the application and onboarding flow.** Steps, the owner of each, the output, the time limit the team commits to, the form fields, the rejection reply and the welcome contents. Application fields ask only for what the criteria need.
7. **Write the program page copy** in voice: who it is for, what partners get, how to apply, the tiers in a table. First 50 words state what the program is and who may join.
8. **Define the measures.** Active partners, partner-sourced signups, partner-influenced pipeline, integration usage. Each has a definition and a source; computing them is `revenue-influence`'s work.
9. **Check against competitors** (recorded programs only) and list where this offer differs, as facts.
10. **Score and decide.**

## Output

- **Deliverable.** Follows `references/partner-program-template.md`, every section in order and within its word range. Match the specificity of `references/example-hollowpine.md`, not its lengths, tiers or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Partner program: <subject> <YYYY-MM-DD>", skill_used: "artemis:partner-program", tags: ["artemis", "partner-program", "<audience slug>"])`. A same-day rerun uses `update_artifact`. When the page copy is approved to publish, it is saved with `save_content(content_type: "landing_page", title: "Partner program", body: <the page copy>, tags: ["artemis", "partner-program"])`, which saves a draft, for `content-publish`.
- **Score.** Against the rubric, routed by conventions section 6.
- **Ends with.** One `yes_no` decision: "Adopt this partner program as drafted and publish the program page?", with the score, the biggest reason and the evidence link (the research entries that show demand). Money terms the person has not approved appear in the decision's summary.

## Pitfalls

- Designing three tiers for four partners.
- Benefits with no owner or cost, so the first partner finds nothing behind the page.
- Promising discounts, revenue share or credits the person has not approved.
- Criteria the team cannot verify.
- Copying a competitor's tiers without a reason from this workspace's own numbers.
- Application forms that ask for more than the criteria need.

## Related

- `artemis:integrations-marketing`: each integration's page, post and partner draft.
- `artemis:co-sell`: joint plays with one named partner.
- `artemis:co-marketing`: partner candidates and joint campaigns.
- `artemis:referrals`: customer referral and ambassador programs.
- `artemis:revenue-influence`: computes the program's measures.
- `artemis:content-publish`: carries out the page publication on a yes.
