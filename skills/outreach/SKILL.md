---
name: outreach
description: "When the person wants an outbound email sequence for a prospect segment, in the brand's voice and with the proof. Also use when they say 'write the outbound sequence', 'cold emails for <segment>', 'follow-ups for the people who didn't reply', 'outreach to teams that just posted a <role> job', or, casually, 'nobody replies to our emails'. For finding the prospects, see prospecting. For the upstream cold-email craft reference, see cold-email. For a deck for one account, see deal-deck."
metadata:
  artemis-inputs: "audience, segment trigger, sender name and role, touches (optional), recipient list size (optional)"
  artemis-reads: "positioning, audience, messaging, voice, proof, objections"
  artemis-pulls: "research, quotes"
  artemis-writes: "artifact, task, decision"
  artemis-adapters: "email (optional)"
  artemis-output-type: "outreach-sequence"
  artemis-public: "true"
  artemis-decision: "yes_no"
---

# Outreach

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, `coreProblem`, the audience entry, `messagingPillars`, `brandVoice`, `wordsToUse`, `wordsToAvoid`, `customerLanguage`, `proofPoints`, `objections`.
2. **Lists.** `list_research_entries` and `list_quotes` for the audience, so the problem is written in the words buyers used.
3. **Prior sequences.** `list_artifacts(type: "cold_email")` for the audience. Read any earlier sequence for this segment and its logged results (`get_performance_log`), and keep the angle that got replies.
4. **Adapter.** `email` is optional. With one connected (Resend, Loops or Customer.io), the sequence can be loaded as a draft in it after the decision. Without one, the sequence is saved to Quiver and the coverage line says: "The email adapter would load this sequence as a draft in your sending tool."
5. **Memory.** `recall(query: "outreach sequence", scope: "me")` and `recall(query: "outreach sequence", scope: "workspace")` when the memory tools exist.
6. **Rubric.** Look up the workspace rubric for `outreach-sequence` (conventions, section 5). When there is none, offer the shipped one in `references/outreach-sequence-rubric.md`.
7. **Questions.** Ask only what Quiver didn't answer: the trigger that defines the segment, the sender and their role, the physical address and opt-out wording the workspace uses, and the number of recipients. Confirm the rest: "Context says the audience is engineering managers at Series A to C companies and the proof is the Bramwell build-time result. Is the segment still teams with an open build-engineer role?"

## Method

Load `references/method.md` for the touch pattern, the word limits and the variable rules.

1. **Define one segment with one trigger.** A segment is an audience entry plus a reason this message is relevant to them now: a job post, a release, a stack change, a funding announcement. Sequences with two triggers are split into two. A segment with no trigger gets a problem-led sequence and the output says so.
2. **Pick one problem and one proof.** The problem comes from `coreProblem` and is written in `customerLanguage`. The proof is the one `proofPoints` entry marked usable in outbound that is nearest to the segment. One problem and one proof per sequence; a second goes in a second sequence.
3. **Set the ask.** One ask for the whole sequence, small and answerable: a question, a 15-minute call, or a yes/no on a resource. Every touch repeats the same ask in different words.
4. **Write the touches.** Four email touches by default: the trigger opener, the proof, the objection answer, the close. Each under the word limit, plain text, no attachments, one link at most, and a subject that names the trigger or the problem. Load the pattern in `references/method.md`.
5. **Handle variables honestly.** Every merge field lists its data source and its fallback. Never write a personalized line that the contact data cannot supply: no "loved your recent post" unless the list carries the post. A field with no source is removed.
6. **Add the rules the workspace owns.** Sender identity, a postal address, and an opt-out line in every touch. For recipients in jurisdictions with opt-in or legitimate-interest rules, list the question for the person in Open decisions; do not decide the legal basis.
7. **Write reply handling.** Short replies for interested, wrong person, not this quarter and unsubscribe. The unsubscribe reply confirms removal and nothing else.
8. **Set the measure and the stop rule.** Name the metric (positive replies over delivered), the sample size at which the sequence is judged, and what changes if it misses: the angle, not the wording. Defaults are labelled as defaults.
9. **Follow-up work.** Missing proof or trigger data becomes `create_task`: "Add the build-time result to proofPoints with outbound use confirmed, by 5 Dec."

## Output

- **Deliverable.** Follows `references/outreach-sequence-template.md`, every section in order and within its word range. Match the specificity of `references/example-driftwood-ci.md`, not its lengths, channels or numbers.
- **Becomes.** One artifact: `save_artifact(type: "cold_email", title: "Outreach: <segment> <YYYY-MM-DD>", skill_used: "artemis:outreach", tags: ["artemis", "outreach", "<audience slug>"])`. A same-day rerun for the same segment uses `update_artifact`.
- **Score.** Against the rubric, routed by conventions section 6.
- **Ends with.** One `yes_no` decision: "Load the <segment> sequence into <email tool> and send to <n> contacts as drafted?" (without an adapter: "Approve the <segment> sequence for sending from <sender> as drafted?"), with the score, the biggest reason, and the evidence link (the research entry behind the trigger). Nothing is sent before the decision is answered yes.

## Pitfalls

- Opening with the company. The first sentence is about the reader's situation.
- Four touches that say the same thing. Each touch carries a different reason to reply.
- Personalization the data cannot back. A wrong detail ends the thread.
- Using a proof point not cleared for outbound.
- A call to action with three options. One ask.
- Treating the sequence as finished after sending. The stop rule exists to change the angle.

## Related

- `artemis:prospecting`: build the list this sequence goes to.
- `artemis:cold-email`: the upstream craft reference: subject lines, deliverability, benchmarks.
- `artemis:sales-kit`: the objection answers touch 3 draws on.
- `artemis:deal-deck`: a deck once a reply books a meeting.
- `artemis:emails`: lifecycle and warm sequences.
