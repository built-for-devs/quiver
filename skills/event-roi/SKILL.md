---
name: event-roi
description: "When the person wants to know what an event produced after it ended: cost, contacts, pipeline, content, and whether to go again. Also use when they say 'was the conference worth it', 'event roi', 'how many leads did the booth get', 'cost per lead from the event', 'should we go back to this event', or casually 'did that event pay off'. For choosing events before they happen, see event-brief."
metadata:
  artemis-inputs: "event (name or the event-brief it came from), cost figures or invoices, day rate (optional), collection window end date (optional)"
  artemis-reads: "audience, proof, learnings"
  artemis-pulls: "artifacts, content, campaigns, tasks"
  artemis-writes: "artifact, task, context-proposal, decision"
  artemis-adapters: "crm"
  artemis-output-type: "event-roi"
  artemis-public: "false"
  artemis-decision: "none"
---

# Event ROI

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

## Intake

1. **Context.** `get_context`, then read only: the audience entry (`audiences.<slug>`, else `icpDefinition`), which defines a matching contact; `proofPoints`; `learnings` when present.
2. **Lists.** `list_artifacts` for the `event-brief` that recommended this event (its mode, planned cost, owner and goal) and for earlier `event-roi` reports on this or similar events. `list_content`, keeping rows whose title names the event, then `get_content` for tags that name it (posts, recordings, clips). `get_content_metrics` for each piece found. `list_campaigns` for a campaign record tied to the event. `list_tasks` for follow-up tasks already created.
3. **Adapter.** The workspace's `crm` adapter, with the field mapping from Quiver's `integrations` config: which field marks a contact's source, which values mean the event, which stages exist. When the crm adapter is not connected, stop at method step 3 and say: "This step needs crm (Attio, HubSpot, Airtable, Folk or a Notion database). Connect one and run again."
4. **Memory.** `recall(query: "events", scope: "me")` and `recall(query: "events", scope: "workspace")` when the memory tools exist.
5. **Rubric.** `get_rubric(output_type: "event-roi", audience: <slug>)`. When the workspace has none, offer the shipped one in `references/event-roi-rubric.md`.
6. **Questions.** Ask only what neither Quiver nor the CRM answers: the cost invoices or figures, the day rate (when staff days should become money), and the date the collection window closes. Confirm what the brief says: "The brief recommended sponsoring at Gopherfield with a goal of 40 matching contacts. Still the goal to measure against?"

## Method

Load `references/method.md` for the attribution rules and the ratio formulas.

1. **Find the plan.** Read the event brief for the mode, planned cost and goal. With no brief, ask for the goal in one question and say in the report that no plan existed.
2. **Itemize the cost.** One line per cost: ticket or sponsorship fee, travel, lodging, booth and materials, content production, staff days. Each line is marked actual (invoice or receipt the person gave) or estimate (with its basis). Staff days become money only when the person gives a day rate; otherwise they stay in days beside the money total. Never leave a cost out because it is hard to find; mark it "not provided" and say the ratios are understated.
3. **Pull contacts from the crm adapter.** Use `find` on the event source value from the integrations config and `list by stage` for the stage counts. Report two groups and never add them together:
   - **Sourced:** contacts created with the event as their source during the collection window (event start to the window end date; default window end is 14 days after the event).
   - **Influenced:** contacts that existed before the event and have a recorded event touch (badge scan, meeting booked, session attended) in the CRM.
   Count each group's total, the number that match the audience (title, company size and stack criteria from `audiences.<slug>`), the number that moved at least one stage since the event, and open and closed-won amounts from the CRM as recorded.
4. **Account for content.** List what the event produced: recordings, clips, recap posts, photos used in posts, with the metrics Quiver holds. A piece with no metrics says "no metrics logged".
5. **Compute ratios** with their denominators stated: cost per contact, cost per matching contact, cost per stage move (the stage the workspace calls first value, from the integrations config), cost per opportunity, open pipeline per cost unit. When closed-won is zero or opportunities are under five, say the sample is too small to rank the event against others on pipeline, and rank on cost per matching contact only.
6. **Compare with the plan and with other events.** Planned goal against result; earlier `event-roi` reports on the same event for the same ratios.
7. **Give the verdict.** One of: go again in the same mode; go again in a different mode (name it and why); skip. State the number that decided it and the number that could change it. This is a recommendation inside the report; the run raises no decision.
8. **Follow up.** Contacts in the sourced and matching group with no recorded outreach become one task each batch: `create_task` for the owner, imperative and dated ("Email the 19 matching Gopherfield contacts with no outreach recorded"). The skill never contacts anyone.
9. **Learnings.** When the result confirms or contradicts what the workspace believes about events or this audience, `propose_context_update` on `learnings` with the complete proposed list and a rationale that cites the report. Call `get_context` first and do not repeat an existing item.

## Output

- **Deliverable.** Follows `references/event-roi-template.md`, every section in order and within its word range. Match the specificity of `references/example-hollowpine.md`, not its lengths, ratios or figures.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Event ROI: <event> <YYYY-MM-DD>", skill_used: "artemis:event-roi", tags: ["artemis", "event-roi", "<audience slug>"])`. The report is updated with `update_artifact` when counts change (for example when open opportunities close); each update restates the "as of" date.
- **Score.** Against the rubric, routed by conventions section 6.
- **Ends with.** No decision when the score is at or above the high line. Between the lines or below after one redraft, one `answer` decision: "The Gopherfield report scored 6 of 10; the weakest dimension is cost completeness. Which invoices are missing?"

End the run with the artifact link, a coverage line (crm fields used, invoices provided, content metrics found, earlier reports found), the score and the decisions block when there is one.

## Pitfalls

- Adding sourced and influenced contacts. They answer different questions.
- Cost per contact as the headline. A booth scans anyone; the matching count decides.
- Leaving out staff days. An event the team staffs with six people for three days is not cheap because the fee was small.
- Calling open pipeline return. Open amounts are not revenue; label them open.
- Ranking events on a handful of opportunities.
- Treating a verdict as final. State the figure that would change it.
- Contact lists in the artifact. Show counts and the follow-up task; leave names in the CRM.

## Related

- `artemis:event-brief`: choosing events and modes, which reads this report on the next brief.
- `artemis:talk-and-workshop`: when the verdict is to speak instead.
- `artemis:revops`: when the CRM stage mapping needs work.
- `artemis:content-strategy`: where event content fits the calendar.
