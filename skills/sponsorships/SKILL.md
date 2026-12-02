---
name: sponsorships
description: "When the person wants a shortlist of creators and newsletters whose audience matches, ranked on published numbers only, with a pitch draft for each. Also use when they say 'who should we sponsor', 'find newsletters our audience reads', 'creator sponsorship shortlist', 'sponsor a youtube channel', 'draft a sponsorship pitch', or 'is this newsletter worth buying a slot in'. With Treg connected, follower and audience data per creator is added. For events and conference sponsorship, see event-brief. For podcasts, see podcast-outreach. For press, see pr."
metadata:
  artemis-inputs: "audience, goal, budget_ceiling, formats, candidates"
  artemis-reads: "positioning, audience, messaging, voice, proof, competitors"
  artemis-pulls: "research, competitors, campaigns, content-metrics, quotes"
  artemis-writes: "artifact, task, decision"
  artemis-adapters: "treg (optional)"
  artemis-output-type: "sponsorship-shortlist"
  artemis-public: "true"
  artemis-decision: "per-item yes_no"
---

# Sponsorships

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

This skill shortlists and drafts. It never contacts a creator, never agrees a price and never spends. Each pitch is a decision to contact. A purchase is a separate decision raised after the creator replies with terms.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, `coreProblem`, the audience entry, `messagingPillars`, `brandVoice`, `wordsToUse`, `wordsToAvoid`, `customerLanguage`, `proofPoints`, `competitiveLandscape`.
2. **Lists.**
   - `list_research_entries` and `list_quotes` filtered to the audience: where they say they learn, whom they follow, "I found you through" answers.
   - `list_competitors` and `get_competitive_intel`: competitor sponsorships already seen.
   - `list_campaigns` and `get_content_metrics` for earlier sponsorships and what they returned.
3. **Memory.** `recall(query: "sponsorships", scope: "me")` and `recall(query: "sponsorships", scope: "workspace")` when the memory tools exist. Budget rules, creators the team will not work with and approval rules come back here.
4. **Rubric.** Look up the workspace rubric for `sponsorship-shortlist` (conventions, section 5). When there is none, offer the shipped one in `references/sponsorship-shortlist-rubric.md`.
5. **Adapter.** The `treg` adapter (optional). With it, each shortlisted creator gets follower counts and audience data from the profile providers, labeled as Treg data with the call's date. Paid Treg calls follow conventions section 10: when the estimate for the run is under the `treg` `fields.cap_usd_per_run` the person set in onboarding (`get_integrations(category: "treg")`), that cap is a standing approval and the calls run, with the estimate, the cap and the actual cost recorded in the run's finding (`run_finished` `summary`) and in the coverage line; at or over the cap, or with no cap set, no paid call runs without a `yes_no` decision, naming the calls, the estimate and the cap (or "No per-run cap is set."), answered yes. Without it, the shortlist uses only numbers the creator publishes: say that in the coverage line, and say that Treg would add follower and audience data per creator.
6. **Questions.** Ask only what Quiver didn't answer:
   - The goal (sign-ups, trials, awareness among a named audience) and its one measure.
   - A budget ceiling, if there is one. Without one, rank on fit and evidence and show prices without a total.
   - Candidates the person already has, with the media kit or the page text pasted. No declared tool reads a link.
   - Confirm the audience in one line rather than asking again.

## Method

Load `references/method.md` for the scorecard, the number rules and the pitch form.

1. **Define a match.** From research and quotes, write what the audience reads, watches and follows, in their words, with the entries cited. A creator matches when the audience says they read them, or when the creator's published description of their readers fits the audience entry on role and problem.
2. **Build the candidate list from Quiver and the person.** Sources, in order: research entries and quotes naming where the audience learns; competitor sponsorships in `get_competitive_intel` and research; earlier campaigns; the person's list. There is no discovery tool. When the list has fewer than three candidates, say so and ask for names rather than inventing them.
3. **Record published numbers only.** For each candidate, a number goes in the table only with its source (media kit, the creator's own page or a pasted public stat), the date read and the label `published`. With Treg, add a second column labeled `Treg` with the call's date. A number from memory or inference is never entered. A missing number is `none published`.
4. **Compute economics only from published inputs.** Price per 1,000 subscribers or followers needs a published price and a published count. Show the formula and the inputs. Do not call it CPM, because opens and views are not known.
5. **Score each candidate** with the four criteria in `references/method.md`: audience match, evidence quality, format fit, price clarity. Candidates at 14 or more of 20 are shortlisted, at most eight. The rest go under skipped options with the reason.
6. **Check risks.** Does the creator disclose sponsorships? Are published numbers old (read date and the date on the media kit)? Does a competitor sponsor them heavily? Any creator the memory says to avoid is removed.
7. **Respect the budget.** When a ceiling is given, show the running total of each creator's lowest published price in rank order and mark where it crosses the ceiling. Never trim or estimate a price.
8. **Draft one pitch per shortlisted creator.** Short, specific to their stated audience, one ask: rates, availability and the audience data they share with sponsors. A reference to a recent issue or video appears only when the person supplied it. Claims about the product come from `proofPoints`. One link.
9. **Plan tracking.** A dedicated URL with UTMs per placement, and the measure from step 1. State the baseline from `get_content_metrics` or "no baseline".
10. **Score and route** by conventions section 6.

## Output

- **Deliverable.** Follows `references/sponsorship-shortlist-template.md`, every section in order and within its word range. Match the specificity of `references/example-kiln.md`, not its lengths, channels or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Sponsorship shortlist: <audience> <YYYY-MM-DD>", skill_used: "artemis:sponsorships", tags: ["artemis", "sponsorships", "<audience slug>"])`. A same-day rerun for the same audience calls `update_artifact`. `create_task` for each missing number the creator could supply (rate card, audience geography).
- **Score.** Against the rubric, routed by conventions section 6.
- **Ends with.** One `yes_no` decision per shortlisted creator, in rank order: "Contact Ana Souza at The Deploy Log to ask for rates and availability, with this pitch?" Each carries `recommend`, `reason`, `score`, and `evidence_url` (the media kit or the research entry showing the audience reads them). No adapter sends the message, so the action is a handoff:

```json
{
  "skill": "decisions",
  "params": {
    "mode": "handoff",
    "artifact_id": "art_f3a190",
    "creator": "The Deploy Log",
    "channel": "email"
  }
}
```

  A yes hands the pitch text to the person to send. The person gives the link or a note once sent, and the `decisions` skill completes the decision with it.

## Pitfalls

- A subscriber count from memory or a guess. Without a source and a date it is not entered.
- Calling price per subscriber a CPM.
- Shortlisting by size when the audience does not match.
- A pitch that reads the same for every creator.
- Putting a price in a pitch or agreeing terms. The ask is for their rates.
- A shortlist of creators the team has no evidence its audience reads. Say the evidence is thin and ask for names.

## Related

- `artemis:event-brief`: events scored attend, speak or sponsor.
- `artemis:podcast-outreach`: shows where the audience listens, with pitch drafts.
- `artemis:public-relations`: press angles and outlets.
- `artemis:influencer-marketing`: longer creator programs.
- `artemis:decisions`: answers each contact decision and records the sent pitch.
