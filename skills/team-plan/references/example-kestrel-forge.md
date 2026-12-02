# Example: Team plan for Kestrel Forge

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Kestrel Forge is an invented build-cache service for monorepo teams.

## Title block

# Team plan: Series A, Q4 2026 strategy

4 people and 2 vendors counted · 5 pillars · limit: one hire, budget set by Ines Varga · owner Ines Varga · Quiver: artifact "Team plan: Series A, Q4 2026 strategy"

## 1. Coverage by pillar

| Pillar | Demand (of a person) | Coverage | Gap | Who covers it | Owned measures | State |
|---|---|---|---|---|---|---|
| community | 0.5 (estimate, Tomas Eide) | 0.5 | 0.0 | Tomas Eide, 20 hours | `active_members_28d` | covered |
| education | 0.6 (estimate, Dara Okafor) | 0.45 | 0.15 | Dara Okafor 10 hours, docs contractor 8 hours | `docs_visits_28d`, `time_to_first_cache_hit` | single point on the contractor |
| feedback | 0.35 (estimate, Ines Varga) | 0.1 | 0.25 | Ines Varga, 4 hours | feedback items routed | short |
| GTM | 0.9 (estimate, Ines Varga) | 0.85 | 0.05 | Ines Varga 14 hours, content agency 20 hours | `signups_28d` | covered |
| partnerships | 0.3 (estimate, Mina Hallberg) | 0.3 | 0.0 | Mina Hallberg, 12 hours | integration listings | covered |

## 2. Specialise triggers

| Pillar | Demand over 0.6 | Measure off range | Skill missing | Slow handoff | Triggers met | Specialise |
|---|---|---|---|---|---|---|
| community | no, 0.5 | no | no | no | 0 | no |
| education | no, 0.6 | `time_to_first_cache_hit` 14 minutes, above usual 9 to 12, two weeks running | technical writing at depth, named by Dara Okafor | no evidence | 2 | yes |
| feedback | no, 0.35 | no evidence | no | 9 days from research entry to routed item, task records | 1 | no |
| GTM | yes, 0.9 for two periods | no | no | no | 1 | no |
| partnerships | no | no | no | no | 0 | no |

## 3. Hires, ranked

| Rank | Role | Pillars | Why this one | What it frees | Measure it serves | Cost range | Condition before hiring | Chosen over |
|---|---|---|---|---|---|---|---|---|
| 1 | Developer education engineer | education lead, feedback and community working level | education meets two triggers and feedback is short by 0.25; a generalist who leads education can also take routing | Dara Okafor's 10 hours on docs; Ines Varga's 4 hours on feedback | `time_to_first_cache_hit`, feedback items routed | EUR 75,000 to 95,000, supplied by Ines Varga | the quickstart has one owner in the team reference | an agency (no product context); training Dara (leaves GTM content uncovered) |

No second hire is ranked. GTM meets one trigger; the plan is read again after the first hire's first measures.

## 4. Options not chosen

| Option | Pillar | Why not |
|---|---|---|
| Extend the docs contractor | education | already a single point; the contractor's scope is 8 hours and has no product access |
| A community manager | community | demand 0.5 is covered by Tomas Eide; no triggers met |
| A partnerships specialist | partnerships | demand 0.3 covered by Mina Hallberg |

## 5. Interim coverage

| Gap | Held by | Scope | Vendor register row |
|---|---|---|---|
| quickstart upkeep | docs contractor | quickstart and API reference pages | Joaquin Reyes |
| feedback routing | Ines Varga | weekly routing of research entries | none |

## Open decisions

1. Should the contractor's scope extend through the first quarter after the hire starts, for handover? Recommend: yes; the plan puts the quickstart's single owner on the hire after handover.
