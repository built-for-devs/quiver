---
name: advisory-board
description: "When the person wants to set up or run an advisory board of customers, practitioners or open-source maintainers for a developer product: who to invite, what to ask them, how often to meet, how to prepare each meeting and how to follow up. Also use when they say 'customer advisory board', 'developer council', 'who should advise us', 'prep the advisory call', or 'what do we do with the advisor notes'. For one-off customer interviews, see interview-guide. For a champion or ambassador program, see ambassador-program."
metadata:
  artemis-inputs: "audience, board purpose, candidate source, meeting cadence, meeting notes or transcript"
  artemis-reads: "positioning, audience, voice, proof, hypotheses, objections"
  artemis-pulls: "research, quotes"
  artemis-writes: "artifact, research, task, context-proposal, decision"
  artemis-adapters: "crm, email, meetings (optional)"
  artemis-output-type: "advisory-board-plan"
  artemis-public: "true"
  artemis-decision: "yes_no"
---

# Advisory board

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, `productCategory`, the audience entry, `brandVoice`, `wordsToUse`, `wordsToAvoid`, `proofPoints`, `activeHypotheses`, `objections`.
2. **Lists.** `list_research_entries` filtered to the audience, including any entry from an earlier board meeting. `list_quotes` for people who already said something specific enough to invite.
3. **Memory.** `recall(query: "advisory board", scope: "me")` and `recall(query: "advisory board", scope: "workspace")` when the memory tools exist.
4. **Rubric.** Look up the workspace rubric for `advisory-board-plan` (conventions, section 5). When there is none, offer the shipped one in `references/advisory-board-rubric.md`.
5. **Mode.** Setup (no board artifact exists), meeting prep (a board artifact exists and a meeting is named), or follow-up (notes or a transcript are passed in). `list_artifacts` filtered by the tag `advisory-board` shows which.
6. **Questions.** Ask only what Quiver didn't answer: the decisions the team wants advice on, the number of seats, and what the team can offer members. Confirm context in one line: "Context says the audience is platform engineers at companies with 50 to 500 engineers. Should the board come from that audience?"

## Method

Load `references/method.md` for the seat mix, the conflict check, the charter wording and the note-to-position procedure.

1. **Name the decisions.** A board advises on decisions the team has not made. Ask for two to four. If the team would not change its mind on any of them, the thing being described is a community event, not a board; say so and point to `artemis:community-marketing`.
2. **Design the seats.** Six to twelve seats, each with a profile and the reason it exists: users by stack and size, a skeptic, someone who evaluated and chose a competitor (from win-loss research when it exists), and for open-source products a maintainer of an adjacent project. A board of only heavy users advises toward more of what they already have.
3. **Find candidates.** Use the workspace's `crm` adapter to list contacts by stage and read fields for role, company, usage and last contact. Add people from `list_quotes` and research entries. Missing `crm` adapter: stop here and say "This step needs crm (Attio, HubSpot, Airtable, Folk or a Notion database). Connect one and run again." Return the plan with sections 1 and 2.
4. **Check conflicts.** For each candidate: employer is a competitor, an investor or a vendor; the person is an employee, contractor or paid advisor; their employer restricts outside advisory roles or gifts. Conflicts are flagged with the evidence; the team decides.
5. **Write the charter.** Term, time commitment, what members get, what they do not get (no veto, no guarantee a recommendation is followed), confidentiality, how a member leaves. State only what the team has stated. Anything else becomes an open decision. Do not invent compensation.
6. **Set cadence and format.** Meeting rhythm from the person. One decision per half of the meeting, pre-read before, notes owner named, an async channel between meetings.
7. **Build the meeting pack (prep mode).** Pull research and feedback since the last meeting and the active hypotheses. For each decision asked: the question in the audience's own words (`customerLanguage`), the material shown, minutes, who leads. Pre-read of two pages at most. Sending the pre-read to members is a decision.
8. **Follow up (follow-up mode).** From notes or a transcript (the `meetings` adapter when connected, otherwise pasted notes), write each member's position per decision, the dissent, and what the team will do. Save a research entry with `save_research_entry`. Create tasks with owners for each commitment. Where the advice changes a fact about the product or audience, call `propose_context_update` with the evidence. Draft the "you said, we did" message to members; it goes out only on a decision.
9. **Keep records.** `advisor_status` and `last_meeting_attended` in the CRM, through the field mapping in the `integrations` config.
10. **Score and save.** Fill `references/advisory-board-template.md`, score against the rubric and route by conventions section 6.

## Output

- **Deliverable.** Follows `references/advisory-board-template.md`, every section in order and within its word range. Match the specificity of `references/example-fennick.md`, not its lengths, channels or numbers.
- **Becomes.** One artifact per board: `save_artifact(type: "other", title: "Advisory board: <board name> <YYYY-MM-DD>", skill_used: "artemis:advisory-board", tags: ["artemis", "advisory-board", "<audience slug>"])`. Runs on an existing board call `update_artifact` on it: prep replaces section 6, follow-up appends rows to section 7. Research from meetings goes to `save_research_entry`; commitments become `create_task`; advice that changes product or audience truth becomes `propose_context_update`.
- **Score.** Against the rubric, routed by conventions section 6. The result contacts outside people, so it always becomes a decision.
- **Ends with.** D1, a `yes_no`: "Adopt this advisory board plan as drafted?" with the score, the biggest reason and the evidence link. In prep mode: "Send the pre-read to the 7 members as drafted?" In setup mode, one `yes_no` for the invitation batch: "Send the 8 invitations as drafted?" In follow-up mode: "Send the 'you said, we did' note to the 7 members as drafted?" Each carries `action: { "skill": "decisions", "params": { "mode": "adapter", "adapter": "email", "operation": "send_to_list", "payload": { "audience_id": "<the board's list in the email tool>", "from": "<sender>", "subject": "<subject>", "body_html": "<html>", "body_text": "<text>" } } }`. When the board has no list in the email tool, raise one decision per member with `"operation": "transactional"` and `"payload": { "to": "<email>", "subject": "<subject>", "body_html": "<html>", "body_text": "<text>", "idempotency_key": "advisory-board:<artifact id>:<email>" }`. The decision's `summary` shows the payload in full, per conventions section 9. Each runs only on a yes, then `complete_decision(id, result_url | error)`.

## Pitfalls

- A board whose agenda is product updates. Members come to be asked, not told.
- Seating only friendly heavy users. Add a skeptic and someone who chose a competitor.
- Promising that members shape the product. State what the team will do with advice and what it will not.
- Paying or gifting members without checking the member's employer rules.
- Notes that record what the team said instead of what each member said, per decision.
- Quoting a member in public material without their written consent.

## Related

- `artemis:interview-guide`: scripts for one-to-one conversations.
- `artemis:research-ingest`: turns meeting notes into a research entry.
- `artemis:ambassador-program`: members who want to advocate publicly.
- `artemis:community-marketing`: where a community event belongs when no decision is on the table.
- `artemis:win-loss`: source of candidates who chose a competitor.
- `artemis:office-hours`: open sessions with a wider group.
