> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

# Example: Enrichment profile for Quillon

Quillon is an invented company: a command-line tool for managing application secrets. This batch is five recent signups. All names and companies are invented.

## Title block

# Enrichment: Week 47 signups

Audience: security-minded-backend-engineers · 2026-11-27 · Score 26/30 · Quiver: art_enr_0719

## 1. Batch and sources

| Item | Value |
|---|---|
| Contacts supplied | 5 |
| After cleaning | 5 (1 role mailbox on a free-mail domain, no person and no company) |
| Resolved to a company | 4 |
| Resolved to a person | 3 |
| Not found | 2 persons (sg_1044, sg_1046) |
| Sources used | Company sites, public GitHub |
| Paid calls made and cap | 0 calls; no cap set; Treg not connected |

## 2. Profiles

| Contact id | Company | What it does | Engineering size | Role | Seniority | Stack | Country | Fit | Confidence |
|---|---|---|---|---|---|---|---|---|---|
| sg_1042 | Northfield Freight Systems | Logistics software for carriers | Not found | Staff platform engineer | Individual contributor | Go, Terraform | Not found | Strong | Confirmed (role), single source (stack) |
| sg_1043 | Apiary Health | Appointment software for clinics | 20 to 50 engineers, from careers page | Engineering manager | Manager | Not found | Not found | Partial | Single source |
| sg_1044 | Lumen & Pike | Design agency | Not found | Not found | Not found | Not found | Not found | Weak | Single source |
| sg_1045 | Bellwether Data | Analytics warehouse | 200 to 500 engineers, from engineering blog | Senior backend engineer | Individual contributor | Python, Rust | Not found | Strong | Confirmed (role), single source (stack) |
| sg_1046 | Not found (role mailbox) | Not found | Not found | Not found | Not found | Not found | Not found | Unknown | None |

## 3. Sources and footprint

| Contact id | Fields | Value | Source URL | Read on | Confidence |
|---|---|---|---|---|---|
| sg_1042 | Company, what it does | Northfield Freight Systems, logistics software for carriers | https://northfield-freight.example/about | 2026-11-27 | Single source |
| sg_1042 | Role | Staff platform engineer | https://northfield-freight.example/team | 2026-11-27 | Confirmed (team page, public GitHub bio) |
| sg_1042 | Stack | Go, Terraform | https://github.example/lioba-okonkwo | 2026-11-27 | Single source; inferred from 7 of 9 public repositories |
| sg_1043 | Company, what it does, engineering size | Apiary Health, appointment software for clinics, 20 to 50 engineers | https://apiary-health.example/careers | 2026-11-27 | Single source; size inferred from open roles listed |
| sg_1043 | Role | Engineering manager | https://apiary-health.example/team | 2026-11-27 | Single source |
| sg_1044 | Company, what it does | Lumen & Pike, design agency | https://lumenpike.example | 2026-11-27 | Single source |
| sg_1045 | Company, what it does, engineering size | Bellwether Data, analytics warehouse, 200 to 500 engineers | https://bellwether-data.example/engineering | 2026-11-27 | Single source |
| sg_1045 | Role | Senior backend engineer | https://bellwether-data.example/about | 2026-11-27 | Confirmed (team page, speaker page) |
| sg_1045 | Stack | Python, Rust | https://github.example/ines-varga | 2026-11-27 | Single source; inferred from 5 of 6 public repositories |

| Contact id | Item | URL | Why it matters to the audience |
|---|---|---|---|
| sg_1042 | Repository: a Terraform module for rotating database credentials | https://github.example/lioba-okonkwo/rotate-db | Solves the rotation problem the product addresses |
| sg_1045 | Talk: "Secrets in a Rust service" | https://bellwether-data.example/talks/secrets-rust | Names the same pain in the audience's words |

## 4. Fit

| Contact id | Fit | Role | Stack | Company size | Reasons |
|---|---|---|---|---|---|
| sg_1042 | Strong | Platform engineer matches | Go and Terraform match | Not found | Role and stack match with sources; size unknown, two of three sourced |
| sg_1043 | Partial | Manager, adjacent to practitioner | Not found | 20 to 50, inside the range | Company size matches; role adjacent |
| sg_1044 | Weak | Not found | Not found | Agency, outside the range | Only the company is known, and it is an agency |
| sg_1045 | Strong | Backend engineer matches | Python and Rust, Rust matches | 200 to 500, inside the range | Role and size match with sources |
| sg_1046 | Unknown | Not found | Not found | Not found | Role mailbox, fewer than two fields |

## 5. Gaps

| Contact id | Field | Why empty | What would fill it |
|---|---|---|---|
| sg_1044 | Role | No public team page; no public GitHub profile for the address | The signup form asking for a role |
| sg_1042 | Engineering size | Company does not publish it | Treg company data |
| sg_1043 | Stack | No public repositories | The signup form asking for a stack |
| sg_1046 | Company | Role mailbox on a free-mail domain | The person replying |

## 6. Handling

- Collected: the fields in the method list, from public pages and public GitHub.
- Never collected: private accounts, personal contact details, anything inferring age, gender or nationality.
- Retention: 30 days, set by Anneke Vos; archive afterwards.
- Readers: workspace members.

## Open decisions

1. Add a role and stack field to the signup form? Recommend: yes, it removes 2 of 4 gaps without lookups.
2. Set a Treg per-run cap in the integrations config? Recommend: only if engineering size is needed for fit.
