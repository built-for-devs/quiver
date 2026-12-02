# Example: Idea shortlist for Quillpost

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

One finished shortlist, filled to `idea-shortlist-template.md`, for an invented company: Quillpost, an email API for developers who send transactional mail.

## Title block

# Idea shortlist: first 100 paying teams from developer search

Audience: app-developers · 2026-11-10 · Owner: Lena Brandt, founder · Quiver: artifact "Idea shortlist: first 100 paying teams 2026-11-10"

## 1. Situation

| Constraint | Value | Source |
|---|---|---|
| Stage | Early, 38 paying teams | Context, `businessModel` |
| Main growth goal | 100 paying teams | Supplied by the person |
| Budget per month | $1,500 | Supplied by the person |
| Team and hours | 2 engineers, 1 founder, 1 marketer at 10 hours per week | Supplied by the person |
| Tried | Product Hunt launch: 800 signups, 11 paid. LinkedIn ads at $2,000: 0 paid | Performance log, 2026-06 and 2026-08 |
| Admired tactic | Resend's free tools | Supplied by the person |

Use-case filter applied: low budget with a developer audience, so free tools and search before paid.

## 2. Shortlist

| Rank | Idea (number) | Category | Likely impact | Time to first result |
|---|---|---|---|---|
| 1 | Scanners (#21) | Free tools | High | 6 weeks |
| 2 | Easy Keyword Ranking (#1) | Content and SEO | Medium | 8 weeks |
| 3 | Open Source as Marketing (#123) | Platforms | Medium | 10 weeks |

### Scanners (#21)

**What it is:** a free page that checks a domain's SPF, DKIM and DMARC records and says what to fix.
**Why it fits:** the audience's top research entry is "emails land in spam after launch", and the free tool is a way to reach developers before they pick a provider. Paid ads reached none of them.
**How to start:** (1) list the five checks the scanner runs; (2) build it on the existing DNS lookup code; (3) add a signup prompt after the result.
**Expected outcome:** 30 percent of scanner users who fix a record start a trial, measured by the `scanner_fix` event.
**Resources needed:** one engineer at 12 hours per week for four weeks, no budget.

### Easy Keyword Ranking (#1)

**What it is:** pages for low-competition queries about email delivery errors.
**Why it fits:** the marketer already writes, and the support inbox lists 40 recurring error messages that developers search.
**How to start:** (1) pull the 40 error strings from support tags; (2) write one page for each of the ten most frequent; (3) link each page to the scanner.
**Expected outcome:** ten pages indexed and ranking in the top 20 for their error string.
**Resources needed:** marketer at 8 hours per week, no budget.

### Open Source as Marketing (#123)

**What it is:** release the template library used inside Quillpost as an open-source package.
**Why it fits:** engineers on the team already maintain it, and developers trust code they can read.
**How to start:** (1) pick a license; (2) move the library to a public repository; (3) add a README section that links to the API docs.
**Expected outcome:** 200 repository stars and 15 signups referred by the repository.
**Resources needed:** one engineer at 6 hours per week.

## 3. Skipped

| Idea (number) | Reason skipped |
|---|---|
| LinkedIn Ads (#28) | Spent $2,000 with no paid signup; the budget cannot support more testing |
| Conference Speaking (#70) | Travel exceeds a month's budget and no one on the team has a talk accepted |
| Referral program (#137) | Two-sided rewards need a larger base of paying teams to work; see `referrals` |

## 4. Sequence and resources

| Idea | Owner | Hours per week | Budget per month | First step | Success measure |
|---|---|---|---|---|---|
| Scanners (#21) | Kofi Mensah, engineer | 12 | $0 | Write the five checks, 2026-11-14 | Trials from `scanner_fix` |
| Easy Keyword Ranking (#1) | Ines Duarte, marketer | 8 | $0 | Pull 40 error strings, 2026-11-12 | Pages in top 20 |
| Open Source as Marketing (#123) | Kofi Mensah | 6 | $0 | Choose license, 2026-12-01 | Referred signups |
| Totals | | 26 | $0 | | Within $1,500 and the hours stated |

## Open decisions

1. Which idea should Quillpost run first for 100 paying teams? Options: Scanners (#21), Easy Keyword Ranking (#1), Open Source as Marketing (#123). Recommend: Scanners (#21).
2. Spend any of the $1,500 on a domain and hosting for the scanner? Recommend: yes, $20 per month.
