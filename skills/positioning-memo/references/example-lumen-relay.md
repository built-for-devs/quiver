# Example: Positioning memo for Lumen Relay

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Lumen Relay is an invented company: hosted webhook delivery with retries, signing and replay, sold to teams that run public APIs. Every source below is a Quiver record the invented workspace would hold.

## Title block

# Positioning memo: Platform engineers at API companies

Audience: platform-engineers · 2026-03-12 · Owner: Mara Okafor (head of marketing) · Trigger: four of the last seven lost deals chose an in-house retry queue · Quiver: artifacts/118

## 1. Decision

Recommend option B, "delivery guarantees as an API". It scores 22 of 25 against 17 for keeping the current position. The question for the approver: which option should platform engineers hear first. A second audience, developer-advocates at API companies, buys on a different job and gets its own memo.

| Option | Statement in one line | Total score |
|---|---|---|
| A | Webhook delivery service for API providers | 18 |
| B | Delivery guarantees as an API for platform teams | 22 |
| C | Event reliability layer for distributed systems | 13 |
| Keep current | Webhook delivery for developers | 17 |

## 2. Evidence base

Eleven research entries (nine interviews, two win-loss notes), 14 quotes, four competitor profiles and six proof points were read. No research covers companies under 20 engineers, so claims about small teams are untested.

| Source | Type | What it says | Link |
|---|---|---|---|
| R-31 interview, Staff engineer, payments API | research entry | "We wrote a retry queue in a weekend. It has been a quarter of on-call since." | research/31 |
| R-38 win-loss, lost to in-house | research entry | Buyer priced the build at two weeks; support cost never entered the comparison | research/38 |
| Proof P-4 | proof point | Median delivery latency 410 ms across the March benchmark, method published | context.proofPoints[3] |
| Competitor intel, Hooklane | competitor intel | Pricing per event, no replay beyond 7 days | competitors/hooklane |

## 3. Alternatives buyers use

Most buyers name an in-house retry queue first. Named competitors come second.

| Alternative | Kind | Evidence buyers use it | What buyers like | Where it falls short |
|---|---|---|---|---|
| Retry queue on the buyer's own message broker | in-house build | R-31, R-33, R-38, R-40 (4 of 11) | Full control, no vendor | On-call load, no replay UI, signing done by hand |
| Hooklane | named competitor | R-35, R-36 (2 of 11) | Quick start | Per-event pricing at volume, replay limited to 7 days |
| Cron job that re-sends failures | script | R-32 (1 of 11) | Costs nothing | Misses ordering, no audit trail |
| Payload Ferry | named competitor | listed, no buyer evidence | | |

## 4. What the product has that the alternatives don't

| Attribute | Alternatives that lack it | Value to the audience, in their words | Proof point | Status |
|---|---|---|---|---|
| 30-day replay of any event | Hooklane, in-house queues | "I need to resend last Tuesday's events after we fix the bug" (R-33) | P-2 | proven |
| Signed deliveries with key rotation | cron script, most in-house queues | "Customers ask how they verify us" (R-31) | P-3 | proven |
| Per-endpoint delivery guarantees on a status page | all listed | "I want to show customers we are not the problem" (R-36) | none | needs proof |

## 5. Options

| Field | A | B | C | Keep current |
|---|---|---|---|---|
| Positioning statement | Lumen Relay is the webhook delivery service for API providers. | Lumen Relay gives platform teams delivery guarantees for outbound webhooks, as an API, so on-call stops owning retries. | Lumen Relay is the event reliability layer for distributed systems. | Lumen Relay is webhook delivery for developers. |
| Category | webhook delivery | delivery guarantees | event reliability | webhook delivery |
| For whom | API providers, any size | platform engineers at API companies with 50+ engineers | backend teams with internal events | developers |
| Leading alternative | Hooklane | in-house retry queue | message brokers | none named |
| Differentiator | simple setup | replay and signing without on-call | covers internal and external events | none named |
| Proof | P-4 | P-2, P-3, P-4 | none | P-4 |
| Who it loses | teams that want the cheapest sender | teams under 20 engineers | buyers who want webhooks only | buyers who compare on price |

## 6. Scoring

| Option | True | Different | Valued | Provable | Winnable | Total |
|---|---|---|---|---|---|---|
| A | 4 | 2 | 4 | 4 | 4 | 18 |
| B | 5 | 4 | 5 | 4 | 4 | 22 |
| C | 2 | 3 | 2 | 1 | 5 | 13 |
| Keep current | 4 | 1 | 3 | 4 | 5 | 17 |

B scored 5 on True because four of eleven entries describe the retry queue's on-call cost in these words. C scored 1 on Provable because no proof point covers internal events. A scored 2 on Different because Hooklane makes the same claim.

## 7. Recommendation

> Lumen Relay gives platform teams delivery guarantees for outbound webhooks, as an API, so on-call stops owning retries.

B wins on the scores and on Provable among the options that name the real alternative. It costs the small-team buyer, who compares on price and was not in the research. Platform engineers hear "guarantees" first and "webhooks" second, which matches R-31 and R-38.

## 8. Options not taken, and why

| Skipped option or variant | Why skipped | Evidence |
|---|---|---|
| "Event reliability layer" as the category | No buyer used the phrase; message brokers own the search term | R-31 to R-40, no match |
| "Hooklane alternative" as the lead | Only two of eleven buyers compared against Hooklane | R-35, R-36 |
| The 2025 position "webhooks as a service" | Dropped in November 2025 after the rename; the context history shows no new evidence for it | context history v7 |

## 9. Claims that need proof, and what would change the pick

| Claim | Evidence that would settle it | Owner | Task |
|---|---|---|---|
| Delivery status page per endpoint reduces customer support tickets | Support ticket counts from two customers using it | Dev Rao (support lead) | |

Signals that favor another option: two or more wins from teams under 20 engineers (favors A); three buyers asking for internal event delivery (favors C).

## 10. Context changes if picked

| Context field | Current value | Proposed value | Evidence |
|---|---|---|---|
| `positioningStatement` | Lumen Relay is webhook delivery for developers. | Lumen Relay gives platform teams delivery guarantees for outbound webhooks, as an API, so on-call stops owning retries. | R-31, R-38, P-2, P-3 |
| `objections` | (no entry) | "We can build this in two weeks." Answer: the retry queue costs on-call time every quarter (R-31); replay and signing are the parts teams skip. | R-38 |

## Open decisions

1. Which positioning should platform engineers hear first: A, B, C or keep current? Recommend: B.
2. Should the 2025 "webhooks as a service" position stay in the context history as dropped? Recommend: yes.
