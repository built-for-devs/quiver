---
name: credits-program
description: "When the person wants to design a credits or grants program for startups, students or open-source projects: who qualifies, how much each gets, how people apply, how it is promoted and what happens when the credits run out. Also use when they say 'startup program', 'free credits for students', 'OSS sponsorship credits', 'how many credits can we afford to give away', 'people are abusing our free credits', or 'what should our grant criteria be'. For a referral reward, see referrals. For pricing and free tiers, see pricing. For a hackathon's sandbox access, see hackathon."
metadata:
  artemis-inputs: "audience, tracks (startups, students, open source), credit budget, cost per credit, who reviews applications"
  artemis-reads: "positioning, audience, voice, proof, objections, competitors"
  artemis-pulls: "research, competitors"
  artemis-writes: "artifact, task, decision"
  artemis-adapters: "email"
  artemis-output-type: "credits-program-plan"
  artemis-public: "true"
  artemis-decision: "yes_no"
---

# Credits program

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, `productCategory`, the audience entry, `brandVoice`, `wordsToUse`, `wordsToAvoid`, `proofPoints`, `objections`, `competitiveLandscape`, `whyAlternativesFallShort`.
2. **Lists.** `list_research_entries` filtered to the audience (what stops them trying the product, what first project looks like). `list_competitors`, then `get_competitive_intel` for each competitor that has a public credits or startup program on record.
3. **Memory.** `recall(query: "credits program", scope: "me")` and `recall(query: "credits program", scope: "workspace")` when the memory tools exist.
4. **Rubric.** Look up the workspace rubric for `credits-program-plan` (conventions, section 5). When there is none, offer the shipped one in `references/credits-program-rubric.md`.
5. **Questions.** Ask only what Quiver didn't answer: which tracks, the total budget, what a credit costs the company, and who reviews applications. Confirm context in one line: "Context says the audience is SRE and platform engineers at startups. Is the startup track for them?"

## Method

Load `references/method.md` for the exposure formula, the eligibility table and the decision-message skeletons.

1. **Pick the tracks and a goal for each.** Startups (a first production workload), students (future developers and teaching use), open source (compatibility, credibility and a reference project). A track with no goal is dropped from the plan, with the reason.
2. **Fix the cost and the cap.** Use the cost per credit the person gives, not list price. Compute the maximum exposure per track (grant size times the number of approvals the team can review) and the total against the budget. The skill never supplies a cost; an unstated cost is an open decision and the exposure rows read "to be set".
3. **Write eligibility that can be checked.** Each criterion names how it is verified and from what public source. Startups: company age, funding ceiling, prior paid use. Students: an enrolment check the team picks. Open source: an OSI-approved license, a public repository, activity within a period the team sets, and real use of the product. Criteria that need a judgment call say who makes it.
4. **Design the grant.** Size, what it covers, duration, expiry and what happens at expiry. The conversion path matters most: what a participant sees 30 and 7 days before expiry, what plans are open to them, and what the team asks. Numbers are the person's.
5. **Write the application flow.** Form fields (only what the decision needs), auto-approve rules versus manual review, who reviews, the response time the team commits to, and three messages: approved, declined with reason, more information needed. Fulfilment is a task for whoever applies credits; the skill applies none.
6. **Check competitors.** Compare the grant, the criteria and the page of each competitor program that `get_competitive_intel` returns. Cite the source. Where a program cannot be read, say so; do not infer.
7. **Plan promotion.** A program page outline, announcement drafts per channel, and partner messages (accelerators, universities, foundations) in `brandVoice`. Contacting a partner is a decision per partner.
8. **Name the abuse and the risks.** Duplicate accounts, resale, mining or other abuse the terms forbid, customers who would have paid, overrun against budget, unfair decisions, legal and tax questions (flagged for counsel, never drafted), and for open source, governance of who is "in".
9. **Set measures.** Applications, approval rate, participants who reach a first working result, credit utilization, cost of credits used, conversion to paid at expiry. Sources are the person's analytics and billing exports.
10. **Score and save.** Fill `references/credits-program-template.md`, score against the rubric and route by conventions section 6.

## Output

- **Deliverable.** Follows `references/credits-program-template.md`, every section in order and within its word range. Match the specificity of `references/example-mossgate.md`, not its lengths, channels or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Credits program: <program name> <YYYY-MM-DD>", skill_used: "artemis:credits-program", tags: ["artemis", "credits-program", "<audience slug>"])`. A rerun the same day on the same audience calls `update_artifact`. Setup items (build the form, name the reviewer, set the credit-application process, counsel review) become `create_task` with an owner and a date.
- **Score.** Against the rubric, routed by conventions section 6. The program spends money and is public, so the plan always becomes a decision.
- **Ends with.** D1, a `yes_no`: "Launch this credits program as planned, with a maximum exposure of <amount>?" with the score, the biggest reason and the evidence link. Partner messages each get a `yes_no` ("Contact <partner> with this message?") with `action: { "skill": "decisions", "params": { "mode": "adapter", "adapter": "email", "operation": "transactional", "payload": { "to": "<partner contact email>", "subject": "<subject>", "body_html": "<html>", "body_text": "<text>", "idempotency_key": "credits-program:<artifact id>:<partner slug>" } } }`, which runs only on a yes through `decisions`. The decision's `summary` shows the payload in full, per conventions section 9. Without an `email` adapter, the message becomes a `handoff` action the person sends.

## Pitfalls

- Starting from a headline number ("$100k in credits") with no exposure calculation.
- Criteria a reviewer cannot check from a public source.
- A grant with no conversion path at expiry. The cost has no return.
- Treating list price as cost.
- Student verification that depends on a document the team will not review.
- Open-source criteria that favor projects backed by companies.
- Writing terms of service. Flag them.

## Related

- `artemis:pricing`: free tiers and packaging that credits sit beside.
- `artemis:referrals`: reward mechanics for referrals.
- `artemis:oss-program`: how the company shows up in open source beyond credits.
- `artemis:hackathon`: sandbox access during an event.
- `artemis:partner-program`: accelerator and agency partners.
- `artemis:lifecycle-email`: the expiry and conversion sequence.
