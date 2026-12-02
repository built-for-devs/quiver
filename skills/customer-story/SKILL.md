---
name: customer-story
description: "When the person wants shorter proof pieces drawn from research quotes: proof lines, quote cards, mini stories and quotes mapped to objections. Also use when they say 'what can we say about what customers told us', 'pull the best quotes from the interviews', 'one-line proof for the homepage', 'quote cards', 'something short for the sales team', or, casually, 'got some good customer quotes, what do we do with them'. For a full result-led story with post sets, see case-study. For the interviews themselves, see customer-research."
metadata:
  artemis-inputs: "audience, quote or research entry ids (optional), formats wanted (optional), uses (optional: website, sales, outbound, social)"
  artemis-reads: "positioning, audience, messaging, voice, proof"
  artemis-pulls: "research, quotes, content"
  artemis-writes: "content, context-proposal, task, decision"
  artemis-adapters: "none"
  artemis-output-type: "customer-story"
  artemis-public: "true"
  artemis-decision: "yes_no"
---

# Customer story

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, the audience entry, `messagingPillars`, `brandVoice`, `wordsToUse`, `wordsToAvoid`, `customerLanguage`, `proofPoints`.
2. **Quotes and research.** `list_quotes` for the audience, then `list_research_entries` for the entries those quotes came from and `get_research_entry` on each one used. The piece's facts come from those entries and nothing else.
3. **Existing pieces.** `list_content` for earlier proof pieces and case studies for the same speakers, so a quote is not used twice for the same claim and so a speaker's permission already on record is reused.
4. **Memory.** `recall(query: "customer stories", scope: "me")` and `recall(query: "customer stories", scope: "workspace")` when the memory tools exist.
5. **Rubric.** Look up the workspace rubric for `customer-story` (conventions, section 5). When there is none, offer the shipped one in `references/customer-story-rubric.md`.
6. **Questions.** Ask only what Quiver didn't answer: where the pieces will be used, and permission status for any speaker whose record has none. Confirm the rest: "Quotes Q-14, Q-19 and Q-22 are from the three Sundial interviews, all backend developers. Use those?"

## Method

Load `references/method.md` for the quote rules, the four formats and the attribution levels.

1. **Choose quotes that carry an event.** A usable quote names something that happened: "we deleted the retry cron" or "the page stopped waking me". Praise ("great tool") is not used. Rank candidate quotes by how specific the event is and how close the speaker is to the audience.
2. **Name the claim each quote proves.** One claim per quote, tied to a `messagingPillars` entry. A quote that proves nothing the context claims is set aside; one that contradicts a claim goes to `propose_context_update` as a `learnings` entry with the research entry cited.
3. **Check permission and attribution level.** For each speaker, the record or research entry says named, role-only, or anonymous, and for which uses. No record means `pending`. A piece for a use the speaker did not allow is not written.
4. **Handle the words exactly.** Quote exactly. Trims are marked with an ellipsis in brackets. Never merge two quotes, correct grammar silently or combine words from two sentences. If a quote contains a word from `wordsToAvoid`, either do not use it or ask the speaker for a paraphrase they approve; never edit it.
5. **Write the four formats.** Proof line (25 words or fewer), quote card, mini story (120 to 180 words), sales pull (the quote with the objection it answers). Write only the formats the quotes can support; a thin quote gets a quote card and no story.
6. **Check every fact.** Every number, product name or event in a piece traces to the research entry. A number in a quote stays in the quote; it is not restated as a claim unless the speaker's results are in the entry with a baseline and period.
7. **Place each piece.** Map each to a use (website, sales deck, outbound, social) that its permission allows. A piece whose quote is `pending` is listed with its blocker.
8. **Feed context.** Phrases buyers used that are missing from `customerLanguage`, and approved results with evidence, go to `propose_context_update`. Call `get_context` first and never repeat an existing item.
9. **Suggest the longer piece.** If one speaker has measured results, approval and a full interview, say so and name `artemis:case-study`; do not stretch a mini story into a case study.

## Output

- **Deliverable.** Follows `references/customer-story-template.md`, every section in order and within its word range. Match the specificity of `references/example-sundial.md`, not its lengths, channels or numbers.
- **Becomes.** One content record: `save_content(content_type: "other", title: "Customer stories: <audience slug> <YYYY-MM-DD>", body, tags: ["artemis", "customer-story", "<audience slug>"])`, which saves a draft. A same-day rerun uses `update_content`.
- **Score.** Against the rubric, routed by conventions section 6.
- **Ends with.** One `yes_no` decision: "Publish these <n> proof pieces for <uses> as drafted?", with the score, the biggest reason, and the evidence link (the research entry with the most-used quote). Pieces whose permission is `pending` are excluded from the decision and listed as blocked.

## Pitfalls

- Using praise as proof. A quote with no event proves nothing a reader can check.
- Stitching two sentences from different parts of an interview into one quote.
- Restating a speaker's number as the company's claim.
- Using a role-only speaker's name because the interview had it.
- A mini story that adds detail the interview does not hold.
- Writing five formats from one thin quote.

## Related

- `artemis:case-study`: the full result-led story with post sets.
- `artemis:customer-research`: more interviews, and the permission questions to ask in them.
- `artemis:sales-kit`: places quote pulls beside the objections they answer.
- `artemis:copywriting`: website copy that uses the approved pieces.
