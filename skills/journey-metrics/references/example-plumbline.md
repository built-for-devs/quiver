# Example: Journey metrics for Plumbline

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Plumbline is an invented distributed tracing tool for Go services.

## Title block

# Journey metrics: backend-leads

Period 2026-09-28 to 2026-10-25 · window 28 days · unit account · small-sample threshold 30 · 2026-11-24 · Quiver: artifact "Journey metrics: backend-leads 2026-11-24"

## 1. Definitions

| Stage | Milestone | Event | Unit | Count in period | Source of definition |
|---|---|---|---|---|---|
| Discovery | First session | `session_start` | sessions | 9,820 | tracking plan |
| First Impression | Signup completed | `signup_completed` | accounts | 614 | tracking plan |
| Onboarding Setup | First trace received | `first_trace_received` | accounts | 389 | tracking plan |
| First Value | First trace viewed | `first_trace_viewed` | accounts | 171 | tracking plan |
| Adoption | Traces viewed on 3 distinct days | `trace_viewed_day_3` | accounts | 96 | tracking plan, threshold set by Rhea Okafor |
| Expansion | Second service instrumented | `second_service_added` | accounts | 28 | tracking plan |
| Advocacy | Trace link shared | `trace_link_shared` | accounts | 8 | tracking plan |

## 2. Stage conversion

| Stage | Entered | Reached next within window | Conversion | Prior period | Change in points | n note |
|---|---|---|---|---|---|---|
| Discovery (sessions) | 9,820 | 614 | 6.3% | 6.0% | +0.3 | |
| First Impression | 614 | 389 | 63.4% | 61.9% | +1.5 | |
| Onboarding Setup | 389 | 171 | 44.0% | 52.1% | -8.1 | |
| First Value | 171 | 96 | 56.1% | 55.0% | +1.1 | |
| Adoption | 96 | 28 | 29.2% | 30.4% | -1.2 | |
| Expansion | 28 | 8 | 28.6% | not compared | not compared | n under 30, not compared |
| Advocacy | 8 | not applicable | not applicable | not applicable | not applicable | last stage |

Included cohorts: signup weeks starting 2026-09-28, 10-05, 10-12 and 10-19, run on 2026-11-24, so each had 28 days. Excluded: weeks starting 2026-10-26 and after, which have not had 28 days.

## 3. Time in stage

| Stage | Median days | 75th percentile days | n | Prior median |
|---|---|---|---|---|
| First Impression to Setup | 1.2 | 4.0 | 389 | 1.3 |
| Setup to First Value | 2.1 | 9.4 | 171 | 1.4 |
| First Value to Adoption | 6.0 | 15.0 | 96 | 5.5 |
| Adoption to Expansion | 12.0 | 21.0 | 28 | n under 30, not compared |

## 4. Time to value

| Measure | This period | Prior period | n |
|---|---|---|---|
| Median days, signup to first trace viewed | 3.4 | 2.6 | 171 |
| 75th percentile days | 11.2 | 8.0 | 171 |

## 5. Where the journey leaks

Onboarding Setup to First Value fell 8.1 points, the largest drop among rows with n of 30 or more.

| Group (utm_source) | Entered | Reached next | Conversion | Share of cohort now | Share of cohort prior |
|---|---|---|---|---|---|
| docs | 220 | 115 | 52.3% | 56.6% | 72.0% |
| social | 169 | 56 | 33.1% | 43.4% | 28.0% |

Linked hypothesis: `activeHypotheses` 3, "Developers who see a trace within one session keep using it."

## 6. Data gaps

- Expansion and Advocacy have n under 30. Closing it needs a longer period; rerun with a 90-day period.
- Discovery counts sessions, not accounts. Cross-device visits count twice. `tracking-plan` can add an anonymous-to-account link.
- Audience split not run: no `audience` property on events. `tracking-plan` can add one.

## Open decisions

1. Rerun with a 90-day period for Expansion and Advocacy. Recommend: yes.
2. Add an `audience` property to `signup_completed`. Recommend: yes; owner Rhea Okafor.
