---
name: messaging-doc
description: "When the person wants the messaging for one audience, built from positioning that is already chosen: the core message, pillars, the feature to benefit to value ladder, proof, objection answers and vocabulary. Also use when they say 'messaging framework', 'value props', 'messaging pillars', 'what do we say about this', 'update our vocabulary', or the casual 'we have positioning, now what do we actually say'. For choosing the positioning, see positioning-memo. For page copy, see site-copy."
metadata:
  artemis-inputs: "audience, locked positioning (the positioningStatement in context, or the option picked in a positioning-memo decision)"
  artemis-reads: "positioning, audience, messaging, competitors, voice, proof, objections, switchingDynamics, learnings"
  artemis-pulls: "research, quotes, artifacts"
  artemis-writes: "artifact, context-proposal, decision"
  artemis-adapters: "none"
  artemis-output-type: "messaging-doc"
  artemis-public: "true"
  artemis-decision: "yes_no"
---

# Messaging doc

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

The messaging doc turns locked positioning into what the company says to one audience: a core message, three or four pillars, a feature to benefit to value ladder under each, the proof behind every claim, answers to the audience's objections, and the vocabulary to use and avoid. It proposes `messagingPillars`, `keyDifferentiators`, `wordsToUse` and `wordsToAvoid` to context after a person says yes.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, `productCategory`, `coreProblem`, the audience entry (`audiences.<slug>`, else `icpDefinition`), `messagingPillars`, `keyDifferentiators`, `competitiveLandscape`, `whyAlternativesFallShort`, `brandVoice`, `wordsToUse`, `wordsToAvoid`, `customerLanguage`, `proofPoints`, `objections`, `switchingDynamics`, `learnings`.
2. **Positioning must be locked.** `positioningStatement` has to exist. Call `list_decisions(status: "pending")`; when a pending `pick_one` decision from `positioning-memo` exists for this audience, stop and say: "The positioning decision for <audience> is still pending (<decision link>). Messaging builds on the picked position. Answer it, then run this again." When `positioningStatement` is empty, offer `/artemis:positioning-memo`.
3. **Lists.** `list_research_entries` filtered to the audience and `list_quotes` for the audience's own words. `list_competitors` for the claims competitors make. `list_artifacts(type: "positioning")` for the latest positioning memo, and `list_artifacts(type: "messaging")` for an earlier messaging doc on this audience.
4. **Memory.** `recall(query: "messaging", scope: "me")` and `recall(query: "messaging", scope: "workspace")` when the memory tools exist.
5. **Rubric.** `get_rubric(output_type: "messaging-doc", audience)`. When there is none, offer the shipped one in `references/messaging-doc-rubric.md`.
6. **Questions.** Ask only what Quiver didn't answer: which audience when several exist, and any claim the company must make that is not in `proofPoints`. Confirm what context settles: "Context says the audience is staff engineers at companies with monorepos and the position is 'preview environments per pull request'. Building on that?"

## Method

Load `references/method.md` for the value-ladder worked example, the pillar tests and the vocabulary audit.

1. **Write the core message.** One sentence, in the audience's terms, that states the outcome the position promises. The positioning statement is the company's internal logic; the core message is what a buyer hears. They are different sentences. If the core message could be read aloud on a landing page without edits, it is right; if it needs the category explained, rewrite it.
2. **Choose the pillars.** Three, at most four. A pillar is a claim about an outcome the audience wants, supported by at least one entry in `proofPoints`. Derive pillars from the unique attributes in the positioning, grouped by the job or fear they answer in `icpDefinition` or the audience entry. Test each pillar: a competitor saying the same thing makes it shared, and shared pillars get a tighter claim or move to "table stakes". Pillars must not overlap; if two share a proof point and an outcome, merge them. When fewer than three pillars are provable, ship two and say so in section 3. Do not invent a third.
3. **Build the value ladder under each pillar.** Feature (what it is, with its real name), benefit (what it does for the developer: time saved, risk removed, step skipped), value (what changes for the person or the team they answer to). Each rung is one sentence. A benefit that restates the feature is a gap; rewrite it from the quotes.
4. **Map the proof.** For every claim in the pillars and ladders, name the `proofPoints` entry or research entry, and the places the entry may be used (proof points carry their allowed uses). A claim with no proof moves to "what we do not say" with the evidence that would change that.
5. **Answer the objections.** Take each entry in `objections` for this audience, and add objections the research shows that context lacks. For each: who raises it (the anti-persona), the answer in two sentences at most, and the proof. An answer with no proof reads as defense; mark it "needs proof".
6. **Audit the vocabulary.** Compare how the company talks (existing `messagingPillars`, site and docs wording in earlier artifacts) with how the audience talks (`customerLanguage`, quotes). List words to use (the audience's terms and the product's real names), words to avoid (hype, internal jargon, competitor framings), and "their words to our words" pairs. Propose only additions: never repeat an item already in `wordsToUse` or `wordsToAvoid`. Never use anything in `wordsToAvoid` in the doc itself.
7. **Write the message at four lengths:** about 10, 25, 50 and 100 words. Each uses only claims that have proof, and each is consistent with the core message.
8. **Write what we do not say.** Claims that are unproven, claims about competitors with no source, and framings the audience rejects in research. Each row has a reason.
9. **Draft to the template**, score against the rubric, route by conventions section 6.

## Output

- **Deliverable.** Follows `references/messaging-doc-template.md`, every section in order and within its word range. Match the specificity of `references/example-crateline.md`, not its channel mix, lengths or numbers.
- **Becomes.** One artifact: `save_artifact(type: "messaging", title: "Messaging doc: <audience> <YYYY-MM-DD>", skill_used: "artemis:messaging-doc", tags: ["artemis", "messaging-doc", "<audience slug>"])`. A same-day rerun for the same audience calls `update_artifact`.
- **Context proposal.** Prepared in section 10 of the artifact and filed only after the decision is answered yes: `get_context`, then `propose_context_update` with the complete proposed `messagingPillars` and `keyDifferentiators`, and the additions to `wordsToUse` and `wordsToAvoid`, each with a rationale citing the research entry ids and the artifact link. Never `apply_context_update`.
- **Score.** Against the rubric, routed by conventions section 6.
- **Ends with.** One `yes_no` decision: "Propose this messaging for <audience> to context, and use it as the source for site copy and launch work?", with the score, the biggest reason and the evidence link. `action: { "skill": "messaging-doc", "params": { "step": "propose", "artifact_id": <id> } }`. On a yes, the `decisions` skill or the agent runs the context proposal and calls `complete_decision(id, result_url)` with the proposal link.

## Pitfalls

- Building pillars from the feature list. A pillar is an outcome, and a feature belongs on a rung under it.
- Four pillars where two are provable. Shorter and true beats complete.
- A core message that needs the category explained to make sense.
- Importing the company's own words as the audience's. If a term is not in a quote or `customerLanguage`, mark it as company language.
- Proof used where its entry does not allow it.
- Repeating existing context items in the proposal.
- Writing page copy, subject lines or ads here. Those belong to `site-copy`, `emails` and `ad-creative`.

## Related

- `artemis:positioning-memo`: when positioning is not locked yet.
- `artemis:audiences`: when the audience entry is thin and the ladders cannot be written from it.
- `artemis:site-copy`: turns the messaging into copy per page.
- `artemis:battlecards`: uses the pillars and objection answers against named competitors.
- `artemis:brand-guidelines`: carries the vocabulary into the voice and writing rules.
- `artemis:copywriting`: for single pieces of copy once the messaging exists.
