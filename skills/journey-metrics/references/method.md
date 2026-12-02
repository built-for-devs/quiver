# Method detail

## Milestone candidates

The tracking plan wins. Where it has no event for a stage, these are candidates to propose.

| Stage | Milestone candidate | Slug |
|---|---|---|
| Discovery | first session on the site or docs, by source | `discovery` |
| First Impression | signup completed | `first_impression` |
| Onboarding Setup | setup completed: SDK installed, key created, or first request received | `onboarding_setup` |
| First Value | first successful use of the core job | `first_value` |
| Adoption | the core job on a stated number of distinct days in the window | `adoption` |
| Expansion | a second project, a teammate added, or a plan change | `expansion` |
| Advocacy | an invite sent, a share, a referral or a public mention | `advocacy` |

Adoption needs a stated threshold (for example, the core job on 3 distinct days); the person sets it and the title block records it.

## Cohorts and the window

- A cohort is the set of units whose First Impression milestone fell in one calendar week.
- Window W is the number of days a unit has to reach the next milestone. Default 28.
- The default period is the 28 days that end W days before the run date, so every cohort in it has had the full window. When the person sets a different period, a cohort is included only when its week end plus W days is on or before the run date, and younger cohorts are listed under data gaps.
- Discovery counts first sessions, not units, so its conversion is signups per first session and carries the label "sessions".

## Formulas

- Stage conversion = units that reached the next milestone within W days of reaching this one / units that reached this milestone, over included cohorts.
- Change = this period's conversion minus the prior period's, in percentage points, same definitions.
- Time in stage = median and 75th percentile of (date of next milestone minus date of this milestone) over units that reached both.
- Time to value = median and 75th percentile of (First Value date minus First Impression date).
- Small sample = entered count under 30 (default).

Worked example: 389 accounts reached Onboarding Setup in the included cohorts; 171 reached First Value within 28 days. Conversion = 171 / 389 = 44.0%. The prior period was 52.1%. Change = -8.1 points.

## Splits

Split the leaking stage by acquisition source (`utm_source` or the analytics tool's channel property) and by audience when an audience property exists. Show for each group: entered, reached next, conversion. Show the group's share of the cohort now and in the prior period. If a lower-converting group grew in share, state both numbers.

## Recorded readings

| Metric slug | Value | Unit | Period |
|---|---|---|---|
| `journey_<stage>_conversion_28d` | stage conversion | percent | 28d |
| `time_to_value_median_days` | median time to value | days | point |
| `time_to_value_p75_days` | 75th percentile | days | point |

Example row for `record_metrics`:

```json
{ "source": "analytics", "metric": "journey_onboarding_setup_conversion_28d", "value": 44.0, "unit": "percent", "period": "28d", "captured_at": "2026-11-22" }
```
