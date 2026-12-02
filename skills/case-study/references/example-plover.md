# Example: Case study for Plover

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Plover is an invented company: tracing for scheduled batch jobs. The client is Harbourline Payments, an invented payments processor.

## Title block

# Case study: Harbourline Payments

Audience: data-engineers · Headline: failure triage from 52 to 9 minutes · 2026-11-27 · Owner: Priya Raman · 1 approval pending · Quiver: content cs-0034, artifact sc-0090

## 1. Snapshot

| Company | Size | Stack | Product area used | Time from start to result |
|---|---|---|---|---|
| Harbourline Payments | 310 staff, 14 data engineers | Airflow, Postgres, dbt | batch traces, failure grouping | 4 weeks |

## 2. Case study

**Harbourline cut median failure triage from 52 minutes to 9**

*Challenge.* Lena Voss, a data engineer at Harbourline, described nightly runs as "three hundred jobs and one red cell in a spreadsheet". When a job failed, the on-call engineer opened four tools to find the failing step. The team's on-call log showed a median of 52 minutes from alert to identified step.

*Approach.* Harbourline tried raising log retention first and kept the logs. They then added Plover's Airflow plugin to the nightly DAG, which wrapped 312 tasks across 41 DAGs in two days. Ravi Anand configured failure grouping so repeats of one upstream error became one alert. The change was one provider line and a trace-group setting per DAG; the configuration is in the docs under "Airflow traces".

*Results.* In the four weeks after cutover, median time to identify the failing step fell from 52 to 9 minutes by the on-call log. Alerts per night fell from 31 to 12 after grouping.

> "I stopped opening the log viewer first." (Lena Voss, data engineer)

*What they would tell a peer.* "Group failures before you tune thresholds. Our alert count dropped before our job time did." (Ravi Anand)

Try it: the Airflow traces guide.

## 3. Results and sources

| Metric | Baseline | New value | Period | Measured by | Approved by client | Research entry |
|---|---|---|---|---|---|---|
| Median time to identify failing step | 52 min | 9 min | 4 weeks after cutover | Harbourline on-call log | yes, 2026-11-24 | R-52 |
| Alerts per night | 31 | 12 | 4 weeks after cutover | Harbourline pager export | yes, 2026-11-24 | R-52 |

## 4. Permissions

| Item | Who approves | Status | Date | Contact |
|---|---|---|---|---|
| Client name | Harbourline comms | approved | 2026-11-24 | Dilys Moran |
| Both results | Lena Voss | approved | 2026-11-24 | Lena Voss |
| Quote, Lena Voss | Lena Voss | approved | 2026-11-24 | Lena Voss |
| Quote, Ravi Anand | Ravi Anand | pending | none | Ravi Anand |
| Logo | Harbourline comms | pending | none | Dilys Moran |

## 5. Post sets

Creators set (Lena Voss):

| Channel | Text | Link | Asset needed | Poster | Approval |
|---|---|---|---|---|---|
| LinkedIn | "Our on-call used to open four tools to find the failing step. Median time to find it went from 52 to 9 minutes after we added traces to the nightly DAGs. What it took: one provider line." | case study URL with utm | screenshot of a grouped alert | Lena Voss | pending |

Client set and workspace set follow in the saved artifact in the same format. The workspace post credits Harbourline and Lena Voss by name and links the case study; it is held back and goes out once the logo approval is in.

## 6. Proof point proposals

| Claim | Evidence | Where it may be used | Name usable |
|---|---|---|---|
| Median time to identify the failing step fell from 52 to 9 minutes in the four weeks after adopting Plover traces | R-52 | website, sales, outbound, decks | yes |

## Open decisions

1. Publish with Ravi Anand's quote and the logo still pending? Recommend: no; both approvals are tasks for Priya Raman (tasks pl-77, pl-78).
2. Include the 31 to 12 alerts-per-night result in the headline? Recommend: no; Harbourline attributes it to the grouping setting, so it stays in the results section.
