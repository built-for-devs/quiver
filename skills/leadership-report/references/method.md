# Method detail

## Pace rule

For each key result with a baseline, a target and the strategy's start and end dates:

- elapsed share = days from the strategy start to the period end / days from the strategy start to the strategy end
- expected = baseline + (target - baseline) * elapsed share
- band = 10% of the distance between baseline and target (the person may change the percentage; the change appears in the title block)
- ahead: actual at or beyond expected plus band, in the direction of the target
- behind: actual at or short of expected minus band, in the direction of the target
- on track: anything between

For a metric where lower is better, "in the direction of the target" is downward.

Worked example: baseline 180, target 260, strategy runs 2026-10-01 to 2026-12-31, period end 2026-10-31. Elapsed share = 31 / 92 = 0.337. Expected = 180 + 80 * 0.337 = 207. Band = 8. Actual 214 lies between 199 and 215: on track.

A key result with no target or baseline reads "no status". A strategy with no dates: no statuses are computed and the coverage line says so.

## Business terms

| Channel term | Business term to lead with |
|---|---|
| signups | new accounts |
| activation | activated accounts |
| MQL, leads | opportunities created |
| clicks, impressions, sessions | supporting line only |
| influenced pipeline | pipeline touched by content, each opportunity counted once |
| AI visibility score | share of assistants' answers that name us, as "named in N of M" |

Rules: five headline numbers at most; every number has a unit and a source; currency shown as the CRM holds it; no figure without a comparison to the previous period or the plan.

## Risks and asks

| Risk or ask | Basis | Owner | Needed by |
|---|---|---|---|

Risks come from three tests: a key result behind its pace; a coverage gap in an input (source coverage below the revenue-influence threshold, a stage with no event); a bet whose owner has less capacity than the bet's cost. Asks name what is needed: decision, budget, hours, access, hire.

## Next period

| Bet | Reading against kill criterion | Recommendation |
|---|---|---|

Recommendation values: continue, stop, adjust. Stop is recommended when the kill criterion's reading was reached. New bets come only from `strategy`.

## Quarter view

Added when the period is a quarter:

1. A table of each key result's month-end values across the quarter with the status at each month end.
2. The journey metrics summary: conversion at each stage with the change from the previous quarter, and time to value, from the latest `journey-metrics` artifact covering the quarter.
3. AI visibility: score per set at each month end, from `get_visibility_history`.
4. Decisions: answered, completed, and the share carried out.
