# Method detail

Loaded when a step in `SKILL.md` needs the working rules.

## Signals

| Signal | Definition | Source | Defaults |
|---|---|---|---|
| Capacity | consumption of any plan limit (seats, projects, events, environments) at or above the share | crm plan limits, analytics consumption | 80 percent |
| Breadth | active users up by the share and by the count, against the prior period | analytics active users | 30 percent and 3 users |
| Depth | the account used a feature or add-on that its plan does not include, or hit a gated feature's paywall | analytics feature events | 1 event on 2 or more days |
| Momentum | key-event volume up by the share against the prior period | analytics key events | 25 percent |
| Advocacy | a promoter score of 9 or 10, or a case-study yes, in research entries or the CRM | research entries, crm | within 90 days |

The defaults are labelled defaults; the person changes them and the artifact records what was used. An account is ready when it meets the threshold (default 2 signals) and at least one signal is Capacity, Breadth, Depth or Momentum.

## Plays

| Play | Strongest signal | What the note offers |
|---|---|---|
| Plan upgrade | Capacity on a plan limit | a review of limits and what the next plan changes |
| Seats | Breadth | seat pricing for the added users, or a team plan |
| New team or use case | Breadth in a team that is new to the account | an intro to the second team's setup |
| Add-on or integration | Depth | a walk-through of the add-on they were already trying |
| Term change | Momentum plus renewal within 120 days | a conversation about term and price at renewal |

When two signals tie, choose the play the champion asked about in the last contact note. If none, choose the one with the lower price change.

## Exclusions

| Exclusion | Rule |
|---|---|
| In onboarding | account created within the last 30 days |
| Open deal | the CRM shows an open expansion or renewal deal |
| Quiet account | `churn-watch` raised it in the same period |
| Already raised | the account and signal are in `last_seen` |
| Do not contact | CRM flag or owner's note |
| No usage data | analytics returned nothing for the account |

Each exclusion goes in the artifact with its reason so an owner can overrule it.

## The draft

Five parts, under 120 words:

1. One sentence on what the account is doing, in the champion's terms and with the number and period.
2. One sentence on why it matters to them (hitting a limit slows the team; a second team needs separate settings).
3. The offer: a specific next step, such as a 20-minute review of limits.
4. One question that is easy to answer.
5. The owner's name as sender.

Banned in drafts: urgency lines, scarcity, "limited time", pressure about renewal, claims about other customers without an allowed entry.

## Priority order

Signals met, descending; then limit consumption, descending; then days to renewal, ascending. The list is capped at the owners' capacity (default 10). Accounts beyond the cap appear in "also ready" with their signals.

## Worked example, one account

Account: Pellucid Labs, plan Team (limit 25 preview environments), owner Hamid Rao, champion Joyce Lindqvist.

- Capacity: 23 of 25 environments in the last 28 days = 92 percent. Met.
- Breadth: active users 12 to 17 (+5, +42 percent). Met.
- Depth: 0 events on gated features. Not met.
- Momentum: key events +18 percent. Not met.
- Advocacy: none. Not met.
- Score 2, threshold 2, one usage signal. Ready. Play: plan upgrade (Capacity strongest). Draft under 120 words.
- `last_seen` check: not raised before. `mark_seen("expansion-plays", ["acct-4417:capacity"])` after the decision is created.

The `record_metrics` call for the run:

```json
{"rows": [{"source": "crm", "metric": "expansion_ready_accounts", "value": 3, "unit": "count", "period": "point", "captured_at": "2026-11-27"}]}
```
