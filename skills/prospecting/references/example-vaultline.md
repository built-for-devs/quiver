# Example: Lead sheet for Vaultline

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

One finished deliverable, filled to the template, for a fully invented company. Vaultline rotates database and API secrets automatically for platform teams.

## Title block

# Lead sheet: Series A to C developer-platform companies using Kubernetes

Branch: SaaS · Audience: platform-lead · 2026-11-27 · Owner: Hamza Ito (sales development) · Quiver: artifact link on save · Score 8.5/10 · 6 rows

## 1. Search parameters

| Parameter | Value |
|---|---|
| Branch | SaaS |
| ICP | Platform or security lead at a 50 to 400 person company running Kubernetes; disqualified: no production workloads, fewer than 3 engineers on infrastructure |
| Geography or radius | United States and Canada |
| Target count and count delivered | 25 requested, 6 delivered; the quality bar left 6 |
| Buying signal prioritized | Hiring for a security or platform role |
| Sources and tools used | enrichment adapter (GitHub public), browser adapter, job boards; Treg not connected |
| Date generated | 2026-11-27 |

## 2. The sheet

| Score | Company | Industry | Size | Signal | Contact | Email status | Source | Confidence |
|---|---|---|---|---|---|---|---|---|
| Hot | Brightlane | Logistics software | 180 | Opened a "Platform Security Engineer" role on 2026-11-10 | Head of Platform | verified | brightlane.example/careers | High |
| Hot | Corvid Health | Health data | 95 | Series B announced 2026-10-22; hiring two SREs | VP Engineering | verified | corvidhealth.example/news | High |
| Warm | Dunmore Pay | Payments | 310 | Security lead left 2026-09-30 (public post), role open | Director of Infrastructure | verified | dunmorepay.example/careers | Medium |
| Warm | Elmstead | Education software | 120 | Posted a postmortem on a leaked token on 2026-08-14 | CTO | verified | elmstead.example/blog | High |
| Cold | Fernhollow | Analytics | 60 | Uses Kubernetes; no signal | Staff Engineer | verified | fernhollow.example | Low |
| Skip | Glasswing | Media | 40 | Fewer than 3 infrastructure engineers | n/a | n/a | glasswing.example/team | High |

Hot is 2 of 6. The ratio is above the usual fifth because the sheet is short and filtered.

## 3. Top outreach targets

1. Brightlane: an open platform-security role means the buyer has the problem and a budget line; the posting is 17 days old.
2. Corvid Health: a Series B plus two SRE openings points to a team scaling infrastructure, and the VP owns the budget.
3. Elmstead: a published leaked-token postmortem names the exact problem Vaultline solves.

## 4. Excluded and invalid

| Company or contact | Reason removed | Evidence |
|---|---|---|
| Harrow Systems, CTO | Email failed verification | verifier result 2026-11-27 |
| Ivywood | Already in the crm as an open deal | crm adapter, 2026-11-27 |
| Juniper Ledger | Closed (domain no longer resolves) | browser adapter, 2026-11-27 |

## 5. Sources and lineage

| Source URL | Date captured | Lead rows it supports | Terms checked |
|---|---|---|---|
| brightlane.example/careers | 2026-11-27 | Brightlane | yes, public page |
| corvidhealth.example/news | 2026-11-27 | Corvid Health | yes, public page |
| elmstead.example/blog | 2026-11-27 | Elmstead | yes, public page |

Skipped: bulk LinkedIn extraction and any Google Maps export. Contacts came from licensed enrichment and company pages.

## 6. Open questions

- Dunmore Pay: the security lead's departure is a public post by the employee, not a company announcement. Confirm before citing it in outreach.

## Open decisions

1. File the 5 Hot, Warm and Cold rows or only Hot and Warm? Recommend Hot and Warm (4 rows).
2. Add Treg to widen the list past 6? Recommend yes; hiring and funding data would raise the count without lowering the bar.
