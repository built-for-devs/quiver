# Example: Budget report for Fennec Labs

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Fennec Labs is an invented managed queue service for backend teams.

## Title block

# Budget report: Q4 2026 (2026-10-01 to 2026-12-31)

USD · 57 of 92 days elapsed · sources: register, pasted, model spend · Quiver: artifact "Budget report: Q4 2026"

## 1. Plan against actual

Two categories are ahead of plan and one is on pace. Events is lumpy because the conference sponsorship was invoiced in full in October.

| Category | Plan | Actual | Committed | Difference | % of plan | Pace |
|---|---|---|---|---|---|---|
| tools | 3,000 | 2,501 | 0 | -499 | 83% | ahead of plan (expected 1,859) |
| agency | 24,000 | 14,000 | 6,000 | -10,000 | 58% | on pace (expected 14,870) |
| contractor | 12,000 | 8,800 | 0 | -3,200 | 73% | ahead of plan (expected 7,435) |
| events | 15,000 | 12,500 | 0 | -2,500 | 83% | lumpy |

## 2. Spend by vendor

| Vendor | Category | Channel | Amount in period | Source | Owner | Status |
|---|---|---|---|---|---|---|
| Northpath Studio | agency | content | 14,000 | register | Mina Hallberg | active |
| Joaquin Reyes | contractor | docs | 8,800 | register | Tomas Eide | active |
| Plausible | tools | analytics | 360 | register | Tomas Eide | active |
| Ahrefs | tools | search | 2,100 | pasted | Mina Hallberg | pending renewal |
| QueueConf sponsorship | events | events | 12,500 | pasted | Mina Hallberg | paid |
| Artemis model spend | tools | none | 41 | model spend | Mina Hallberg | active |
| Typefully | tools | social | no amount recorded | register | Tomas Eide | active |

## 3. Spend by channel

| Channel | Amount in period | Share of total | Measure it serves | Latest reading |
|---|---|---|---|---|
| content | 14,000 | 37% | `signups_28d` | 214 |
| docs | 8,800 | 23% | `docs_visits_28d` | 3,980 |
| events | 12,500 | 33% | `pipeline_open` | not available |
| search | 2,100 | 6% | `search_clicks_28d` | 612 |

Channels under 2% of the total (analytics, model spend) are not shown. Cost per signup is not stated; signups cannot be attributed to a single channel in the register.

## 4. Renewals due

| Vendor | Renewal date | Notice by | Amount | Owner | Open task |
|---|---|---|---|---|---|
| Ahrefs | 2026-12-14 | 2026-11-14 | 2,520 | Mina Hallberg | past notice, task created |
| Northpath Studio | 2027-01-31 | 2026-12-31 | 24,000 | Mina Hallberg | task due 2026-12-17 |

## 5. Gaps

- Typefully has no amount in the register; Tomas Eide supplies it.
- Ahrefs is in the plan under "tools" but was paid from the events budget line; Mina confirms the category.
- No `crm` adapter, so the pipeline reading for events is not available.

## Open decisions

1. Renew Ahrefs, which is past its notice date? Recommend: ask Mina to check whether the vendor still accepts a notice, then decide.
