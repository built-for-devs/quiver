---
name: lifecycle-email
description: "When the person wants an email sequence for one audience at one stage of the developer journey: welcome, setup, first working result, adoption, teammate invites, feedback or proof asks, quiet accounts, credits ending. Also use when they say 'write the onboarding emails', 'welcome sequence', 'people sign up and never come back', 'what should we send after signup', 'set up emails in our email tool', or 'drip campaign'. For one-off newsletters, see newsletter. For cold outreach, see cold-email and outreach. For churn save flows, see churn-prevention."
metadata:
  artemis-inputs: "audience, stage, goal behavior, trigger event"
  artemis-reads: "positioning, audience, messaging, voice, proof, objections, switchingDynamics"
  artemis-pulls: "research, content"
  artemis-writes: "artifact, task, decision"
  artemis-adapters: "email"
  artemis-output-type: "lifecycle-email-sequence"
  artemis-public: "true"
  artemis-decision: "per-item yes_no"
---

# Lifecycle email

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, the audience entry, `messagingPillars`, `keyDifferentiators`, `brandVoice`, `wordsToUse`, `wordsToAvoid`, `customerLanguage`, `proofPoints`, `objections`, `switchingDynamics`.
2. **Lists.** `list_research_entries` filtered to the audience, for what blocks people at this stage in their own words. `list_content` for the docs, guides and posts a link can point to; an email links only to a page that exists. `list_artifacts(type: "email_sequence")` for sequences already drafted for this audience, so a new one does not collide with an old one.
3. **Memory.** `recall(query: "lifecycle email", scope: "me")` and `recall(query: "lifecycle email", scope: "workspace")` when the memory tools exist.
4. **Rubric.** Look up the workspace rubric for `lifecycle-email-sequence` (conventions, section 5). When there is none, offer the shipped one in `references/lifecycle-email-sequence-rubric.md`.
5. **Adapter.** The `email` adapter creates a sequence in the workspace's email tool. Drafting needs no adapter. When it is missing at the push step, stop there and say: "Pushing needs email (Resend, Loops or Customer.io). Connect one and run again." The drafts stay in the artifact.
6. **Questions.** Ask only what Quiver didn't answer: the stage, the one behavior the sequence should cause, and the event that fires when it happens. Confirm context in one line: "Context says the audience is web developers on small teams, and First Value is the first preview environment. Is this sequence for the people who signed up and have not reached it?"

## Method

Load `references/method.md` for the stage-to-sequence map, the trigger and exit rules, the email anatomy and the measures.

1. **Choose the stage and the behavior.** One sequence has one goal: a single behavior with a single event, from the tracking plan when it exists. Onboarding Setup, First Value, Adoption, Expansion, Advocacy, quiet accounts and credits ending each have their own sequence. A sequence that tries to do two jobs is split.
2. **Set the trigger, exit and suppression.** The trigger is an event. The sequence ends the moment the goal event happens, not at the end of the schedule. A person in one lifecycle sequence is not in another at once; the higher-priority sequence wins and the rule is written down. Frequency cap per week is the person's number.
3. **Branch by behavior, not by calendar.** At most two branches, each on something the person did or did not do ("connected a repository, no preview"). An email whose condition is already met is skipped.
4. **Write each email.** One purpose, one link, one ask. Subject and preview text, then the body in `brandVoice` using `customerLanguage`. Developers read plain text: short paragraphs, no layout tricks, a named sender who can be replied to. A command or snippet in an email is copied from the docs page it links to, and the email names that page; it is never written from memory.
5. **Support claims with proof.** A claim about the product comes from `proofPoints` or the cited page. An email answers the objection that blocks this stage (from `objections` and research) in the audience's words, with the answer's source.
6. **Classify and flag.** Each email is transactional (account, security, billing) or lifecycle marketing. Marketing email needs the sender identity, an unsubscribe path and honored opt-outs; regional consent rules are flagged for counsel, never drafted.
7. **Set the measures.** Goal-event rate, clicks, replies, unsubscribes and spam complaints. Opens are listed as unreliable and never used alone. Targets and the read date are the person's.
8. **Plan at most one test.** A hypothesis, one variant and the measure; hand the design to `artemis:ab-testing`.
9. **Prepare the push.** List what the email adapter needs: the sequence name, the trigger event as it is named in the tool, the segment, the exit event, the sender. A trigger event that the product does not fire becomes a task for the owner of the tracking plan.
10. **Score and save.** Fill `references/lifecycle-email-sequence-template.md`, score against the rubric and route by conventions section 6.

## Output

- **Deliverable.** Follows `references/lifecycle-email-sequence-template.md`, every section in order and within its word range. Match the specificity of `references/example-kelpie.md`, not its lengths, channels or numbers.
- **Becomes.** One artifact per sequence: `save_artifact(type: "email_sequence", title: "Lifecycle email: <audience> <stage> <YYYY-MM-DD>", skill_used: "artemis:lifecycle-email", tags: ["artemis", "lifecycle-email", "<audience slug>"])`. A rerun the same day on the same audience and stage calls `update_artifact`. Missing trigger events and missing pages become `create_task` with an owner and a date.
- **Score.** Against the rubric, routed by conventions section 6. The sequence emails real people, so it always becomes a decision.
- **Ends with.** One `yes_no` per sequence: "Create and start the 'first preview' sequence in the email tool as drafted? It sends to everyone who signs up and has not created a preview." with the score, the biggest reason, the evidence link and `action: { "skill": "decisions", "params": { "mode": "adapter", "adapter": "email", "operation": "create_sequence", "payload": { "name": "<sequence name>", "audience_id": "<segment id in the email tool>", "steps": [ { "subject": "<subject>", "body_html": "<html>", "body_text": "<text>", "delay_days": 0 } ] } } }`, one step per email in the sequence. The decision's `summary` shows the payload in full, per conventions section 9. It runs only on a yes and ends with `complete_decision(id, result_url | error)`. Starting a sequence is a send; the decision question says who receives email.

## Pitfalls

- A schedule that keeps sending after the person did the thing.
- Calendar-only sequences: "day 1, day 3, day 7" with the same email to everyone.
- Two sequences running on the same person.
- Commands in emails that were not copied from the docs.
- Subject lines that promise what the email does not deliver.
- Using opens as the success measure.
- Drafting unsubscribe or consent text. Flag it.
- A sender nobody can reply to.

## Related

- `artemis:emails`: the vendored guidance on sequence design and copy.
- `artemis:tracking-plan`: defines the events that trigger and end a sequence.
- `artemis:onboarding-cro`: in-product onboarding the emails sit beside.
- `artemis:churn-prevention`: cancellation and dunning flows.
- `artemis:ab-testing`: designs the one test.
- `artemis:credits-program`: the expiry messages for credit holders.
- `artemis:newsletter`: one-off issues rather than lifecycle sequences.
