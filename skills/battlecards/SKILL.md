---
name: battlecards
description: "When the person wants per-competitor cards for sales and founders: where the product wins, where it does not, the lines to use, the traps to set and the ones to expect. Also use when they say 'battlecard for X', 'how do we handle X in a deal', 'sales competitive cards', 'what do we say when they mention X', 'competitor cheat sheet', or the casual 'prospect just said they're looking at X, what do I say'. For a public comparison page, see competitors. For watching competitor changes, see competitor-watch."
metadata:
  artemis-inputs: "competitor (one, several or all watched), audience, deal context (optional)"
  artemis-reads: "positioning, audience, messaging, competitors, voice, proof, objections, switchingDynamics"
  artemis-pulls: "competitors, research, quotes, artifacts"
  artemis-writes: "artifact, task, decision"
  artemis-adapters: "none"
  artemis-output-type: "battlecard"
  artemis-public: "true"
  artemis-decision: "yes_no"
---

# Battlecards

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

A battlecard is one page per competitor that a seller or founder can use in a live conversation. Each card says plainly where the product wins and where it does not. Every fact about a competitor has a source and a date.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, `productCategory`, the audience entry (`audiences.<slug>`, else `icpDefinition`), `messagingPillars`, `keyDifferentiators`, `competitiveLandscape`, `whyAlternativesFallShort`, `brandVoice`, `wordsToUse`, `wordsToAvoid`, `customerLanguage`, `proofPoints`, `objections`, `switchingDynamics`.
2. **Competitors.** `list_competitors`, then for each competitor in scope `get_competitor` and `get_competitive_intel`. When the person says "all", rank competitors by buyer evidence (research and win-loss mentions) and build cards for those with evidence; list the others in the overview with the reason there is no card.
3. **Buyer evidence.** `list_research_entries` for win-loss, interview and sales-call entries that name the competitor; `list_quotes` for what buyers said about it. `list_artifacts(type: "competitor_analysis")` for profiles, teardowns and earlier cards.
4. **Memory.** `recall(query: "battlecards", scope: "me")` and `recall(query: "battlecards", scope: "workspace")` when the memory tools exist.
5. **Rubric.** `get_rubric(output_type: "battlecard", audience)`. When there is none, offer the shipped one in `references/battlecard-rubric.md`.
6. **Questions.** Ask only what Quiver didn't answer: which competitors when the person has not said, and the deal context (stage, buyer role) when a card is for one live deal. Confirm what context holds: "Context lists Hooklane and Payload Ferry as watched competitors, and the audience is platform engineers. Cards for both?"

## Method

Load `references/method.md` for the stance table, the response types and the line rules.

1. **Choose the cards.** One card per competitor with buyer evidence. A competitor that no buyer mentioned gets a row in the overview and no card. A non-vendor alternative that buyers name often (an in-house script, a platform feature) gets a card, because sellers meet it more often than most vendors.
2. **Check freshness.** Read the date of the newest intel per competitor. Intel more than 90 days old is stale: mark the card's header "intel dated <date>" and raise a second decision to refresh it (see Output). Never call `run_competitor_scan` from this skill.
3. **Write the snapshot.** What the competitor is, who buys it, how it is priced as published, how it describes itself. Every line carries a source link and a date. What cannot be sourced is written "unknown", not guessed.
4. **Write where we win.** From the messaging pillars and `proofPoints`, restated as buyer situations: "When the buyer needs replay after a bug fix." Each row has the proof and how to show it in a call (a demo step, a doc page, a number with its method). Only claims with proof appear.
5. **Write where we do not win.** From lost-deal research and the competitor's real strengths. Each row names the response type: concede (say so and move on), reframe (change what is being compared) or disqualify (this buyer is not a fit). A card with no losses is not finished; sellers lose trust in cards that never concede.
6. **Write the lines.** For each situation a seller meets, one line of 25 words or fewer in `brandVoice`, with proof beside it. Pair each competitor claim with the response: "If they say / you say." Lines state what the product does. They do not insult the competitor and do not state anything about the competitor that the snapshot does not source.
7. **Set the traps and name the landmines.** Traps are questions a seller asks that surface a real difference; each has the answer a buyer would give, the fact behind it and the source. A trap that only works if the buyer misunderstands is not allowed. Landmines are what the competitor will say about the product; each has a response and proof.
8. **Add qualifying questions and disqualifiers.** Questions that reveal whether this buyer is in the audience or an anti-persona (from `objections`), and the signals that mean the product is the wrong choice.
9. **Add the switching picture.** From `switchingDynamics` and research: what moving from this competitor costs, what makes buyers do it anyway, and the migration guide when one exists in Quiver.
10. **Draft the overview**, then the cards. Score against the rubric and route by conventions section 6.

## Output

- **Deliverable.** Follows `references/battlecard-template.md`, every section in order and within its word range, with sections 2 to 9 repeated per competitor. Match the specificity of `references/example-stackgrid.md`, not its channel mix, lengths or numbers.
- **Becomes.** One artifact per run: `save_artifact(type: "competitor_analysis", title: "Battlecards: <competitors> <YYYY-MM-DD>", skill_used: "artemis:battlecards", tags: ["artemis", "battlecards", "<audience slug>"])`. A same-day rerun for the same audience calls `update_artifact`.
- **Tasks.** `create_task` for each "needs proof" claim and each "unknown" in a snapshot that a seller keeps hitting, with the owner and the evidence requested.
- **Score.** Against the rubric, routed by conventions section 6.
- **Ends with.** One `yes_no` decision: "Release these battlecards for <competitors> to the sales team as drafted?", with the score, the biggest reason and the evidence link. `action: { "skill": "battlecards", "params": { "step": "release", "artifact_id": <id> } }`. On a yes, the `decisions` skill or the agent calls `update_artifact_status` to move the artifact to the workspace's approved status, then `complete_decision(id, result_url)` with the artifact link.

  When any competitor's intel is stale, a second decision: "Refresh intel on <competitor> with a competitor scan?", `action: { "skill": "competitor-watch", "params": { "competitor": <slug> } }`. The scan runs only when that decision is answered yes.

  Without `create_decision`, end the artifact and the session with the conventions Decisions block, one line per decision.

## Pitfalls

- A card with no losses. It reads as marketing, and sellers stop using it.
- Competitor facts with no source or date. Pricing and features change; an old figure in a live call costs trust.
- Disparaging lines. State what the product does; let the buyer compare.
- Traps that rely on a misunderstanding. A buyer who learns that stops trusting the seller.
- Copying the competitor's marketing as the snapshot. Use public facts and buyer words.
- Cards for competitors nobody meets. Spend the effort on the alternatives buyers actually name.
- Running a competitor scan to fill gaps. That needs a decision.

## Related

- `artemis:competitor-watch`: watches changes and refreshes intel; the scan behind a stale card.
- `artemis:competitor-profiling`: a full profile when a card needs more depth than the intel holds.
- `artemis:competitors`: the public comparison and alternative pages.
- `artemis:positioning-memo`: when the cards show the position itself loses.
- `artemis:messaging-doc`: supplies the pillars, proof and objection answers the cards reuse.
- `artemis:sales-enablement`: the wider sales kit these cards belong to.
