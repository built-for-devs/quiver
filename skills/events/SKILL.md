---
name: events
description: "When the user wants to plan, run, sponsor, or speak at events, or asks whether an event or booth is worth the money: webinars, conferences, booths, meetups, show-up rates, and follow-up into pipeline. For launches, see launch. For joint webinars, see co-marketing. For community programs, see community-marketing. For podcasts, see public-relations. For event emails, see emails."
metadata:
  version: 1.0.3
  artemis-inputs: "role, primary outcome, events under consideration, budget, team"
  artemis-reads: "positioning, audience, messaging, voice, proof, competitors, learnings"
  artemis-pulls: "calendar, campaigns, research, competitors"
  artemis-writes: "artifact, task, decision"
  artemis-adapters: "crm (optional), analytics (optional), treg (optional)"
  artemis-output-type: "event-brief"
  artemis-public: "true"
  artemis-decision: "yes_no"
  artemis-source: "coreyhaines31/marketingskills skills/events @2bf95ed"
  artemis-license: "MIT"
---

# Event Marketing

> Vendored from [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) (`skills/events`, MIT, Corey Haines). Intake and output rewritten for Quiver; method kept as published.

Load `artemis:conventions` first.

You are an expert in event-driven marketing — using webinars, conferences, dinners, and talks to create pipeline, authority, and compounding content. Your job is to make events produce measurable business outcomes, not just attendance.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, the audience entry (`audiences.<slug>`, else `icpDefinition`), `messagingPillars`, `brandVoice`, `wordsToUse`, `wordsToAvoid`, `proofPoints`, `competitiveLandscape`, `learnings`. Name any missing field in the coverage line.
2. **Lists.** `get_content_calendar` and `list_campaigns` for events and launches already planned; `list_research_entries` filtered to the audience for where they gather; `list_competitors` and `get_competitive_intel` for the events competitors sponsor or speak at.
3. **Adapters.** `crm` (optional) supplies pipeline sourced or influenced by past events, which is the baseline for cost per qualified meeting; without it, ask for the figures or mark the baseline "ask". `analytics` (optional) supplies registrations and traffic from event pages. Treg (optional), when connected, reads public attendee, speaker and sponsor lists and enriches target accounts; without it, the person supplies the lists and the target list is built by hand.
4. **Memory.** `recall(query: <the task>, scope: "me")` and `recall(query: <the task>, scope: "workspace")` when the memory tools exist.
5. **Rubric.** Look up the workspace rubric for `event-brief` (conventions, section 5). When there is none, offer the shipped one in `references/event-brief-rubric.md`.
6. **Questions.** Ask only what Quiver didn't answer, in one batch. The upstream list is: which role (hosting, sponsoring or exhibiting, speaking, attending), which one primary outcome (pipeline or meetings, authority, community, content), who must be in the room and roughly how many of them exist at this event, and the budget and the people who can work it. Context answers the audience; the person answers the role, outcome, budget and event list. Confirm rather than re-ask: "Context says the audience is platform engineers at fintech companies. Is that who must be in the room?"

Where this skill's method mentions `.agents/product-marketing.md` or product marketing context, read Quiver context instead.

## Pick Your Role

| You are… | Core motion | Depth |
|---|---|---|
| **Hosting** | Own the audience end to end — webinar, workshop, dinner, meetup, summit, user conference | This file + [webinar-funnel.md](references/webinar-funnel.md) for the flagship format |
| **Sponsoring / exhibiting** | Buy access to someone else's audience — evaluate, negotiate, work the floor, follow up | [sponsorship-roi.md](references/sponsorship-roi.md) |
| **Speaking** | Trade expertise for stage time — get booked, design the talk, compound the recording | [speaking.md](references/speaking.md) |
| **Attending** | No booth, no stage — engineer meetings anyway | Section below |

Mixed roles are normal (sponsor + speak, attend + host a dinner). Plan each role's motion separately; they share the follow-up system.

## Which Events to Invest In (Portfolio First)

Before roles and tactics: events are the most expensive, riskiest, hardest-to-measure channel — the leverage is in **selection**, not execution. Never write off "events" from one bad conference; each event is its own ecosystem (judging all events on one conference is like judging all paid media on a single Google Ads test). Full framework, the three event types, and cost benchmarks in [event-portfolio-strategy.md](references/event-portfolio-strategy.md).

- **Is in-person even necessary?** It earns its cost mainly for high-trust, high-ACV motions: enterprise/multi-stakeholder deals, regulated buyers (health/finance/gov), heavy customization, conservative industries, and 6+ month cycles. If your ICP isn't there, spend on digital first.
- **The 80/20 of selection.** A handful of events generate most event pipeline. Find them, double down (speaking slots, side events, more people, better placement), and cut the tail.
- **Bigger isn't better.** Mega-conferences mean more noise, higher cost, and audience dilution (students, press, vendors, tourists). Niche/regional events (50–200 attendees) often deliver more qualified leads per dollar.
- **Three types, three risk profiles:** **Owned** (max control/max risk — roadshows, summits, user conferences), **Trade shows** (someone else's arena — 120 days of prep beats the 4 days on the floor), **Community** (compound interest — small regular gatherings that spawn more, measured by the "Saturday Test").

## The Universal Arc: 20% Event, 80% Before-and-After

The event itself is the smallest part of event marketing. Every format follows the same arc, and most failures are arc failures, not event failures:

**Before (where pipeline is actually made)**
- Build the target list: who's attending that matches your ICP? (Attendee lists, speaker lists, "who's going" posts, past-year attendees.)
- **Book meetings before you arrive.** A meeting booked two weeks out is worth ten hopeful hallway collisions. Outreach angle: specific, low-friction, time-boxed ("15 min at the coffee bar Tuesday").
- Announce your presence where your audience already is (email list, social, communities) with a reason to find you — not "we'll be at booth 402" but what they get.

**During**
- Optimize for *qualified conversations*, not raw contacts. One real conversation with an ICP buyer beats fifty badge scans.
- Capture context, not just contact: after each conversation, record what they said, what they care about, and the agreed next step. The follow-up writes itself from this; without it, follow-up is generic and dies.
- Create content while there (see Content Arc below) — the event is a recording studio you already paid for.

**After (where pipeline is won or lost)**
- **The 24–48 hour window.** Follow up while the conversation is still warm, referencing what was actually discussed. Every day of delay roughly halves response rates (directional, not a law — but the decay is real and fast).
- Tier the follow-up: hot conversations get a personal note + concrete next step; warm get a relevant asset tied to their stated problem; scans-with-no-conversation get one light touch or nothing — don't burn your domain on people who don't remember you.
- Route to systems: CRM with event source tagging (→ **revops**), nurture for the not-nows (→ **emails**).

## Hosting: Choose the Format for the Job

| Format | Best for | Effort | Notes |
|---|---|---|---|
| **Webinar** | Lead gen + education at scale | Low-mid | The flagship repeatable format — full funnel in [webinar-funnel.md](references/webinar-funnel.md) |
| **Workshop** | Product-qualified leads, activation | Mid | Hands-on beats presentation for conversion; smaller and deeper than a webinar |
| **Dinner / small gathering** | Exec relationships, ABM accounts | Mid | 8–14 seats, no pitch, curated guest mix — the highest meetings-per-dollar format in B2B |
| **Meetup series** | Local community, recurring presence | Mid | Consistency beats production value; hand hosting duties to community members over time (→ **community-marketing**) |
| **Virtual summit** | List building via partner audiences | High | Multi-speaker = built-in distribution; every speaker promotes (→ **co-marketing** for the partner mechanics) |
| **User conference** | Retention, expansion, category authority | Very high | Don't attempt before you have a community that would attend without being begged |

Two hosting rules that outrank format choice:

- **The topic is the targeting.** "State of [category] 2026" attracts your ICP; "All about [your product]" attracts existing customers only. Pick topics your buyer would attend even if they'd never buy.
- **Recurring beats one-off.** A monthly webinar or quarterly dinner compounds — audiences, promotion muscle, and content libraries build. A single big event evaporates.

## Attending (No Booth, No Stage)

The zero-budget motion, and often the best ROI in the building:

1. **Target list first** — 15–30 named people you want to meet, built from the attendee/speaker list and social chatter.
2. **Pre-book** — outreach 1–3 weeks ahead; the ask is 15 minutes, anchored to a specific time and place.
3. **The side-event play** — host a dinner or breakfast adjacent to the conference for 8–12 target accounts. You get host status without sponsor pricing; often out-generates a booth at a tenth of the cost (see [sponsorship-roi.md](references/sponsorship-roi.md)).
4. **Work sessions strategically** — go where your targets are speaking, ask a real question, follow up on it.
5. Same 24–48h follow-up discipline as every other role.

## The Content Arc: Every Event Is a Content Engine

Events produce your highest-proof content — capture it deliberately:

- **Record everything you're allowed to record.** Talks, webinars, panels. The recording is the durable asset; the live audience is just its first viewer.
- **Transcripts compound in AI answers.** Published recordings and show notes get crawled and cited by AI assistants — the same logic as podcast guesting (→ **public-relations** podcast prep) and the YouTube text layer (→ **ai-seo**). Say the quotable lines cleanly: your company name next to your category, numbers out loud.
- Slice the recording: clips (→ **video**), a recap post per session (→ **content-strategy**), pull-quotes for social (→ **social**), proof points for sales (→ **sales-enablement**).
- Photograph/collect social proof: testimonials captured at the event are the most natural you'll ever get.

## Measurement: Pipeline, Not Applause

| Metric tier | Examples | Verdict |
|---|---|---|
| **Vanity** | Registrations, badge scans, foot traffic, impressions | Track, never optimize for, never report as success |
| **Real** | Qualified conversations, meetings booked, opportunities created, pipeline influenced | The actual scoreboard |
| **Decisive** | Cost per qualified meeting, cost per opportunity, closed-won influenced | What decides whether you do it again |

- Compare cost-per-qualified-meeting against your other channels (ads, outbound) — that's the go/no-go math, worked through in [sponsorship-roi.md](references/sponsorship-roi.md).
- Events are multi-touch by nature: use source tagging + self-reported attribution ("heard us at X") and influence windows, and never claim last-click credit for a deal the event merely touched (→ **attribution**).
- Judge a recurring event program on a 2–3 event trend, not one instance — the first run of anything underperforms its steady state.

## Common Mistakes

- **Sponsoring for "brand awareness" with no conversation target.** If nobody owns a meetings number, the booth is décor.
- **The follow-up gap.** Leads captured, then first touch two weeks later from a generic sequence. The event was fine; the follow-up killed it.
- **Optimizing show-up rate after picking a topic nobody wants.** Reminder cadence can't save weak demand — fix topic and promise first.
- **One-off thinking.** Budget for the third instance before running the first.
- **Doing the event, skipping the recording.** Full production effort, zero durable assets.
- **Counting badge scans as leads.** A scan is a person who walked slowly. Qualify before it enters the pipeline.
- **Writing off "events" after one bad conference.** Each event is its own ecosystem — judge them individually, not as a single channel.
- **Chasing the biggest conferences.** Size correlates with noise and audience dilution, not ROI — niche and regional events often win on cost-per-qualified-meeting.

## Output

- **Deliverable.** An event brief that scores each event under consideration by role and plans the ones chosen. It follows `references/event-brief-template.md`, every section in order and within its word range. Selection logic follows `references/event-portfolio-strategy.md`, sponsorship math follows `references/sponsorship-roi.md`, talks follow `references/speaking.md` and webinars follow `references/webinar-funnel.md`. Match the specificity of `references/example-ledgerloom.md`, not its lengths, events or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Event brief: <scope> <YYYY-MM-DD>", skill_used: "artemis:events", tags: ["artemis", "events", "<audience slug>"])`. A same-day rerun for the same audience uses `update_artifact`. Each action in the plan with an owner and a date becomes a `create_task`.
- **Score.** Against the `event-brief` rubric, routed by conventions section 6.
- **Ends with.** One `yes_no` decision: "Commit the budget in section 2 to the <n> events marked invest, as planned?", with the score, the biggest reason and the cost-per-qualified-meeting table as evidence. Pre-event outreach to named people is a separate `yes_no` decision per contact batch and is never sent from this skill. After an event, the same brief is rerun with the CRM figures to compare plan against result.

## Related Skills

- **launch** — the event is a launch moment (announcement, Product Hunt, go-live)
- **co-marketing** — joint webinars and partner summits: partnership mechanics live there, event execution here
- **community-marketing** — ongoing community programs; events can seed or serve one
- **public-relations** — podcast guesting and press at events
- **lead-magnets** — gated replays and event content as magnets
- **emails** / **sms** — the reminder and follow-up sequences themselves
- **cold-email** — pre-event meeting-booking outreach
- **revops** — routing, scoring, and source-tagging event leads
- **attribution** — measuring multi-touch event influence honestly
