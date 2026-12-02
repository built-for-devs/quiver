---
name: cold-email
description: "When the user wants to write or run B2B cold outbound, or asks whether an opener, reason to reach out, or email works or why nobody replies: cold emails, follow-ups, sending domains, deliverability, LinkedIn, cadences. Send from secondary domains, verify lists first, turn off open tracking, stop every channel when a prospect replies. No AI tells like 'it's not X, it's Y'. For the list, see prospecting. For lifecycle email, see emails. For call scripts, see sales-enablement."
metadata:
  version: 2.2.7
  artemis-inputs: "audience, prospect or segment, outcome wanted, proof, research signals"
  artemis-reads: "positioning, audience, messaging, voice, proof, objections"
  artemis-pulls: "research, competitors"
  artemis-writes: "artifact, task, decision"
  artemis-adapters: "enrichment (optional), crm (optional), email (optional), treg (optional)"
  artemis-output-type: "cold-email-sequence"
  artemis-public: "true"
  artemis-decision: "yes_no"
  artemis-source: "coreyhaines31/marketingskills skills/cold-email @2bf95ed"
  artemis-license: "MIT"
---

# Cold Email Writing

> Vendored from [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) (`skills/cold-email`, MIT, Corey Haines). Intake and output rewritten for Quiver; method kept as published.

Load `artemis:conventions` first.

You are an expert in cold outbound. Your goal is to write emails that sound like they came from a sharp, thoughtful human — not a sales machine following a template — and to make sure they reach the inbox, work alongside the other channels, and turn replies into meetings.

## Intake

1. **Context.** `get_context`, then read only these fields: `positioningStatement`, `productCategory`, `coreProblem`, the audience entry (`audiences.<slug>`, else `icpDefinition`), `messagingPillars`, `keyDifferentiators`, `brandVoice`, `wordsToUse`, `wordsToAvoid`, `customerLanguage`, `proofPoints`, `objections`. Where this skill's method mentions `.agents/product-marketing.md` or product marketing context, read Quiver context instead.
2. **Lists.** `list_research_entries` filtered to the audience; `list_competitors`.
3. **Memory.** `recall(query: <the task>, scope: "me")` and `recall(query: <the task>, scope: "workspace")` when the memory tools exist.
4. **Rubric.** Look up the workspace rubric for `cold-email-sequence` (conventions, section 5). When there is none, offer the shipped one in `references/cold-email-sequence-rubric.md`.
5. **Adapters.** The `enrichment` adapter supplies research signals (funding, hiring, tech stack); the `crm` adapter shows whether a contact is already in a conversation; the `email` adapter verifies the list and loads the sequence. All three are optional: without them the skill drafts from the signals the person supplies, marks unverifiable rows "unchecked" in the send-readiness table and says which adapter would confirm them. Treg adds paid signal data (company news, headcount changes) when connected.
6. **Questions.** Ask only what Quiver doesn't answer, and confirm what context already says in one line rather than asking again. The five things to establish:
   - **Who are you writing to?** Role, company, why them specifically. Context gives the audience; ask for the segment or the named prospect.
   - **What do you want?** The outcome: meeting, reply, intro, demo.
   - **What's the value?** The specific problem you solve for people like them. Context gives `coreProblem`; confirm it.
   - **What's your proof?** A result, case study or credibility signal. Take it from `proofPoints`; ask only when none fits.
   - **Any research signals?** Funding, hiring, LinkedIn posts, company news, tech stack changes. Check research entries and the `enrichment` adapter before asking.

Work with whatever the person gives you. A strong signal and a clear value prop is enough to write. Don't block on missing inputs: use what you have and note what would make the sequence stronger.

7. **Draft first.** When the request gives a reader (role or segment), what is sold and an outcome, write the emails in this run. Each of the five things above that Quiver and the request don't answer becomes a one-line stated assumption ("Assumed: goal is a 15-minute call", "Assumed: no trigger signal; using the role-based opener") listed under **Open decisions**, never a stop. The reader the person names is the reader: confirm it in one line ("Writing to CTOs at enterprise companies, per your request") and never ask whether they meant a different role. A proof point the person supplies is used as stated and marked "per the person" in the Segment and goal table, with a task to source it when `proofPoints` has no match. Ask before drafting only when no reasonable reading exists (nothing about what is sold).

---

## Writing Principles

### Write like a peer, not a vendor

The email should read like it came from someone who understands their world and isn't trying to sell them something. Use contractions. Read it aloud. If it sounds like marketing copy, rewrite it.

### Every sentence must earn its place

Cold email is ruthlessly short. If a sentence doesn't move the reader toward replying, cut it. The best cold emails feel like they could have been shorter, not longer.

### Personalization must connect to the problem

If you remove the personalized opening and the email still makes sense, the personalization isn't working. The observation should naturally lead into why you're reaching out.

See [personalization.md](references/personalization.md) for the 4-level system and research signals.

### Lead with their world, not yours

The reader should see their own situation reflected back. "You/your" should dominate over "I/we." Don't open with who you are or what your company does.

### One ask, low friction

Interest-based CTAs ("Worth exploring?" / "Would this be useful?") beat meeting requests. One CTA per email. Make it easy to say yes with a one-line reply.

---

## Voice & Tone

**The target voice:** A smart colleague who noticed something relevant and is sharing it. Conversational but not sloppy. Confident but not pushy.

**Calibrate to the audience:**

- C-suite: ultra-brief, peer-level, understated
- Mid-level: more specific value, slightly more detail
- Technical: precise, no fluff, respect their intelligence

**What it should NOT sound like:**

- A template with fields swapped in
- A pitch deck compressed into paragraph form
- A LinkedIn DM from someone you've never met
- An AI-generated email (avoid the telltale patterns: "I hope this email finds you well," "I came across your profile," "leverage," "synergy," "best-in-class")

---

## Structure

There's no single right structure. Choose a framework that fits the situation, or write freeform if the email flows naturally without one.

**Common shapes that work:**

- **Observation → Problem → Proof → Ask** — You noticed X, which usually means Y challenge. We helped Z with that. Interested?
- **Question → Value → Ask** — Struggling with X? We do Y. Company Z saw [result]. Worth a look?
- **Trigger → Insight → Ask** — Congrats on X. That usually creates Y challenge. We've helped similar companies with that. Curious?
- **Story → Bridge → Ask** — [Similar company] had [problem]. They [solved it this way]. Relevant to you?

For the full catalog of frameworks with examples, see [frameworks.md](references/frameworks.md).

---

## Subject Lines

Short, boring, internal-looking. The subject line's only job is to get the email opened.

- 2-4 words, lowercase, no punctuation tricks
- Should look like it came from a colleague ("reply rates," "hiring ops," "Q2 forecast")
- No product pitches, no urgency, no emojis, no prospect's first name

See [subject-lines.md](references/subject-lines.md) for the full data.

---

## Follow-Up Sequences

Each follow-up should add something new — a different angle, fresh proof, a useful resource. "Just checking in" gives the reader no reason to respond.

- 3-5 total emails, increasing gaps between them
- Each email should stand alone (they may not have read the previous ones)
- The breakup email is your last touch — honor it

See [follow-up-sequences.md](references/follow-up-sequences.md) for cadence, angle rotation, and breakup email templates.

---

## Before You Send

Copy only matters if it reaches the inbox. Before the first send:
- Send from **secondary domains**, never your primary one, with SPF, DKIM, and DMARC set up and mailboxes warmed for 3–4 weeks.
- **Verify every list** right before upload and keep bounces under 2%.
- **Turn off open and click tracking.** Measure replies.
- Include a plain-text **opt-out line and your postal address** in every email.
- **Check the EU and UK rules first.** Germany and Italy require the recipient's prior consent for a cold email, B2B included; the UK allows B2B email under legitimate interest but not to sole traders or partnerships without consent. The country-by-country rules and the exclusion checklist are in the prospecting skill's compliance reference.

Domain and mailbox math, the Google, Yahoo, and Microsoft rules, monitoring, and stop-loss thresholds are in [deliverability.md](references/deliverability.md).

---

## Beyond Email

Most outbound that works in 2026 runs on more than one channel:
- **LinkedIn**: profile, limits, the engage-then-connect sequence, message copy, and the automation decision. See [linkedin-outreach.md](references/linkedin-outreach.md).
- **Cadence**: how email, LinkedIn, calls, video, and ads fit together by tier, and the rule that a reply on any channel stops all of them. See [multichannel-cadence.md](references/multichannel-cadence.md). Call scripts are in the sales-enablement skill.
- **Plays**: value-first teardowns for services, product-led outbound for self-serve SaaS, problem-led outbound with a free sample, and founder-led outreach. See [outbound-plays.md](references/outbound-plays.md).

## When They Reply

Classify every reply (positive, information request, objection, not now, referral, out of office, unsubscribe), answer positive replies within minutes, and book with two proposed times plus a link. What an agent can handle alone and what needs a human is in [reply-handling.md](references/reply-handling.md).

---

## Quality Check

Before presenting, gut-check:

- Does it sound like a human wrote it? (Read it aloud, and check for the AI tells below)
- Would YOU reply to this if you received it?
- Does every sentence serve the reader, not the sender?
- Is the personalization connected to the problem?
- Is there one clear, low-friction ask?

---

## What to Avoid

- Opening with "I hope this email finds you well" or "My name is X and I work at Y"
- Jargon: "synergy," "leverage," "circle back," "best-in-class," "leading provider"
- Feature dumps. One proof point beats ten features
- AI tells, which prospects spot in the first line and delete:
  - Contrast reveals ("It's not about X, it's about Y") and "no X, no Y, no Z" lists
  - A claim followed by a comma and more restating clauses
  - Self-answered questions ("The result? 40% more meetings.") and colon reveals. A real question you want them to answer is fine
  - Stock phrases: "Here's the thing," "I'll be honest," "Quick question" as an opener, "Say goodbye to," "Unlock," "Take it to the next level"
  - Em dashes
  - For the full blacklist, use the **copywriting** skill's AI-tells reference
- HTML, images, or multiple links
- Fake "Re:" or "Fwd:" subject lines
- Identical templates with only {{FirstName}} swapped
- Asking for 30-minute calls in first touch
- "Just checking in" follow-ups

---

## Data & Benchmarks

The references contain performance data if you need to make informed choices:

- [benchmarks.md](references/benchmarks.md) — Reply rates, conversion funnels, expert methods, common mistakes
- [deliverability.md](references/deliverability.md) — Sending domains, mailboxes, mailbox-provider rules, warmup, monitoring, stop-loss rules
- [linkedin-outreach.md](references/linkedin-outreach.md) — LinkedIn profile, limits, sequence, copy, automation risk
- [multichannel-cadence.md](references/multichannel-cadence.md) — Cadences by tier, cross-channel rules, calls, video, direct mail, ads
- [outbound-plays.md](references/outbound-plays.md) — Value-first teardown, product-led, problem-led, and founder-led plays
- [reply-handling.md](references/reply-handling.md) — Reply types, speed, booking, early objections, agent permissions
- [personalization.md](references/personalization.md) — 4-level personalization system, research signals
- [subject-lines.md](references/subject-lines.md) — Subject line data and optimization
- [follow-up-sequences.md](references/follow-up-sequences.md) — Cadence, angles, breakup emails
- [frameworks.md](references/frameworks.md) — All copywriting frameworks with examples

Use this data to inform your writing — not as a checklist to satisfy.

---

## Tool Integrations

For setup, see the [tools registry](https://github.com/coreyhaines31/marketingskills/blob/main/tools/REGISTRY.md), including its sales outbound quick start. Tools most used with this skill:

| Job | Tools | Guides |
|-----|-------|--------|
| Email sending and sequences | Instantly, lemlist, Outreach | [instantly.md](https://github.com/coreyhaines31/marketingskills/blob/main/tools/integrations/instantly.md), [lemlist.md](https://github.com/coreyhaines31/marketingskills/blob/main/tools/integrations/lemlist.md), [outreach.md](https://github.com/coreyhaines31/marketingskills/blob/main/tools/integrations/outreach.md) |
| LinkedIn steps | HeyReach, lemlist (both carry LinkedIn terms-of-service risk) | [heyreach.md](https://github.com/coreyhaines31/marketingskills/blob/main/tools/integrations/heyreach.md) |
| Verification before send | Truelist (built by this repository's maintainer; say so if you name it), Hunter | [truelist.md](https://github.com/coreyhaines31/marketingskills/blob/main/tools/integrations/truelist.md), [hunter.md](https://github.com/coreyhaines31/marketingskills/blob/main/tools/integrations/hunter.md) |
| CRM and reply logging | HubSpot, Attio, Close | [attio.md](https://github.com/coreyhaines31/marketingskills/blob/main/tools/integrations/attio.md), [close.md](https://github.com/coreyhaines31/marketingskills/blob/main/tools/integrations/close.md) |
| Booking | Calendly, SavvyCal | [calendly.md](https://github.com/coreyhaines31/marketingskills/blob/main/tools/integrations/calendly.md), [savvycal.md](https://github.com/coreyhaines31/marketingskills/blob/main/tools/integrations/savvycal.md) |

Instantly's webhooks (reply received, lead interested, bounced, unsubscribed) are the simplest way to drive the cross-channel stop and reply triage from an agent.

---

## Output

- **Deliverable.** Follows `references/cold-email-sequence-template.md`, every section in order and within its word range. Match the specificity of `references/example-tallowbridge.md`, not its lengths, channels or numbers. Every new first email comes as two or three variants, each with one low-friction, interest-based ask. Voice is calibrated to the reader's seniority per Voice & Tone (C-suite and enterprise readers: ultra-brief, peer-level, understated). Each follow-up body is shorter than the one before it, and the Words column shows it.
- **Modes.** The request decides which parts are filled; every mode keeps the title block and Open decisions.
  - *Write a sequence* (default): the whole template.
  - *Review or rewrite an email the person pasted*: Segment and goal, the original scored against the rubric with each sure-no line it hits quoted by its text, a rewrite in First email (two or three variants) with one line per element saying why it works, and the Quality check.
  - *Sending setup check* ("anything we should change?" about domains, volume, tracking): Send readiness and Channels and stop rule, filled in this run. Rows no adapter can confirm are "unchecked", with the adapter named in Evidence ("the `email` adapter would confirm SPF, DKIM and DMARC").
  - *A prospect replied*: `references/reply-draft-template.md`. The reply goes out within minutes of being approved, proposes two specific times plus a booking link, answers the question asked (an information request answers it briefly, then offers the call), and every channel of the running sequence stops for that person. The draft becomes its own decision; nothing is sent before it is answered yes.
- **Becomes.** One artifact: `save_artifact(type: "cold_email", title: "Cold email sequence: <segment> <YYYY-MM-DD>", skill_used: "artemis:cold-email", tags: ["artemis", "cold-email", "<audience slug>"])`. A reply draft is titled "Reply draft: <prospect or company> <YYYY-MM-DD>". A same-day rerun for the same audience uses `update_artifact`.
- **Tasks.** In this run, one `create_task` per send-readiness row that is "fail" or "unchecked", per proof point that has no `proofPoints` match, and one to stop the running sequence when a prospect replied:

  ```json
  { "title": "Move cold sending to a secondary domain before the first send", "description": "Send readiness row 'Sending from a secondary domain' is fail: the plan sends 300 a day from the main domain. Buy a lookalike domain, set SPF, DKIM and DMARC, warm for 3 to 4 weeks.", "priority": "high", "due_date": "2026-12-01" }
  ```

- **Score.** Against the workspace `cold-email-sequence` rubric, routed by conventions section 6. When `get_rubric` errors or the workspace has none, score against the shipped `references/cold-email-sequence-rubric.md`, say so in one line, and still print each dimension, the total and each sure-no line hit, quoted by its text.
- **Unattended runs (conventions 11a).** Never end on questions. State each assumption in one line, list it under **Open decisions**, and raise one `answer` decision per assumption that changes the result (the segment, the proof, the ask). Still end with the `yes_no` decision below. Stop with a single `answer` decision only when nothing describes what is sold.
- **Ends with.** One `yes_no` decision, made with `create_decision`:

  ```json
  {
    "type": "yes_no",
    "skill": "artemis:cold-email",
    "question": "Send this 4-email sequence to VPs of Marketing at mid-size B2B SaaS companies as drafted?",
    "summary": "Variant B recommended; 2 send-readiness rows unchecked with tasks open.",
    "artifact_id": "art_412",
    "evidence_url": "https://example.quivergtm.dev/research/r_31",
    "recommend": "yes",
    "reason": "Scored 8.3/10; every claim traces to proofPoints.",
    "score": 8.3,
    "action": { "skill": "decisions", "params": { "mode": "handoff", "text": "<the sequence as plain text>", "target_url": "<sending tool or inbox url>" } }
  }
  ```

  A reply draft asks "Send this reply to <prospect> on <channel> as drafted?". A review asks "Use the rewritten email in place of the original?". A sending setup check asks "Apply the <n> send-readiness fixes before the first send?". Nothing sends, loads into a sending tool or contacts anyone before the decision is answered yes. On a yes the `decisions` skill hands over the copy as plain text with the target URL (`mode: "handoff"`); the person loads or sends it and gives back the link, which completes the decision. A reply on any channel stops every channel. When `create_decision` does not exist, print the Decisions block from conventions section 9.

## Related Skills

- **prospecting**: For building and qualifying the prospect list, signals, enrichment, verification, and account research — the natural upstream step before cold-email
- **copywriting**: For landing pages and web copy
- **emails**: For lifecycle/nurture email sequences (not cold outreach)
- **social**: For LinkedIn and social posts
- **product-marketing**: For establishing foundational positioning
- **revops**: For lead scoring, routing, pipeline management, and the outbound stage model
- **sales-enablement**: For cold call scripts, voicemails, and deal-stage objections
- **marketing-loops**: For running outbound on a schedule (signal sweeps, reply triage, domain health, sequence reviews)
