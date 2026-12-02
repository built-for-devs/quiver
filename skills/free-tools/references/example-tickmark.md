> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

# Example: Free tool spec for Tickmark

Tickmark is an invented company: a scheduled-job monitoring service for backend teams. Every figure below belongs to the invented workspace.

## Title block

# Free tool spec: Schedule Collision Checker

Audience: on-call-backend-engineers · 2026-11-27 · Goal: search traffic and trial signups · Owner: Rosa Delgado, growth · Quiver: artifact "Free tool spec: Schedule Collision Checker 2026-11-27"

## 1. Goal and constraints

| Field | Value |
|---|---|
| Goal | Search traffic first, trial signups second |
| Audience and problem | On-call engineers: "my nightly job ran twice after the clocks changed" (research entry, 6 of 9 interviews) |
| Builders and hours | One front-end engineer, 60 hours |
| Maintenance owner | Idris Mbeki |
| Promotion budget | None |

## 2. Candidates and scorecard

| Factor | Cron explainer | Schedule collision checker | Uptime cost calculator | Evidence |
|---|---|---|---|---|
| Search demand exists | 5 | 3 | 2 | Search Console: 41 impressions a month on "cron dst" queries; explainer demand unmeasured, scored from the person's estimate; calculator queries 6 a month |
| Audience match to buyers | 4 | 5 | 3 | Interviews: buyers are on-call engineers |
| Uniqueness versus existing tools | 1 | 4 | 2 | Several free cron explainers exist; no tool found that checks daylight saving and overlap |
| Natural path to product | 3 | 5 | 3 | The checker finds jobs that need monitoring |
| Build feasibility | 5 | 4 | 4 | Parsing library available; time-zone data is the work |
| Maintenance burden (inverse) | 4 | 4 | 5 | Time-zone database updates twice a year |
| Link-building potential | 2 | 4 | 2 | Engineering blogs cite DST incidents |
| Share-worthiness | 2 | 4 | 2 | Incident threads link to such tools |
| Total and verdict | 26 strong (1 unmeasured) | 33 strong | 23 promising | |

Treg was not connected, so no volume or difficulty figures were available. The explainer's top score rests on an estimate, and it duplicates existing tools; it is not recommended.

## 3. Recommended tool

Type: analyzer. Job: paste a list of cron expressions and a time zone; see which jobs run twice, skip or overlap across a daylight saving change.

| Inputs | Output | Logic | Example result | Build route |
|---|---|---|---|---|
| Up to 20 cron lines, time zone, year | A table of each job's runs around the two changes, with collisions highlighted | Expand each expression with the time-zone database; flag duplicates, skipped runs and overlaps within the job's typical duration if given | "backup and billing-export both run at 02:30 on 2027-03-14" | Custom, small front-end app, no server storage |

In scope: parsing, the collision table, a shareable result link without saved accounts. Skipped: accounts (not needed for the job), saved history (adds storage and privacy duties), non-standard cron dialects (edge cases; link to a list of supported syntax).

## 4. Lead capture and product path

| Gating | Fields | Preview | Product step | Lead goes to |
|---|---|---|---|---|
| Partial: results shown, export and weekly digest of daylight saving changes gated | Email only | The full collision table for 3 jobs | "Monitor these jobs" opens Tickmark with the pasted jobs prefilled | The CRM through the crm adapter, source tag `collision-checker` |

Reason: the goal is search traffic first, so the table stays visible to keep the page useful and linkable; the gate sits on the export. Accepted trade-off: fewer emails per visitor.

## 5. Search and distribution

| Target query | Supporting content | Who would link | Where shared | Query data source |
|---|---|---|---|---|
| "cron daylight saving", "cron runs twice" | "What happens to cron during DST" guide | Engineering blogs, status-page postmortems | r/devops, Hacker News Show | Search Console |

## 6. Cost and value

| Build cost | Yearly maintenance | Risks | Lead value | Break-even leads | Evidence |
|---|---|---|---|---|---|
| 60 hours | 8 hours | Pasted cron lines may reveal job names; no storage, processing in the browser | $140 per trial signup (CRM, last 2 quarters) | 20 signups over a year, estimate | Estimate; no outside benchmark used |

## 7. Measurement

| Metric | Definition | Source | Review date |
|---|---|---|---|
| Leads | Emails captured at export | CRM | 2027-02-26 |
| Qualification rate | Leads matching the audience entry | CRM | 2027-02-26 |
| Trial conversion | Leads starting a trial within 30 days | Analytics | 2027-03-31 |

Visits are tracked and not reported as success.

## Open decisions

1. Build the Schedule Collision Checker as specified? Recommend: yes, 33 on the scorecard against 26 and 23.
2. Gate the export or keep it open? Recommend: gate the export only, to keep the page linkable.
