# Example: Budget proposal for Orrery

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Orrery is an invented data-pipeline testing tool for analytics engineers.

## Title block

# Budget proposal: Q1 2027

Approver: Priya Anand (finance) · Tier 1 USD 16,200, Tier 2 USD 27,520, Tier 3 USD 34,020 · Quiver: artifact "Budget proposal: Q1 2027"

## 1. The ask

The request is USD 34,020 for Q1 2027, in three tiers. Tier 1 keeps the current measures where they are. The cap given by finance is 30,000, which falls inside Tier 3, so the trial ask is the first to drop. No outside benchmarks were supplied, so none are used.

| Tier | Adds | Cumulative total | Measures it keeps or moves |
|---|---|---|---|
| 1 | committed contracts and holds | 16,200 | `docs_visits_28d`, `signups_28d` |
| 2 | docs contractor second quarter, search tooling | 27,520 | `docs_visits_28d`, `search_clicks_28d` |
| 3 | developer survey panel | 34,020 | `activation_rate` (untested) |

## 2. What the last period bought

| Measure | Start of period | End of period | Usual range | Spend behind it | Evidence |
|---|---|---|---|---|---|
| `docs_visits_28d` | 3,100 | 3,980 | 2,800 to 3,400 | 8,800 (docs contractor) | outside usual range, up; contractor shipped 14 pages |
| `signups_28d` | 190 | 214 | 190 to 225 | 14,000 (content agency) | within usual range |
| `search_clicks_28d` | 430 | 612 | 430 to 500 | 2,100 (search tooling) | outside usual range, up |
| `activation_rate` | 38% | 38% | 36% to 40% | no measure linked | within usual range |

## 3. Lines

| Line | Category | Amount | Measure served | Evidence | Call | Cost of not funding |
|---|---|---|---|---|---|---|
| Content agency (Northpath Studio) | agency | 14,000 | `signups_28d` | within usual range for two periods | hold | signups stay at current range; no content cadence |
| Docs contractor, second quarter | contractor | 8,800 | `docs_visits_28d` | outside usual range, experiment e_07 shows docs-first pricing page lift of 0.8 points | grow | docs visits return to usual range; the "docs first" bet stops |
| Search tooling | tools | 2,520 | `search_clicks_28d` | outside usual range, up | grow | no query data for the docs team |
| Developer survey panel | research | 6,500 | `activation_rate` | untested; learning L_12 says activation drops at step 3 | new (trial) | effect not estimated; exit if the first 30 responses show no step-3 pattern |
| Analytics and scheduling tools | tools | 2,200 | none | committed | hold | tooling stops |

## 4. Renewals in the period

| Vendor | Renewal date | Notice by | Amount | Proposed action | Owner |
|---|---|---|---|---|---|
| Search tooling | 2027-02-14 | 2027-01-15 | 2,520 | renew; clicks moved outside usual range | Mina Hallberg |
| Northpath Studio | 2027-01-31 | 2026-12-31 | 14,000 | renew unchanged; signups sit inside their usual range at the current cadence | Mina Hallberg |

## Open decisions

1. Trim the survey panel to 2,480 to fit the 30,000 cap? Recommend: no; fewer than 30 responses cannot show the step 3 pattern, so run it in full or leave it out.
2. Renew Northpath Studio at the current eight-post cadence? Recommend: yes, as a hold; reduce the cadence only if finance requires the 30,000 cap with the panel included.
