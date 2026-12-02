---
name: beta-program
description: "When the person wants to run an alpha, beta or early-access program for a developer product: a waitlist, who gets invited, tiers, what feedback to ask for, and when people move between tiers. Also use when they say 'who gets into the beta', 'we have a waitlist of 400 people', 'set up early access', 'how do we pick testers', 'how do we graduate beta users', or 'our beta users aren't giving feedback'. For recruiting a one-off panel of evaluators, see developer-evaluation. For launch day assets, see launch."
metadata:
  artemis-inputs: "audience, product or feature in beta, waitlist source, seats per tier"
  artemis-reads: "positioning, audience, voice, proof, objections"
  artemis-pulls: "research, campaigns"
  artemis-writes: "artifact, task, decision"
  artemis-adapters: "crm, email"
  artemis-output-type: "beta-program-plan"
  artemis-public: "true"
  artemis-decision: "per-item yes_no"
---

# Beta program

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, `productCategory`, the audience entry, `brandVoice`, `wordsToUse`, `wordsToAvoid`, `proofPoints`, `objections`.
2. **Lists.** `list_research_entries` filtered to the audience (what testers of this kind asked for and complained about). `list_campaigns` to see whether a launch campaign already names this beta.
3. **Memory.** `recall(query: "beta program", scope: "me")` and `recall(query: "beta program", scope: "workspace")` when the memory tools exist.
4. **Rubric.** Look up the workspace rubric for `beta-program-plan` (conventions, section 5). When there is none, offer the shipped one in `references/beta-program-rubric.md`.
5. **Adapters.** The `crm` adapter lists the waitlist by stage. The `email` adapter creates invite drafts. Steps 1 and 2 of the method need neither.
6. **Questions.** Ask only what Quiver didn't answer: what the product or feature is, what the team needs to learn, how many people the team can support at once, and what testers get. Confirm what context says in one line: "Context says the audience is backend engineers at seed to Series B companies. Still right for this beta?"

## Method

Load `references/method.md` for the tier table, the selection scoring and the record fields.

1. **State what the beta is for.** One learning question per tier and an exit signal for each. A beta with no learning question is a waitlist; ask for the question before going further. Skip a tier when the team has no question for it, and say so in the plan.
2. **Design the tiers.** Alpha, beta and launch advocates. For each: who qualifies, seats, what members get, what they are asked, and what moves them out. Seats come from the person's support capacity, not from the size of the waitlist. Perks come from context or the person; never invent a perk, a discount or a pricing promise.
3. **Read the waitlist.** Use the workspace's `crm` adapter to list contacts at the waitlist stage with their source and any role, stack, company and intent fields. Report counts and which fields are empty. If no `crm` adapter is connected, stop here and say: "This step needs crm (Attio, HubSpot, Airtable, Folk or a Notion database). Connect one and run again." Return the plan so far with sections 1 and 2 filled.
4. **Set the selection rule.** Fit to the audience first, spread of stack and company size second, signup order only as the tiebreak. First-come-first-served fills the alpha with whoever signed up fastest, who are often the least representative; use it only when the person asks, and say what it costs. Publish the criteria in the invite so declined people know why.
5. **Define the records.** The fields the CRM keeps for the program (see method.md). Use the field mapping in the workspace's `integrations` config. A field with no mapping goes in the plan as "needs a mapping", not as a guess.
6. **Draft invites.** One email per tier in `brandVoice`: what the beta is, why this person, what they get, what is asked, what is confidential, one link. Create the drafts with the workspace's `email` adapter only when the person has asked for drafts in the tool; nothing is sent. When the `email` adapter is missing, keep the drafts in the plan and name what would unlock sending: "Sending needs email (Resend, Loops or Customer.io)."
7. **Write the feedback asks.** Per tier: the ask, the channel, the owner on the team, and where the answer lands (a feedback record through `artemis:feedback-capture`, an interview through `artemis:interview-guide`, a research entry through `artemis:research-ingest`). An ask with no owner or no landing place is removed.
8. **Set graduation and exit.** Signals for moving up (usage seen in the CRM fields, feedback given, reply rate, willingness to be public), who decides, and the message sent. Compute current candidates from the CRM and list them as per-person decisions. Define the exit of the whole beta: the criteria and the hand-off to `artemis:launch`.
9. **Terms and risks.** Confidentiality, data handling, the support promise, what happens to testers' data and accounts when the beta ends. Terms the team has not stated are listed as open decisions.
10. **Score and save.** Fill `references/beta-program-template.md`. Score against the rubric and route by conventions section 6.

## Output

- **Deliverable.** Follows `references/beta-program-template.md`, every section in order and within its word range. Match the specificity of `references/example-brineline.md`, not its lengths, channels or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Beta program: <product or feature> <YYYY-MM-DD>", skill_used: "artemis:beta-program", tags: ["artemis", "beta-program", "<audience slug>"])`. A rerun the same day on the same audience calls `update_artifact`. Follow-ups such as "map beta_tier in the CRM" become `create_task` with an owner and a date.
- **Score.** Against the rubric, routed by conventions section 6. The program is public-facing, so the plan always becomes a decision, whatever the score.
- **Ends with.** D1, a `yes_no`: "Adopt this beta program plan as drafted?" with the score, the biggest reason and the evidence link. Then one `yes_no` per invite batch ("Send the 12 alpha invites as drafted?") and one per graduating tester ("Move Ana Ruiz to launch advocate in the CRM?"), each with an `adapter` action: invites as `{ "skill": "decisions", "params": { "mode": "adapter", "adapter": "email", "operation": "send_to_list", "payload": { "audience_id": "<the tier's list in the email tool>", "from": "<sender>", "subject": "<subject>", "body_html": "<html>", "body_text": "<text>" } } }`; a graduation as one decision per tester with `"adapter": "crm"`, `"operation": "upsert_contact"`, `"payload": { "email": "<email>", "stage": "<launch advocate stage>", "source": "artemis:beta-program" }`. The decision's `summary` shows the payload in full, per conventions section 9. Invites and CRM stage changes run only on a yes and end with `complete_decision(id, result_url | error)`.

## Pitfalls

- Sizing seats from the waitlist instead of from support capacity. Testers who wait days for an answer stop giving feedback.
- Promising pricing, credits or access to unreleased features the person did not state.
- Inviting by signup order and calling it a fit-based selection.
- Feedback asks that go to a shared inbox with no owner.
- Moving people between tiers silently. Every move is a person-level decision with its signal quoted.
- Copying a tester's company name, quote or usage figure into a public post without that person's consent.

## Related

- `artemis:developer-evaluation`: when the need is a panel of evaluators for one study, not a standing program.
- `artemis:feedback-capture`: where beta feedback becomes records.
- `artemis:interview-guide`: scripts for alpha calls.
- `artemis:launch`: the hand-off when the beta ends.
- `artemis:ambassador-program`: where launch advocates can continue.
- `artemis:lifecycle-email`: sequences once testers become users.
