---
name: proposal
description: "When the person wants a scoped proposal for a prospect: what will be done, success criteria, plan with owners and dates, commercials, risks and how to accept, built from the sales kit and what is known about the prospect. Also use when they say 'write the proposal for <prospect>', 'they asked for a scope and price', 'pilot proposal', 'statement of work draft', 'what do we send after the evaluation', or, casually, 'orrin wants something in writing'. For a meeting deck, see deal-deck. For security questionnaires, see rfp-answers. For the price itself, see pricing."
metadata:
  artemis-inputs: "prospect, scope notes, price and terms (or the pricing source), owner, start date (optional)"
  artemis-reads: "positioning, audience, messaging, voice, proof, objections, switchingDynamics"
  artemis-pulls: "research, artifacts, quotes"
  artemis-writes: "artifact, task, decision"
  artemis-adapters: "none"
  artemis-output-type: "proposal"
  artemis-public: "true"
  artemis-decision: "yes_no"
---

# Proposal

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, the audience entry, `messagingPillars`, `keyDifferentiators`, `brandVoice`, `wordsToUse`, `wordsToAvoid`, `customerLanguage`, `proofPoints`, `objections`, `switchingDynamics`.
2. **The prospect.** No adapter is declared for this skill, so prospect facts come from Quiver and the person: `list_research_entries` for call notes about the prospect, the artifact tagged `deal-deck` for this prospect (read with `get_artifact`) and the artifact tagged `sales-kit` for the audience. Anything else the person tells you is tagged `told by <name>`.
3. **Pricing source.** `list_artifacts` for an artifact tagged `pricing` and read it. Price, discounts, payment terms and contract length come from it or from the person. Quiver context holds no prices.
4. **Memory.** `recall(query: "proposal <prospect>", scope: "me")` and `recall(query: "proposal", scope: "workspace")` when the memory tools exist.
5. **Rubric.** Look up the workspace rubric for `proposal` (conventions, section 5). When there is none, offer the shipped one in `references/proposal-rubric.md`.
6. **Questions.** Ask only what neither Quiver nor the person's message answers: the scope the prospect asked for, who signs, the start date, the price source, the validity period and the standard terms document. Confirm the rest: "The Orrin deck says the goal is audit-log export for their claims system and the champion is Jun Okeke. Is that still the scope?"

## Method

Load `references/method.md` for the section rules, the scope table and the commercials rules.

1. **Collect what the prospect said.** A table of facts with source tags: their problem, their constraints, their dates, their approvers. No fact is inferred. A missing fact the proposal needs becomes a question to the person and a task.
2. **State the outcome as success criteria.** Each criterion has a measure, a baseline, a target and who measures it. The prospect supplies baseline and target; where they have not, the criterion is marked `to agree` with a date, not filled in.
3. **Write the scope as three lists.** In scope (each item a deliverable or capability with an acceptance test), out of scope (named, so no one assumes), and assumptions (each with what changes if it is wrong). Anything from the sales kit's demo or deck promised here must trace to a product fact in context.
4. **Build the plan from milestones.** Each milestone: what is delivered, the owner on each side, the date, and what the prospect has to provide for it. Durations and effort come from the person; never estimate effort on their behalf. If no start date exists, dates are expressed as "start + n days" and the start date is an open decision.
5. **Set the commercials from a source.** Each line: item, basis (per seat, per month, fixed), amount, terms, and the source (pricing artifact or person). If no price source exists, the commercials section holds `[price to supply]`, a task goes to the owner, and the decision recommends `no`. The skill never proposes a price and never writes contract clauses; it references the workspace's standard terms or order form by name.
6. **List risks and how each is handled.** Start from the prospect's stated concerns and the `objections` entries that appeared in the deal. Each risk has a mitigation the company can actually do and an owner.
7. **Select the proof.** The nearest allowed `proofPoints` entry, stated as the entry states it. No other customer is named unless the entry allows it.
8. **Make acceptance easy.** Name the signatory, the one action to accept, the offer's validity date (default 30 days from sending, labelled as a default) and what happens on acceptance.
9. **Check agreement with other documents.** Compare the scope and any security statements with the deal deck and the answer bank (`rfp-answers`). A difference is listed for the owner, not smoothed over.

## Output

- **Deliverable.** Follows `references/proposal-template.md`, every section in order and within its word range. Match the specificity of `references/example-granite-ledger.md`, not its lengths, channels or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Proposal: <prospect> <YYYY-MM-DD>", skill_used: "artemis:proposal", tags: ["artemis", "proposal", "<audience slug>"])`. A same-day rerun for the same prospect uses `update_artifact`.
- **Score.** Against the rubric, routed by conventions section 6.
- **Ends with.** One `yes_no` decision: "Send the <prospect> proposal to <signatory> as drafted?", with the score, the biggest reason, and the evidence link (the research entry or deck artifact with the prospect's stated scope). Recommendation is `no` while any price, date or term is `[to supply]`. The skill does not send it.

## Pitfalls

- Writing a price because the deal "feels like" a certain size.
- Success criteria nobody can measure ("improve visibility").
- Scope with no out-of-scope list, which produces the first argument after signing.
- Effort estimates the delivery team never gave.
- Contract language drafted from memory. Reference the workspace's terms and let legal own them.
- A proposal that repeats the deck. It answers what, how long, how much and how to say yes.

## Related

- `artemis:deal-deck`: the meeting deck for the same prospect.
- `artemis:sales-kit`: the source of objections and proof.
- `artemis:pricing`: the pricing and packaging the commercials rest on.
- `artemis:rfp-answers`: security and compliance answers that travel with the proposal.
