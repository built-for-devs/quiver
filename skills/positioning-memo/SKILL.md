---
name: positioning-memo
description: "When the person wants to decide how the product is positioned: which category to claim, against which alternatives, for which audience, backed by which proof. Also use when they say 'positioning options', 'how should we position this', 'who are we really competing with', 'pick a category', 'reposition the product', or the casual 'we keep describing ourselves differently, help'. For turning a chosen positioning into pillars and vocabulary, see messaging-doc. For per-competitor sales cards, see battlecards."
metadata:
  artemis-inputs: "audience, trigger (new product, repositioning, new audience), constraints (categories or claims that are ruled out)"
  artemis-reads: "positioning, audience, messaging, competitors, voice, proof, objections, switchingDynamics, learnings"
  artemis-pulls: "research, quotes, competitors, artifacts"
  artemis-writes: "artifact, context-proposal, task, decision"
  artemis-adapters: "none"
  artemis-output-type: "positioning-memo"
  artemis-public: "true"
  artemis-decision: "pick_one"
---

# Positioning memo

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

The memo lays out three or four positioning options for one audience, scores them against the evidence in Quiver, recommends one and says why, and ends with a `pick_one` decision. The pick becomes a context proposal. Nothing is applied to context by this skill.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, `productCategory`, `coreProblem`, the audience entry (`audiences.<slug>`, else `icpDefinition`), `messagingPillars`, `keyDifferentiators`, `competitiveLandscape`, `whyAlternativesFallShort`, `brandVoice`, `wordsToUse`, `wordsToAvoid`, `customerLanguage`, `proofPoints`, `objections`, `switchingDynamics`, `learnings`. When `objections`, `switchingDynamics` or `learnings` is absent, say which one in the coverage line and continue.
2. **Lists.** `list_research_entries` filtered to the audience, then `get_research_entry` for each entry the memo cites. `list_quotes` for the audience. `list_competitors`, then `get_competitor` and `get_competitive_intel` for each competitor that appears in research or quotes. `list_artifacts(type: "positioning")` for earlier memos on this audience, and `get_context_history` for how `positioningStatement` has changed, so the memo doesn't re-propose a position the workspace already tried and dropped.
3. **Memory.** `recall(query: "positioning memo", scope: "me")` and `recall(query: "positioning memo", scope: "workspace")` when the memory tools exist. Use what comes back to adjust how the memo is written (length, how options are labelled), never what the product is.
4. **Rubric.** `get_rubric(output_type: "positioning-memo", audience)`. When the workspace has none, offer the shipped one in `references/positioning-memo-rubric.md` (conventions, section 5).
5. **Questions.** Ask only what Quiver didn't answer. The three that usually remain: what triggered the memo, which categories or claims are ruled out, and which alternatives buyers use when research is silent. Draft first: when the request states the trigger (for example "we lost four of seven deals to in-house scripts"), that is the trigger; ruled-out categories default to "none stated"; alternatives come from research, quotes and what the person said. Each default is a one-line assumption in the memo's Open decisions, and the memo is still written, scored and decided. Ask before drafting only when there is no audience at all. When context answers one, confirm it in one line: "Context says the audience is platform engineers at API companies and the current position is 'webhook delivery'. Still the starting point?"

## Method

Load `references/method.md` for the scoring table, the option frames and a worked tie-break.

1. **Fix one audience and one trigger.** Positioning belongs to one audience. If two audiences would pick different options, write one memo per audience and say in section 1 of each that the other exists. Never blend them into one statement. The trigger (new product, a loss pattern, a new audience, a competitor move) decides which evidence matters most; name it in the title block.
2. **Build the alternatives list from buyer behavior first.** Start with what research entries, quotes and `switchingDynamics` say people use instead: do nothing, a spreadsheet or script, an in-house build, an open-source project, a feature of a platform they already pay for, an adjacent tool, a named competitor. Then add the competitors from `list_competitors` that nobody in research mentioned and mark them "listed, no buyer evidence". A competitor with no buyer evidence cannot be the leading alternative in any option.
3. **List what the product has that the alternatives don't.** Take `keyDifferentiators` and `proofPoints`, and add anything the research shows buyers valuing. For each attribute name which alternatives lack it. An attribute with no entry in `proofPoints` and no research entry goes in the "needs proof" column, not into an option's claim.
4. **Translate each attribute into value in the audience's words.** Use `customerLanguage` and quotes. Test: would the audience say this sentence about the problem? If the only phrasing available is the company's, mark the value "company words" and score it down on True.
5. **Find who cares most.** From research, name the segment that feels the problem most often and most sharply, and the anti-persona from `objections` who gets little value. Best-fit customers decide the option's "for whom".
6. **Write the options.** When the person brings their own current descriptions ("we describe ourselves three different ways"), those descriptions are the candidate options: call `get_context_history` and check each against past `positioningStatement` and `productCategory` values, noting which was tried, when and whether it was dropped, before scoring. Otherwise three, one per frame, unless evidence rules a frame out: (a) the category buyers already search for, against the leading alternative; (b) a narrowed subcategory where the product wins clearly; (c) a new category, only when buyers describe a job no existing category names. When `positioningStatement` exists, add "Keep current" as a scored baseline and as a decision option. Options must differ in category, audience slice or leading alternative; two options that differ only in wording are one option. When evidence supports only two frames, write two and give the reason a third fails.
7. **Score every option on five criteria**, 0 to 5 each: True, Different, Valued, Provable, Winnable (definitions in `references/method.md`). Write one sentence of evidence per score. Do not score from impressions.
8. **Recommend.** The recommended option is the top score. When the top two are within two points, prefer the higher Provable, then the higher True. If the recommendation is not the top score, say why in one sentence; a reader must not find the mismatch alone.
9. **Write down what was skipped.** Every ruled-out frame, category name and variant gets a row with a reason and the evidence. A skipped option with no reason is a gap the next reader will reopen.
10. **List the claims that need proof**, each with the evidence that would settle it and an owner. Each becomes a task after the pick.
11. **Draft to the template**, then score against the rubric and route (conventions, section 6).

## Output

- **Deliverable.** Follows `references/positioning-memo-template.md`, every section in order and within its word range. Match the specificity of `references/example-lumen-relay.md`, not its channel mix, lengths or numbers.
- **Becomes.** One artifact: `save_artifact(type: "positioning", title: "Positioning memo: <audience> <YYYY-MM-DD>", skill_used: "artemis:positioning-memo", tags: ["artemis", "positioning-memo", "<audience slug>"])`. A same-day rerun for the same audience calls `update_artifact` on the one already saved.
- **Unattended runs (conventions 11a).** Never end on questions. Build the alternatives list, write and score the options, list skipped options and every assumption under Open decisions, raise one `answer` decision per assumption that changes the pick, and still end with the `pick_one` decision below. When the workspace has no `positioning-memo` rubric, score against the shipped `references/positioning-memo-rubric.md` and say so in the score line.
- **Score.** Against the rubric, routed by conventions section 6. Below `low` after one redraft, the decision is still created, with the score and the biggest reason in `reason`.
- **Ends with.** One `pick_one` decision. `create_decision(type: "pick_one", question: "Which positioning should <audience> hear first: A, B, C or keep current?", summary: <the recommendation and its score in two lines>, artifact_id, evidence_url: <the strongest research entry link>, recommend: <option label>, reason: <one line>, score, options: <the option labels with each one's statement>, action: { "skill": "positioning-memo", "params": { "step": "propose", "artifact_id": <the artifact id> } })`.

  Without `create_decision`, end the artifact and the session with the conventions Decisions block, one line, and list the options as sub-bullets under it:

  ```
  ## Decisions
  - D1 | pick_one | positioning-memo | Which positioning should platform engineers hear first: A, B, C or keep current? | recommend: B | reason: only option where every claim has a proof point | score: 8/10 | evidence: https://quiver.example/research/42 | artifact: https://quiver.example/artifacts/118
    - A: Webhook delivery service for API providers
    - B: Delivery guarantees as an API for platform teams
    - C: Event reliability layer
    - Keep current: Webhook delivery for developers
  ```

- **On the answer.** The `decisions` skill, or the agent's carry-out, calls this skill with `step: "propose"`. It then:
  1. Calls `get_context`, then `propose_context_update` with the complete proposed `positioningStatement` (and `productCategory` and `coreProblem` when the chosen option changes them), a rationale citing the research entry ids and the memo link. "Keep current" files no proposal.
  2. Proposes additions to `objections` and `switchingDynamics` when the research behind the memo shows entries context lacks, never repeating existing items.
  3. Calls `create_task` once per claim in the "needs proof" table, with the owner and a concrete evidence request.
  4. Calls `complete_decision(id, result_url)` with the context proposal link.

## Pitfalls

- Treating the competitor list as the alternatives list. Buyers' real alternatives are often a script, a spreadsheet or a feature of a tool they already pay for.
- Options that differ only in adjectives. Test each pair on category, audience slice and leading alternative.
- Claiming a category because it sounds larger. If buyers do not search for it or describe the job in it, Winnable is low.
- Letting an attribute into a claim with no proof point. Put it in the needs-proof table.
- Writing pillars, taglines or page copy in the memo. That is `messaging-doc` and `site-copy`.
- Re-proposing a position from `get_context_history` that the workspace dropped, without saying what changed.
- One memo that blends two audiences.

## Related

- `artemis:messaging-doc`: after the pick, turns the position into pillars, vocabulary and proof.
- `artemis:audiences`: when the memo shows the audience block is thin or wrong.
- `artemis:battlecards`: per-competitor cards once the position is chosen.
- `artemis:product-marketing`: the broader context document the memo feeds.
- `artemis:competitor-profiling`: when a competitor in the alternatives list needs a full profile first.
- `artemis:customer-research`: when the evidence base is too thin to score Valued or True.
