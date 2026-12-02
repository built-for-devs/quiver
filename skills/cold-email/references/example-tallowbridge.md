# Example: Cold email sequence for Tallowbridge

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Tallowbridge is an invented company: a hosted webhook inbox with replay, for backend engineers who run payment integrations.

## Title block

# Cold email sequence: platform leads at payment processors

Audience: platform-leads · 2026-11-27 · Owner: Imogen Rask · Goal: a reply that leads to a 20-minute call · Quiver: artifact link

## 1. Segment and goal

The segment is engineering leads at payment companies with 30 to 200 engineers who consume third-party webhooks.

| Field | Value | Source |
|---|---|---|
| Reader | Lead of platform or integrations team | `audiences.platform-leads` |
| Outcome wanted | A reply asking how replay works | the person |
| Problem solved | Lost webhooks during provider outages and no way to re-run them | `coreProblem` |
| Proof used | A customer replayed 41,000 missed events after a provider outage without a code change | `proofPoints`, entry 3 |
| Research signals | Public status-page incidents from the last 60 days | research entry "Provider incident log" |

## 2. Personalization plan

| Level | Signal | Source | Where it appears | Connects to the problem because |
|---|---|---|---|---|
| Company | Their provider posted a delivery incident on 12 November | provider status page | email 1, line 1 | the incident is the exact case replay covers; removal test fails |
| Role | Lead owns the consumer service | job post | email 2 | frames the on-call cost |

Skipped: LinkedIn post mentions. Reason: only two of 40 prospects post, and the posts are unrelated to webhooks.

## 3. First email

| Variant | Subject | Framework | Words | Ask |
|---|---|---|---|---|
| A | missed webhooks | Observation, problem, proof, ask | 78 | Worth a look? |
| B | after the incident | Trigger, insight, ask | 64 | Useful to see? |

Variant A:

Saw that Brightpay reported delayed deliveries on 12 November. Teams in that spot usually find the missed events a week after, when a reconciliation job flags them.

One customer replayed 41,000 missed events from our inbox without touching their consumer code.

Worth a look?

Imogen

## 4. Follow-up sequence

| Step | Send on | New angle | Subject | Body | Words |
|---|---|---|---|---|---|
| 2 | Day 4 | On-call cost | reconciliation jobs | Who gets paged when the reconciliation job finds a gap? A short account of how one team removed that page. | 42 |
| 3 | Day 9 | Resource | replay checklist | A one-page checklist for replaying events safely, idempotency keys first. Attached as plain text. | 35 |
| 4 | Day 16 | Breakup | closing the loop | I will stop here. If missed events become a problem, the checklist is yours to keep. | 28 |

## 5. Send readiness

| Check | Status | Evidence |
|---|---|---|
| Secondary domain | pass | tallowbridge-team.com, registered 2026-09-30 |
| SPF, DKIM, DMARC | pass | DNS records read back by Hector Valle |
| Warmup 3 to 4 weeks | pass | 4 weeks, ended 2026-11-20 |
| List verified, bounces under 2% | unchecked | no email adapter connected; run verification before upload |
| Tracking off | unchecked | set in the sending tool by Hector Valle |
| Opt-out line and postal address | pass | in the signature block |
| EU and UK rules | pass | list limited to US and Canadian companies |

## 6. Channels and stop rule

| Channel | Step | Day | Owner |
|---|---|---|---|
| Email | 1 to 4 | 0, 4, 9, 16 | Imogen Rask |
| LinkedIn view | profile view only | 2 | Imogen Rask |

A reply on any channel stops all channels for that contact.

## 7. Reply handling

| Reply type | Answered by | Within | Next step |
|---|---|---|---|
| Positive | Imogen Rask | 15 minutes | two times and a booking link |
| Information request | Imogen Rask | 1 hour | answer in two lines, then ask for a call |
| Objection | Imogen Rask | 4 hours | one proof point from `objections` |
| Not now | agent | 1 day | log, no reply |
| Referral | Imogen Rask | 1 hour | thank, ask for an intro |
| Out of office | agent | none | pause through the return date |
| Unsubscribe | agent | 1 hour | suppress |

## 8. Quality check

| Check | Yes or no | Note |
|---|---|---|
| Sounds like a person wrote it | yes | |
| Would you reply to it | yes | |
| Every sentence serves the reader | no | email 3 intro line is about the sender; cut it |
| Personalization connects to the problem | yes | |
| One low-friction ask | yes | |

## Open decisions

1. Send to the 40 verified prospects once verification is run? Recommend: yes, after row 4 of section 5 passes.
2. Keep the LinkedIn profile view in the cadence? Recommend: no, it adds no signal.
