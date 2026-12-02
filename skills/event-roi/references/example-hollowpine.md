# Example: Event ROI for Hollowpine

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Hollowpine is a fully invented company: log search built for Go services.

## Title block

# Event ROI: Gopherfield 2026, Denver

Audience: go-backend-engineers · Mode: sponsor, booth · 2026-10-06 to 10-08 · As of 2026-11-24 · Owner: Marcus Lindqvist · Quiver: https://app.quiver.example/artifacts/a_5be0d9

## 1. Verdict

Go again in the same mode.

Cost per matching contact was 146.56 USD against the brief's ceiling of 200 USD, and 9 sourced contacts reached trial. The pipeline sample is too small to rank: 2 open opportunities, no closed-won. The verdict changes if both opportunities close lost, because the ceiling then rests on trials alone.

## 2. Cost

| Line | Amount | Actual or estimate | Source |
|---|---|---|---|
| Sponsorship, booth tier | 4,000 USD | actual | invoice INV-2291 from Marcus |
| Travel and lodging, 3 people | 1,640 USD | actual | expense report from Marcus |
| Booth materials and swag | 600 USD | actual | receipt from Marcus |
| Staff days, 6 at 450 USD | 2,700 USD | estimate | day rate given by Marcus |
| Recap video editing | not provided | not provided | no invoice supplied; ratios are understated by this line |

Total 8,940 USD, 6 staff days.

## 3. Contacts and pipeline

Collection window 2026-10-06 to 2026-10-22. Source field `lead_source` equal to "Gopherfield 2026"; event touch field `event_touches`.

| Measure | Sourced | Influenced | How counted |
|---|---|---|---|
| Contacts | 142 | 14 | crm `find` on source value and on touch field |
| Matching the audience | 61 | 9 | title contains backend, platform or SRE; company size 20 or more. Stack field is empty in the CRM, so stack was not applied |
| Moved a stage | 9 | 3 | reached "Trial started" since the event start |
| Opportunities | 2 | 1 | opportunity records linked to those contacts |
| Open pipeline | 38,400 USD | 12,000 USD | amount field, open stages only |
| Closed-won | 0 | 0 | closed-won stage |

## 4. Cost ratios

| Ratio | Value | Calculation | Sample note |
|---|---|---|---|
| Per contact | 62.96 USD | 8,940 / 142 | n/a |
| Per matching contact | 146.56 USD | 8,940 / 61 | n/a |
| Per stage move | 993.33 USD | 8,940 / 9 | 9 moves |
| Per opportunity | 4,470.00 USD | 8,940 / 2 | pipeline sample too small to rank |
| Open pipeline per cost unit | 4.30 | 38,400 / 8,940 | open, not revenue |

## 5. Content produced

| Piece | Type | Link | Metric logged |
|---|---|---|---|
| "What we heard at Gopherfield" | blog post | https://hollowpine.example/blog/gopherfield-recap | 1,420 views in 28 days |
| Booth demo clip | social video | https://hollowpine.example/clips/booth-demo | no metrics logged |

## 6. Against the plan

| Planned in the brief | Result | Gap |
|---|---|---|
| Mode: sponsor, booth | sponsor, booth | met |
| Cost: 8,500 USD | 8,940 USD | 440 USD over; staff days were 6, planned 5 |
| Goal: 40 matching contacts | 61 | 21 over |
| Owner: Marcus Lindqvist | Marcus Lindqvist | met |
| Deadline: sponsor form by 2026-07-15 | submitted 2026-07-11 | met |

## 7. Follow-up and learnings

| Task | Owner | Due | Count |
|---|---|---|---|
| Email the matching Gopherfield contacts with no outreach recorded | Marcus Lindqvist | 2026-11-30 | 19 |
| Ask the 9 trial contacts what they tried first | Amira Haddad | 2026-12-04 | 9 |

Context proposal on `learnings`: booth events produced matching contacts at under 200 USD each; cites this report.

## Open decisions

1. The recap video invoice is missing. Supply it, or accept ratios understated by the editing cost. Recommend: supply it.
2. The CRM stack field is empty for sourced contacts. Fill it from the badge scan export, or keep matching on title and size. Recommend: fill it.
