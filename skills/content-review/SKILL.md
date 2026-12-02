---
name: content-review
description: "When the person wants an editorial pass on a piece of content before it goes anywhere: voice, principles, claims and vocabulary checked against the workspace's context, with numbered findings and replacement text. Also use when they say 'review this draft', 'check this against our voice', 'edit pass on the post', 'is this on brand', 'fact-check the claims in this' or 'can you look this over'. For writing the draft, see content-draft. For line-level copy polish on marketing pages, see copy-editing. For scoring a page's conversion, see cro."
metadata:
  artemis-inputs: "content id, pasted text or URL, audience"
  artemis-reads: "positioning, audience, messaging, voice, proof"
  artemis-pulls: "content"
  artemis-writes: "artifact, task"
  artemis-adapters: "none"
  artemis-output-type: "content-review"
  artemis-public: "false"
  artemis-decision: "none"
---

# Content review

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

## Intake

1. **Context.** `get_context`, then read only: `positioningStatement`, `productCategory`, the audience entry, `messagingPillars`, `keyDifferentiators`, `brandVoice`, `wordsToUse`, `wordsToAvoid`, `customerLanguage`, `proofPoints`.
2. **The piece.** A content id: `get_content`. Pasted text or a URL: use it as given and say it is not a Quiver record. When the piece is in Quiver, `list_content(status: "published")`, then `get_content` on rows tagged with the same audience, gives two or three published pieces to compare voice against.
3. **Memory.** `recall(query: "editorial review", scope: "me")` and `scope: "workspace"` when the memory tools exist: what this person always cuts or always keeps.
4. **Rubric.** Look up the workspace rubric for `content-review` (conventions, section 5); otherwise offer the shipped one in `references/content-review-rubric.md`.
5. **Questions.** Confirm the audience in one line. Ask only when the piece names no audience and context has several: "Which audience is this for?"

## Method

Load `references/method.md` for the claim-classes table and the finding format.

1. **Read it as the audience.** One pass with no marking: what is the piece's claim, who is it for, what does it ask the reader to do? Write those three in a line each. If you cannot, that is finding 1.
2. **Check against principles.** Compare the piece with `positioningStatement`, `messagingPillars` and the principles stated in `brandVoice`. A piece contradicts positioning when it names a category, audience or differentiator the context does not; it drifts when it argues something context neither supports nor rules out. Contradictions are `high`; drift is `medium`.
3. **Check voice.** Compare register, sentence length, person and punctuation against `brandVoice` and the published pieces from intake. Quote the sentence, name the rule it breaks, give a replacement.
4. **Check vocabulary.** Every `wordsToAvoid` hit is `high`. Note where `wordsToUse` and `customerLanguage` would have fit. Find terms the piece uses for the product or the problem that differ from context's terms.
5. **Check claims.** List every figure, name, date, comparison, product behaviour and customer reference. Classify each as sourced (`proofPoints`, a research entry, a cited public source), unsourced or contradicted by context (`references/method.md`). Unsourced and contradicted claims are `high`. Do not search the web to rescue an unsourced claim; list what source would settle it.
6. **Check economy.** Mark paragraphs that repeat another, openings that delay the point, hedges and filler. These are `low` unless they bury the thesis, then `medium`.
7. **Write findings.** Numbered, each with: location (heading and sentence), dimension, severity, the problem in one sentence, replacement text or "cut". Never rewrite whole sections; quote and replace.
8. **Score** against the rubric, fresh: set aside your notes' conclusions and score the piece on the rubric's dimensions. When the `reviewer` agent exists, run it on the piece and the rubric only, then merge its findings with yours by number. In chat, do the same pass inline.
9. **Give the verdict.** At or above `high`: ship, with findings optional. Between: revise, apply the `high` findings and rereview. Below `low`: return to `artemis:content-draft` with this review as the brief. Create one `create_task` per `high` finding that needs a source or a person's decision.
10. **Save.** As in Output. No decision: this skill reviews, it does not approve.

## Output

- **Deliverable.** Follows `references/content-review-template.md`, every section in order and within its word range. Match the specificity of `references/example-grainline.md`, not its lengths or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Content review: <piece title> <YYYY-MM-DD>", skill_used: "artemis:content-review", tags: ["artemis", "content-review", "<audience slug>"])`. Same-day rerun on the same piece: `update_artifact`.
- **Score.** Against the rubric. Because the review is not a gate, the verdict in step 9 replaces a decision. A person reads it and decides in whatever tool holds the draft.
- **Ends with.** No decision. The last lines are the artifact link, the coverage line (what was read; pieces compared; missing fields) and the score.

## Pitfalls

- Rewriting the piece. The review quotes and replaces; the drafter redrafts.
- Rescuing an unsourced claim with a plausible number. List the source that would settle it.
- Calling a banned word fine "in context". Every `wordsToAvoid` hit is listed.
- Reviewing for taste. A finding names a rule from context, the rubric or the claim classes.
- Findings with no location. A finding the author cannot find is not a finding.
- Approving. Nothing here publishes or advances the piece.

## Related

- `artemis:content-draft`: where a piece scoring below `low` goes back to.
- `artemis:copy-editing`: line-level polish of marketing copy.
- `artemis:content-publish`: acts only on a decision answered yes, never on a review.
- `artemis:rubric`: to save and edit the review rubric in the workspace.
