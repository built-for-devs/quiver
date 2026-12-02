# Method detail

Loaded when a step in `SKILL.md` needs the working rules.

## The usual range

Each account is compared to itself.

1. Take the account's eight weekly values for the metric (weekly active users, key events) that come before the two weeks under test.
2. Sort them. The usual range runs from the second-lowest to the second-highest value, which drops one extreme at each end.
3. A week is below range when its value is lower than the bottom of the range.
4. A drop is two consecutive weeks below range.

Worked example. Account Corvid Health, weekly key events for the eight weeks ending 2026-11-09: 410, 395, 430, 402, 388, 415, 421, 399. Sorted: 388, 395, 399, 402, 410, 415, 421, 430. Second-lowest is 395 and second-highest is 421, so the usual range is 395 to 421. The two weeks under test, ending 2026-11-16 and 2026-11-23, had 260 and 240 events. Both are below 395, so the usage-drop signal is met.

The artifact states which eight points were used.

## Signals

| Signal | Definition | Source | Notes |
|---|---|---|---|
| Usage drop | active users or key events below the usual range for two consecutive weeks | analytics | the account's own range |
| Breadth loss | a feature or team active in the prior 8 weeks has no events for 21 days | analytics | name the feature or team |
| Idle seats | at least half of paid seats have no activity for 28 days | crm seats, analytics | default 50 percent |
| Champion change | the named champion's contact left, changed role, or the CRM shows a new contact owner | crm | source is the CRM field or note |
| Silence | no logged contact in either direction for 45 days | crm | default 45 |
| Renewal pressure | renewal date within 90 days and at least one other signal | crm | counts only with another signal |

An account is flagged at the threshold (default 2). Defaults are labelled defaults.

## Reasons

| Source | Written as |
|---|---|
| Research entry or quote from the account | "Said on 2026-10-14: 'we paused the migration' (R-77)" |
| CRM note from the owner | "Owner note 2026-11-02: new platform lead, reviewing tools" |
| Owner statement in this run | "Told by Mei Tanaka" |
| None | `reason unknown` |

A reason is never inferred from the shape of usage.

## The draft

Under 110 words, five parts:

1. The change, in their terms, with the period ("fewer preview builds since 9 November").
2. One specific offer of help (a walk-through of the stopped feature, a call with the engineer who set them up).
3. One easy question ("Did the team's setup change?").
4. When the reason is known, acknowledge it in their words.
5. The owner's name.

Never in a draft: the renewal date as the lead, a discount, "we noticed you're not using", claims about outcomes, other customers.

## Exclusions

| Exclusion | Rule |
|---|---|
| Recorded pause | CRM note of a planned pause or wind-down |
| Seasonal | same eight weeks last year also below range (requires a year of data) |
| In conversation | owner logged contact in the last 14 days |
| Already raised | pair is in `last_seen` |
| Growing | `expansion-plays` raised it this period |
| New | under 8 weeks of usage data |

## Priority

Annual value at risk, descending; then days to renewal, ascending; then signals met, descending. Cap at the owners' capacity (default 10).

## Run-state calls

```json
{"rows": [{"source": "crm", "metric": "accounts_flagged_churn", "value": 2, "unit": "count", "period": "point", "captured_at": "2026-11-27"}]}
```

`mark_seen("churn-watch", ["acct-2290:usage_drop", "acct-3305:champion_change"])` after the decisions are created.
