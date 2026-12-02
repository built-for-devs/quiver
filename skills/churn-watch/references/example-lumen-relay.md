# Example: Churn watch for Lumen Relay

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Lumen Relay is an invented company: webhook delivery with retries and replay for SaaS products.

## Title block

# Churn watch: 2026-11-27

Audience: backend-developers · Lookback 28 days · Threshold 2 signals · 2 accounts flagged, 61,000 EUR annual value · Run 9027 · Quiver: artifact cw-0066

## 1. Run summary

| Accounts read | Skipped (under 8 weeks of data) | Excluded | Flagged | Annual value flagged | Threshold |
|---|---|---|---|---|---|
| 92 | 6 | 4 | 2 | 61,000 EUR | 2 |

Defaults used: usual range is the second-lowest to the second-highest of the eight weekly points before the two weeks under test; silence is 45 days; idle seats is 50 percent.

## 2. Flagged accounts

| Rank | Account | Owner | Annual value | Renewal | Signals met | Strongest evidence | Reason on record |
|---|---|---|---|---|---|---|---|
| 1 | Corvid Health | Mei Tanaka | 38,000 EUR | 2027-01-20 | usage drop, breadth loss, renewal pressure | key events 260 and 240 in the last two weeks against a usual range of 395 to 421; no replay events for 24 days | Owner note 2026-11-02: new platform lead, reviewing tools |
| 2 | Dunmore Print | Hamid Rao | 23,000 EUR | 2027-04-08 | champion change, silence | contact Ansel Park left (CRM, 2026-10-30); no contact logged for 52 days | reason unknown |

## 3. Check-ins

**1. Corvid Health**

| Field | Content |
|---|---|
| Evidence | Usage drop: weekly key events 260 and 240 for the weeks ending 2026-11-16 and 2026-11-23, usual range 395 to 421 from the eight weeks ending 2026-11-09 (analytics). Breadth loss: the replay feature had no events for 24 days (analytics). Renewal pressure: renewal 2027-01-20, 54 days (crm). |
| Reason | "New platform lead, reviewing tools" (owner note, Mei Tanaka, 2026-11-02). |
| The help offered | A walk-through of replay for the new platform lead and an intro to the engineer who set up Corvid's endpoints. |
| The question | Who on the team should see how replay is set up? |
| Draft | Hi Joyce, since 9 November Corvid has sent fewer webhooks through Lumen Relay and has not used replay in about three weeks. Mei mentioned you joined recently. I can walk you through how the team set up retries and replay, or connect you with the engineer who built it. Who on your side should see it? Mei |
| Owner task | Call Joyce Lindqvist at Corvid Health about replay and the setup walk-through, by 2026-12-02 (task lr-310). |

Account 2 follows in the saved artifact in the same format; its draft asks who now owns webhooks at Dunmore Print.

## 4. Excluded accounts

| Account | Signals met | Reason excluded |
|---|---|---|
| Fable Row | usage drop, idle seats | seasonal: the same weeks in 2025 were also below range |
| Galloway Mutual | usage drop, silence | owner logged a call on 2026-11-20 |
| Pellucid Labs | usage drop, breadth loss | `expansion-plays` raised it this period for a new team; usage moved |
| Quill & Ink | idle seats, silence | CRM note: planned pause through the end of the fiscal year |

## 5. Data coverage

Adapters used: crm, analytics. The eight points for each usual range end 2026-11-09. Six accounts had under 8 weeks of data and were skipped. Support tickets are not available, so reasons come from CRM notes and research only.

## Open decisions

1. Flag Dunmore Print with `reason unknown`? Recommend: yes; the check-in asks who owns webhooks and makes no claim about the cause.
2. Move the Corvid Health task date to 2026-12-01 given the holiday on 2026-12-02? Recommend: no; Mei Tanaka confirmed she is in.
