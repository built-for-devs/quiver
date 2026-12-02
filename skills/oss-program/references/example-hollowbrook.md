> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

# Example: Open-source program plan for Hollowbrook

Hollowbrook is an invented company: a managed Postgres connection pooler built on an open-source core called hollowpool. The plan covers its own repositories and the projects the product depends on.

## Title block

# Open-source program: Hollowbrook

Audience: backend-and-database-engineers · 2026-11-27 · Owner: Sunita Rao (developer relations) · Quiver: art_oss_0388

## 1. Stance

Hollowbrook's audience reads the hollowpool repository before they read the site. Research entry "Evaluation habits" has 9 of 12 interviewees saying they check issue response time first. The program serves that behavior, then repays the projects the pooler is built on.

| Mode | Goal | Owner | Capacity (funds, hours) | Chosen |
|---|---|---|---|---|
| Steward | Contributors and trust from people who read the repo | Sunita Rao | 1 engineer at 4 hours a week (Arjun Mehta) | Yes |
| Support | Safety of two single-maintainer dependencies | Arjun Mehta | 1,800 a year, 2 hours a week of review | Yes |
| Participate | Credibility at database conferences | Sunita Rao | None set | No: no budget and no named contributor |

## 2. Inventory

| Repository | License | Last release | Open issues | Oldest open PR | CONTRIBUTING | CoC | SECURITY | Templates | Governance |
|---|---|---|---|---|---|---|---|---|---|
| hollowpool | Apache-2.0 | 2026-10-30 | 61 | 74 days | No | No | Yes | No | No |
| hollowpool-helm | Apache-2.0 | 2026-09-12 | 8 | 12 days | No | No | Not readable | No | No |

| Dependency | Used in | Direct or indirect | Maintainers | Last release | Funding file |
|---|---|---|---|---|---|
| pgframe | hollowpool core | Direct | 1 | 2026-08-02 | Yes |
| stitchmig | Migrations tooling | Direct | 2 | 2026-11-04 | No |
| wireprobe | CI tests | Direct | 4 | 2026-11-19 | Yes |

## 3. Projects to support

| Project | Score | Why | Form of support | Amount or hours | Owner | Maintainer status |
|---|---|---|---|---|---|---|
| pgframe | 9 | Critical (2), one maintainer (2), audience uses it (2), funding file (2), Arjun can contribute (1) | Money, then review time | 100 a month, 2 hours a week | Arjun | Not contacted |
| stitchmig | 6 | Critical (2), two maintainers (1), overlap (1), no stated policy (1), Arjun can contribute (1) | Review time | 1 hour a week | Arjun | Not contacted |

Excluded: wireprobe. Four maintainers, steady releases, test-only use; score 3.

## 4. Guidelines for the company's own repos

| Repository | File or setting | Current state | Proposal | Pull request decision |
|---|---|---|---|---|
| hollowpool | CONTRIBUTING | Missing | Setup, tests, what a good pull request contains, reviewers, response time of 3 working days | D2 |
| hollowpool | Issue templates | Missing | Bug form (version, reproduction, expected) and feature form | D2 |
| hollowpool | CODE_OF_CONDUCT | Missing | Adopt a standard code; Sunita enforces | D3 |
| hollowpool | Sign-off | None | DCO or CLA: flagged for counsel | Open decision 1 |
| hollowpool-helm | SECURITY | Not readable | Check, then copy from hollowpool | D3 |

The 3 working days response time is owned by Arjun Mehta, who triages Monday, Wednesday and Friday.

## 5. Maintainer relations

Contribute first, ask second. No logos, no quotes, no "partnership".

| Maintainer | Project | What we use it for | What we offer | Their stated preferences | Decision |
|---|---|---|---|---|---|
| Nell Waverly | pgframe | Parses the wire protocol in the pooler | 100 a month and 2 hours a week of review | FUNDING file invites monthly sponsors | D4 |

Draft: "I'm Arjun Mehta at Hollowbrook. Our pooler parses the Postgres protocol with pgframe. We would like to sponsor the project at 100 a month and to review pull requests two hours a week if useful. No reply is needed, and you can decline. Contact: arjun at hollowbrook."

## 6. Public posture

| Item | Channel | Names or sums included | Consent | Owner | Carried out by |
|---|---|---|---|---|---|
| "What we support" page | Site | Project names only | Required from each maintainer | Sunita | content-publish |
| Quarterly contribution note | Blog | Merged pull requests, no sums | Not needed for own work | Arjun | content-publish |

## 7. Risks and flags

| Risk | How it shows up | Check | Owner | Needs counsel |
|---|---|---|---|---|
| Sign-off approach | Contributors object to a CLA | Counsel opinion | Sunita | Yes |
| Burden on a one-person project | Review time becomes noise | Ask maintainer after 2 months | Arjun | No |
| Sponsorship washing | Gifts announced louder than the work | Public posture reviewed | Sunita | No |

## 8. Measures

| Measure | Source | Owner | Read |
|---|---|---|---|
| Median time to first response on hollowpool | repo | Arjun | Monthly |
| First-time contributor pull requests | repo | Arjun | Monthly |
| Merged upstream pull requests to pgframe | repo | Arjun | Quarterly |
| Share of interviewees who check response time first | research | Sunita | Each research round |

## Open decisions

1. DCO or CLA for hollowpool? Recommend: DCO, subject to counsel.
2. Is the sponsorship amount of 100 a month approved? Recommend: yes.
3. Who triages when Arjun is out? Recommend: Sunita names a backup before D2.
