---
name: pitch
description: "When the person wants an investor or partner narrative built from positioning and proof: the problem, why now, the product, the traction and fundraising metrics, the market, the model and the ask. Also use when they say 'investor narrative', 'pitch story', 'fundraising metrics', 'partner pitch', 'one-pager for investors', 'what numbers do investors want', or the casual 'i have an investor call, help me tell the story'. For sales decks and one-pagers aimed at buyers, see sales-enablement. For choosing positioning, see positioning-memo."
metadata:
  artemis-inputs: "reader (investor or partner), purpose, ask (round and use of funds, or the partnership proposal), audience (the customer audience the story centers on), metrics the person supplies"
  artemis-reads: "positioning, audience, messaging, competitors, voice, proof, hypotheses, learnings"
  artemis-pulls: "research, quotes, competitors, metrics, artifacts"
  artemis-writes: "artifact, task, decision"
  artemis-adapters: "analytics (optional)"
  artemis-output-type: "pitch"
  artemis-public: "true"
  artemis-decision: "yes_no"
---

# Pitch

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

The pitch is a narrative document for one reader, an investor or a partner. It builds the story from positioning, proof and research, and reports the fundraising metrics (growth, satisfaction, retention, engagement, unit economics) with a status on every number: measured, provided or missing. It sends nothing. A yes on the decision marks the narrative approved for the person to share.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, `productCategory`, `coreProblem`, the audience entry (`audiences.<slug>`, else `icpDefinition`), `messagingPillars`, `keyDifferentiators`, `competitiveLandscape`, `whyAlternativesFallShort`, `brandVoice`, `wordsToUse`, `wordsToAvoid`, `customerLanguage`, `proofPoints`, `activeHypotheses`, `learnings`.
2. **Lists.** `list_research_entries` and `list_quotes` for the customer audience: the problem in their words, and satisfaction evidence from surveys and interviews. `list_competitors` for the alternatives. `get_metrics` for numbers earlier runs recorded, with their dates. `list_artifacts(type: "pitch_deck")` for an earlier pitch, and `list_artifacts(type: "positioning")` for the latest memo.
3. **Analytics (optional).** When the workspace's `analytics` adapter is connected, read growth, retention and engagement from it, for the periods the person names. When it is not, say: "This step needs analytics (PostHog, GA4 or Plausible) to read growth, retention and engagement from product data. Without it, those rows use numbers you provide, marked as provided." Continue.
4. **Memory.** `recall(query: "pitch", scope: "me")` and `recall(query: "pitch", scope: "workspace")` when the memory tools exist.
5. **Rubric.** `get_rubric(output_type: "pitch", audience)`. When there is none, offer the shipped one in `references/pitch-rubric.md`.
6. **Questions.** Ask only what Quiver and analytics didn't answer: who the reader is and the one action wanted from them, the ask (round size, use of funds, or the partnership proposal), and the numbers only the company holds (satisfaction scores, CAC, gross margin, payback, team). Confirm what context settles: "Context says the product is `<statement>` for `<audience>`. Telling the story around that?"

## Method

Load `references/method.md` for the metric definitions, the number-status rules and the hard-question list.

1. **Fix the reader and the action.** An investor reads for a decision to take a meeting or to commit. A partner reads for a reason to start a joint step. State the one action wanted in the title block. Investor mode uses the market, model and ask sections; partner mode swaps them for what each side brings and the first joint step.
2. **Collect the numbers and give each a status.** For the five metric groups (growth, satisfaction, retention, engagement, unit economics), list the metrics method.md defines. Each number is **measured** (read from the analytics adapter or `get_metrics`, with source and period), **provided** (the person typed it, with who holds the source) or **missing**. Never estimate, round up or fill a gap with an industry figure. A missing metric stays visible in the table and becomes a task; the narrative does not mention it as if it existed.
3. **Write the problem in the customer's words.** From quotes and research entries for the audience. Two or three rows, each sourced. The problem is stated as what the developer does and what it costs them, not as a market gap.
4. **State why now.** One to three changes that make this the time to build or buy, each with a source and a date: a platform release, a pricing change, a regulation, a shift the research shows. A why-now with no verifiable change is cut.
5. **State the product and its position.** The `positioningStatement` and three plain lines on how it works, taken from messaging and proof. Use `wordsToUse`; never `wordsToAvoid`.
6. **Write the competition honestly.** Alternatives from research first (do nothing, in-house, open source, platform features), then named competitors. For each, where it is ahead and where the product is ahead, with evidence. A reader who finds a competitor you left out stops trusting the document.
7. **Report traction.** The metrics table with trend direction and one sentence on what is behind each number. Cohort or period stated. Lead with the strongest measured number, not the largest.
8. **Market and model (investor mode).** Market size only from a cited source, or built bottom-up from counts the person provides (audience size times price). Otherwise mark `needs source` and leave the figure out. Unit economics come from the person; show the formula used.
9. **Explain how developers adopt it.** From `learnings` and research: the channels and motions that have produced users, with the metric each produced. Do not list channels that have not been tried.
10. **Add the team** only from what the person provides. Quiver holds no team record; do not infer one.
11. **State the ask.** Exactly as the person gave it. For a partner, the proposal and the first joint step with an owner on each side.
12. **Answer the hard questions.** Five to eight questions this reader will ask (method.md lists them), each with an answer and its proof, or the plain statement that there is no answer yet.
13. **Run a number check.** Every figure in the narrative must match a row in the traction or market tables and carry the status. Remove any that do not.
14. **Draft to the template**, score against the rubric, route by conventions section 6.

## Output

- **Deliverable.** Follows `references/pitch-template.md`, every section in order and within its word range. Match the specificity of `references/example-quillstream.md`, not its channel mix, lengths or numbers.
- **Becomes.** One artifact: `save_artifact(type: "pitch_deck", title: "Pitch: <reader> <YYYY-MM-DD>", skill_used: "artemis:pitch", tags: ["artemis", "pitch", "<audience slug>"])`. A same-day rerun for the same reader calls `update_artifact`.
- **Tasks.** `create_task` for each missing metric, with the owner who holds the data and the exact figure and period needed.
- **Score.** Against the rubric, routed by conventions section 6.
- **Ends with.** One `yes_no` decision: "Approve this pitch narrative for <reader> as drafted, for you to share?", with the score, the biggest reason and the evidence link. `action: { "skill": "pitch", "params": { "step": "approve", "artifact_id": <id> } }`. On a yes, the `decisions` skill or the agent calls `update_artifact_status` to move the artifact to the workspace's approved status and `complete_decision(id, result_url)` with the artifact link. The skill never sends the document or contacts the reader.

## Pitfalls

- A number with no status. Investors check, and one wrong figure discredits the rest.
- Filling a missing metric with a benchmark or an estimate.
- Market size from a headline report with no method. Use a cited source or a bottom-up count.
- Leading with the largest number when the strongest number is the retained one.
- Leaving out the competitor the reader already knows.
- A why-now that has no dated change behind it.
- Using the sales deck's claims. A buyer needs a reason to buy; an investor needs a reason to believe the company will grow, and the claims differ.
- Describing the team from guesses.

## Related

- `artemis:positioning-memo`: when the position the pitch depends on is not chosen.
- `artemis:messaging-doc`: supplies the product lines and proof.
- `artemis:weekly-report`: keeps the metrics snapshots the pitch reads current.
- `artemis:sales-enablement`: buyer-facing decks and one-pagers.
