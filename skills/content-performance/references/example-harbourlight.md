# Example: Content performance for Harbourlight

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Harbourlight is an invented log-shipping CLI for platform teams.

## Title block

# Content performance: 2026-10-26 to 2026-11-22

Compared with 2026-09-28 to 2026-10-25 · 9 pieces counted · Quiver: artifact "Content performance: 2026-10-26 to 2026-11-22"

## 1. Window and coverage

Nine pieces were published in the window. Numbers come from the PostHog analytics adapter for site traffic and from numbers the content owner (Dara Okafor) pasted for the newsletter. Two pieces have a channel with no UTM string.

| Channel | Pieces | Source of numbers | Attributed | Not attributed |
|---|---|---|---|---|
| blog | 5 | analytics | 5 | 0 |
| newsletter | 3 | pasted | 3 | 0 |
| social (LinkedIn) | 4 | analytics | 2 | 2 |
| docs | 1 | analytics | 1 | 0 |

## 2. Results by piece

| Piece | Type | Published | Days measured | Channel | Views | Goal events | Same-type baseline | Position |
|---|---|---|---|---|---|---|---|---|
| "Tail logs across 40 hosts" | tutorial | 2026-10-28 | 28 | blog | 3,120 | 61 installs | median 1,900 views | above |
| "Tail logs across 40 hosts" | tutorial | 2026-10-28 | 28 | LinkedIn | 410 | 6 installs | median 1,900 views | not established |
| "Harbourlight 2.4 changelog" | changelog | 2026-11-04 | 18 | blog | 520 | 9 docs visits | median 610 views | within |
| "Why we dropped the agent" | opinion | 2026-11-12 | 10 | blog | 1,040 | 4 installs | not established (3 pieces) | not established |
| "Retention policies" | docs | 2026-11-09 | 13 | docs | 780 | 22 installs | median 700 views | within |

Rows for the remaining four pieces are in the Quiver artifact. Pieces under 14 days are marked partial and ranked separately.

## 3. Results by channel

| Channel | Views | Goal events | Pieces | Change vs previous window | Usual range |
|---|---|---|---|---|---|
| blog | 6,980 | 96 | 5 | +1,140 views | 4,800 to 6,200 |
| newsletter | 2,210 | 31 | 3 | -150 views | not established |
| LinkedIn | 1,330 | 14 | 4 | +90 views | 900 to 1,500 |
| docs | 780 | 22 | 1 | +60 views | 600 to 900 |

## 4. Recycle candidates

| Rank | Piece | Strength | Decay | Priority | Suggested format | Reason |
|---|---|---|---|---|---|---|
| 1 | "Ship logs to S3 in five minutes" | 0.9 | 0.58 | 0.52 | update and republish | 71% of its views came from search; last 28 days are 1,010 against 2,400 in its first 28 |
| 2 | "Filtering with the query DSL" | 0.7 | 0.51 | 0.36 | doc page | 48 docs visits per 1,000 views, highest of its type |

None of the other pieces older than 90 days meet strength 0.5 and decay 0.4.

## 5. Gaps

- Two LinkedIn posts have no UTM string, so their 640 impressions cannot be tied to site visits. Fix: Dara adds UTM strings to the two posts' links in `distribution`.
- Newsletter numbers are pasted from the sender's dashboard. Connecting an `email` adapter would measure them.

## Open decisions

1. Should the two untagged LinkedIn posts be re-linked with UTM strings and re-measured? Recommend: yes, a 10-minute edit by Dara.
