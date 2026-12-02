# Example: Audience review for Ferrolane

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Ferrolane is an invented company that sells an API gateway written in Rust.

## Title block

# Audience review: platform-engineer

Period: 2025-01-01 to 2025-03-31 · 2025-04-07 · Adapters: crm, analytics; Treg not connected · Owner: Priya Raman · Quiver: artifacts/ar-0044

## 1. Data and coverage

| Source | Records | Period | Fill rate | Missing |
|---|---|---|---|---|
| crm (Attio): accounts at stage "active" | 412 | Q1 | title 80%, employees 91%, stack 0% | stack is not in the CRM |
| analytics (PostHog): accounts with 10 or more gateway events | 366 | Q1 | language property 97% | none |
| Treg | not connected | | | follower makeup by title and company size |

## 2. Profile versus real users

| Claim | Profile says | Observed | Source | Verdict |
|---|---|---|---|---|
| Seniority | staff or above | 36% (118 of 330) | crm | drifted |
| Company size | 200 to 2,000 employees | 71% (266 of 375) | crm | holds |
| Stack | Go or Rust services | 44% (161 of 355) | analytics | drifted |
| Use case | replacing Nginx with custom Lua | 21% (77 of 366) | analytics | wrong |
| Use case | rate limiting and auth at the edge | 63% (231 of 366) | analytics | holds (not in profile) |

## 3. Users who match no audience

| Group | Shared attributes | Share | n | Research support |
|---|---|---|---|---|
| Backend engineers at 30 to 200 person companies | senior, Node or Python, rate limiting only | 22% | 91 | Entry "Call 2025-02-18" |

## 4. Follower makeup

Treg is not connected. It would add follower title and company size for the brand's LinkedIn and X accounts, to compare with the 71% company-size match in the user data.

## 5. Research and hypotheses

- Entry "Call 2025-02-18" (backend engineer, 90-person company) says "I don't have a platform team, I have me." This matches the unlisted group.
- Hypothesis H2 ("platform teams drive adoption") is contradicted: 22% of real users sit outside platform teams.
- Learning L4 ("Lua is the draw") is broken by the 21% figure.

## 6. Proposed revisions

| Field | Current | Proposed | Evidence | Verdict |
|---|---|---|---|---|
| audiences.platform-engineer | "Staff-level engineers on platform teams at 200 to 2,000 person companies running Go or Rust, replacing Nginx with custom Lua." | "Senior and staff engineers at 200 to 2,000 person companies running Go, Rust, Node or Python, adding rate limiting and auth at the edge." | 330 CRM titles, 366 analytics accounts | seniority drifted, use case wrong |
| audiences.solo-backend-engineer | none | New entry: "Senior backend engineers at 30 to 200 person companies with no platform team, using rate limiting only." | 91 accounts, entry "Call 2025-02-18" | candidate audience |

## Open decisions

1. Add the solo-backend-engineer audience? Recommend: yes, because it is 22% of real users and a research entry confirms the profile.
2. Connect Treg before the next review? Recommend: yes, because follower data is the only way to test reach.
