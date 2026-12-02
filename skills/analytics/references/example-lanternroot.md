# Example: Tracking plan for Lanternroot

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Lanternroot is an invented company that sells an edge function platform with a free tier.

## Title block

# Tracking plan: lanternroot.example and the dashboard app

Audience: web-developers · 2026-07-08 · Owner: Mateo Ruiz (growth engineer) · Tools: PostHog, GTM for the marketing site · Mode: audit and extension · Quiver: artifact link added on save

## 1. Decisions and questions

| Decision | Question the data answers | Metric | Owner |
|---|---|---|---|
| Where to spend the content budget | Which sources produce signups that deploy? | Signup-to-first-deploy rate by source | Lena Okafor |
| Whether to shorten onboarding | Where do new accounts stop? | Step completion in onboarding | Mateo Ruiz |
| Whether the free tier limit is right | How many free projects reach the limit? | Share of projects at limit | Dana Whitcombe |

Skipped: page views per session and time on site, because no decision above changes with them.

## 2. Events

| Event name | Category | Description | Properties | Trigger | Notes |
|---|---|---|---|---|---|
| signup_completed | Account | Account created | method, source_page | Server confirms the user record | Fire from the server only |
| project_created | Product | Any project created | project_count, template | Project API response | |
| function_deployed | Product | A function reaches the edge | runtime, deploy_ms, is_first | Deploy API response | `is_first` marks activation |
| function_invoked_first | Product | First external request served | region | Edge log pipeline | Activation confirmation |
| plan_upgraded | Revenue | Paid plan started | from_plan, to_plan | Billing webhook | |

## 3. Properties and dimensions

| Name | Scope | Parameter | Values | Used by |
|---|---|---|---|---|
| method | Event | method | email, github, google | signup_completed |
| runtime | Event | runtime | js, ts, wasm | function_deployed |
| plan | User | plan | free, team, scale | all product events |

No emails, names or user IDs go into any property or UTM.

## 4. Conversions and UTMs

| Conversion | Event | Counting |
|---|---|---|
| Signup | signup_completed | Once per user |
| Activation | function_deployed with is_first true | Once per user |
| Upgrade | plan_upgraded | Once per account |

| Partner or channel type | utm_source | utm_medium | utm_campaign | utm_content |
|---|---|---|---|---|
| Newsletter | `{partner}` | newsletter | `{partner}-{publication}-{yyyy}-{mm}` | `{placement}-{yyyy-mm-dd}` |
| Creator | `{platform}` | creator | `{creator}` | `{post-date}` |
| Community | `{community}` | community | `{community}-{program}` | channel or post |

Campaign names are copied from the Quiver campaign "edge-launch-q3". A channel rule groups chatgpt.com, perplexity.ai and claude.ai referrers as "AI assistants"; it is a floor, because many such visits arrive as direct.

## 5. Metric definitions

| Metric | Numerator | Denominator | Observation window | Pending cohorts | Cross-check |
|---|---|---|---|---|---|
| Signup-to-first-deploy rate | Signups with function_deployed where is_first is true, within 14 days | Signups in the cohort week | 14 days from signup | Cohorts under 14 days old | Count of users with a first deployment in the database |

Recomputation from rows: the four cohort weeks with a closed window hold 412 signups, of which 148 deployed within 14 days, which is 35.9%. The most recent cohort week is pending and excluded; counting it would lower the rate with signups who are still inside their window.

## 6. Validation

| Check | Result | Evidence | Owner |
|---|---|---|---|
| Events fire on the right triggers | Pass for 4 of 5; function_invoked_first not checked | Live events query | Mateo Ruiz |
| Property values populate | Pass | Property breakdown | Mateo Ruiz |
| No duplicate events | Fail for signup_completed | Section 7, finding 1 | Mateo Ruiz |
| Mobile and Safari | Not checked | None | Mateo Ruiz |
| No personal data | Pass | Property scan | Mateo Ruiz |

## 7. Audit findings

| # | Finding | Evidence | Severity | Fix | Owner |
|---|---|---|---|---|---|
| 1 | signup_completed fires twice per signup | 538 events against 412 user records in the same 28 days | High | Remove the GTM trigger on /welcome and keep the server event | Mateo Ruiz |
| 2 | Newsletter links use mixed case, "Newsletter" and "newsletter" | Source report shows both | Medium | Rebuild links from the shared value sheet | Lena Okafor |

Option A, keep both signal paths and deduplicate in the warehouse, favors speed but leaves the live dashboards wrong. Option B, delete the page-based trigger, serves the stated goal of trusted source reporting and costs one release. Recommend B.

## 8. Privacy

| Item | Choice |
|---|---|
| Consent mode | Analytics cookies on the marketing site start denied; app events use no cookies |
| IP handling | Truncated at ingestion |
| Retention | 14 months |
| Deletion | By user ID on request |

## Open decisions

1. Ship the fix for finding 1 before the edge-launch-q3 links go live? Recommend: yes, source reports are wrong while both triggers are active.
2. Track documentation search queries? Recommend: no, no decision in section 1 depends on them.
