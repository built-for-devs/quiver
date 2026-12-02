---
name: review-sites
description: "When the person wants to know which review sites matter for their category, get listings written, and collect reviews. Also use when they say 'review sites', 'G2 listing', 'we need more reviews', 'how do we get customer reviews', 'listing copy for the review sites', 'which directories do evaluators check', or casually 'do we need to be on g2'. For general directory listings, see directory-submissions. For testimonials used on the site, see case-study."
metadata:
  artemis-inputs: "audience, category terms (optional), sites to consider (optional), customer segments that could be asked"
  artemis-reads: "positioning, audience, competitors, voice, proof, objections"
  artemis-pulls: "research, competitors, quotes"
  artemis-writes: "artifact, task, decision"
  artemis-adapters: "none"
  artemis-output-type: "review-sites-plan"
  artemis-public: "true"
  artemis-decision: "yes_no"
---

# Review sites

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

## Intake

1. **Context.** `get_context`, then read only: `positioningStatement`, `productCategory`, `messagingPillars`, `keyDifferentiators`, the audience entry (`audiences.<slug>`, else `icpDefinition`), `competitiveLandscape`, `whyAlternativesFallShort`, `brandVoice`, `wordsToUse`, `wordsToAvoid`, `customerLanguage`, `proofPoints`, `objections` when present.
2. **Lists.** `list_research_entries` filtered to the audience, read for where evaluators say they look before choosing a tool. `list_competitors` and `get_competitive_intel` for the review sites where competitors are listed and their recorded review counts. `list_quotes` for customer statements that could shape listing copy (never pasted into a listing without consent recorded in the quote).
3. **Memory.** `recall(query: "review sites and reviews", scope: "me")` and `recall(query: "review sites and reviews", scope: "workspace")` when the memory tools exist.
4. **Rubric.** `get_rubric(output_type: "review-sites-plan", audience: <slug>)`. When the workspace has none, offer the shipped one in `references/review-sites-plan-rubric.md`.
5. **Questions.** Ask only what Quiver didn't answer: which customer segments could be asked and who owns the asks, and each site's listing fields and review policy when the person has the pages. Confirm what context says: "Context says the category is schema registries and the audience is data platform engineers. Still right?"

## Method

Load `references/method.md` for the site score and the ask rules.

1. **Collect candidate sites from evidence only.** Three sources: sites the audience names in research entries or quotes, sites where a competitor is listed in competitor intel, and sites the person names. A site with no evidence from any of the three goes in the skipped table as "no evidence". Do not add a site because it is well known.
2. **Get each site's facts from the site.** Listing fields and limits, cost to list, review policy, whether vendors may invite reviews, whether incentives are allowed and under what conditions. The person pastes the guidelines page or gives its URL. A fact not provided is "not stated"; no traffic, ranking or reach figure appears unless it comes from the site or a cited source.
3. **Score each site** on five criteria, 0 to 5 (method.md): audience presence, buying influence, competitor gap, effort and cost, policy fit. Choose the sites at or above 3.5, at most four. A short list the team can maintain beats a long one it can't.
4. **Write listing copy** for each chosen site, in the fields and limits the site states. Claims come from `proofPoints`, `keyDifferentiators` and context only. Use `wordsToUse`, never `wordsToAvoid`, and `customerLanguage` for the problem. Describe what the product does for the audience in the first sentence. Do not write comparison claims about a named competitor unless a proof point supports them.
5. **Design the review collection plan.**
   - **Segments.** Customers who have reached first value, defined by a product event the person names, not by sentiment.
   - **Moment.** The point in the customer's use when the ask is natural (after a successful production deploy, after a support thread closed as resolved).
   - **Channel and owner.** Who sends it and from where; the owner is a named person.
   - **Volume.** Asks per week the owner can send and answer, set by the person.
   - **No gating.** Ask every customer in the segment the same way. Never screen for satisfaction first and route only happy customers to the site; sites prohibit it and it distorts the record.
   - **Incentives.** None by default. When the person proposes one, cite the site's policy for it and have the person confirm it; otherwise leave it out.
6. **Draft the ask.** A message of 60 to 100 words: why this customer, what the review helps other engineers do, a direct link, how long it takes, no scripted rating, no suggested wording.
7. **Plan how reviews are handled.** Every review gets a reply within a stated number of working days from the named owner. Negative reviews: acknowledge the specific issue, say what is true about it, say what the team is doing if anything, never argue; the complaint goes to `artemis:feedback-capture`. Reply drafts follow `brandVoice`.
8. **Set targets from the gap.** The competitor's recorded review count on each site, the workspace's current count (from the person), and a target the person sets. Show the gap as numbers. Targets are the person's; the skill shows the arithmetic.
9. **Save and raise one decision.** The plan, the copy and the asks are one `yes_no`. A yes creates tasks for the owners; nobody submits a listing or sends an ask except the person.

## Output

- **Deliverable.** Follows `references/review-sites-plan-template.md`, every section in order and within its word range. Match the specificity of `references/example-quillbeam.md`, not its sites, lengths or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Review sites plan: <audience name> <YYYY-MM-DD>", skill_used: "artemis:review-sites", tags: ["artemis", "review-sites", "<audience slug>"])`. A same-day rerun for the same audience uses `update_artifact`.
- **Score.** Against the rubric, routed by conventions section 6. Public results always become a decision.
- **Ends with.** One `yes_no` decision: "Approve the G2 and AlternativeTo listings and the review ask plan as drafted?" with the score, the biggest reason and the evidence link (the research entry that named the site).

```json
{
  "type": "yes_no",
  "question": "Approve the G2 and AlternativeTo listings and the review ask plan as drafted?",
  "summary": "Two sites scored 4.0 and 3.8. Asks go to customers who reached first value, 10 per week, from Ines Varga.",
  "artifact_id": "a_c2d771",
  "evidence_url": "https://app.quiver.example/research/re_14",
  "recommend": "yes",
  "reason": "Research entries 14 and 22 name G2 as the place evaluators check; the leading competitor has 214 reviews there.",
  "score": 8,
  "action": { "skill": "review-sites", "params": { "step": "create-tasks", "sites": ["G2", "AlternativeTo"] } }
}
```

On a yes, the carry-out step runs `create_task` for each owner (submit the listing, send the first week's asks) and completes the decision with the task link. The skill never submits a listing or contacts a customer.

When `create_decision` does not exist, end the artifact with the Decisions block from conventions section 9.

End the run with the artifact link, a coverage line (sites with pasted guidelines, sites marked "not stated", competitor counts found), the score and the decisions.

## Pitfalls

- Picking sites by fame instead of evidence that evaluators use them.
- Treating every site as one audience. Team buyers, individual developers and procurement use different sites.
- Listing copy with claims no proof point supports, or with a competitor comparison nobody can verify.
- Gating asks by satisfaction, or suggesting the rating or wording.
- Offering an incentive without the site's policy on it in hand.
- Targets that copy the competitor's count without the owner's capacity to ask.
- Review replies that argue. The reader is the next evaluator, not the reviewer.

## Related

- `artemis:directory-submissions`: listings and directories that aren't review sites.
- `artemis:case-study`: a customer story with the customer's approval, which a review isn't.
- `artemis:feedback-capture`: where negative review content goes.
- `artemis:competitors`: the vs and alternatives pages evaluators land on after a review site.
