# Example: Signup review for Brindle

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Brindle is an invented company: hosted log search for backend teams, with a 14-day free trial and no card. All numbers are invented.

## Title block

# Signup review: free trial

Audience: backend-engineer · trial · analytics range 2026-10-27 to 2026-11-23 · 2026-11-24 · Owner: Lena Hartmann (growth) · Quiver: artifact `Signup review: free trial 2026-11-24`

## 1. Flow as it is

Three screens from the homepage "Start free" button. After submit, a verification email gates the dashboard. The first screen after verification is an empty project with no sample data.

| Step | Screen | Fields | Required | Conversion from previous step | Source |
|---|---|---|---|---|---|
| 1 | Account | Email, password, GitHub button | Email, password | 58% of landings start the form | PostHog, range above |
| 2 | About you | Name, company, role, team size, phone | All five | 71% | PostHog |
| 3 | Pick a plan | Plan cards, card number | Card on "Team" only | 88% | PostHog |
| Verify | Email link | None | n/a | 64% click within 24 hours | PostHog |

## 2. Findings

| # | Issue | Impact | Fix | Priority |
|---|---|---|---|---|
| 1 | Step 2 requires phone and team size. Field-level data: 29% leave the screen on the phone field | 29% of step 2 leavers; the largest single drop in the flow | Remove phone; move team size to the first-run checklist | High |
| 2 | The plan screen appears before any product use, though the trial needs no card | Unmeasured: 12% leave step 3, reasons not captured | Skip the plan screen; assign the trial plan and ask at day 10 | High |
| 3 | Verification gates the dashboard; 36% do not verify within 24 hours | The largest loss after submit | Let people into the dashboard and verify before the first alert is sent | High |
| 4 | Error on a short password reads "Invalid input" | Unmeasured | Replace with copy in section 4 | Medium |
| 5 | The mobile viewport hides the GitHub button below the fold | Unmeasured: 22% of starts are mobile | Move the button above the email field | Medium |

## 3. Recommended changes

| Group | Finding # | Change | Owner | Due |
|---|---|---|---|---|
| Quick win | 4 | Replace error copy | Kofi Mensah (design) | 2026-11-30 |
| Quick win | 5 | Move GitHub button above email on mobile | Kofi Mensah | 2026-11-30 |
| High impact | 1, 2 | Collapse to one account screen and one optional profile card in the dashboard | Lena Hartmann | 2026-12-11 |
| High impact | 3 | Allow dashboard access before email verification | Anil Verma (engineering) | 2026-12-11 |

| Hypothesis | Variant | Primary metric | Guardrail metric | Earlier test in `learnings` |
|---|---|---|---|---|
| If we allow dashboard access before verification, trial-to-first-query rises because people see data in the first session | Unverified access for 24 hours | Share of signups that run a first query within one day | Spam signups per day | None |

## 4. Form redesign

| Order | Field | Required | Why it stays or moves | Where it moves to |
|---|---|---|---|---|
| 1 | GitHub button | No | Most of this audience has a GitHub account | Top of the form |
| 2 | Email | Yes | Account identity | Stays |
| 3 | Password | Yes | Needed for email signups | Stays |
| n/a | Name, company, role | No | Not needed to ingest logs | First-run checklist |
| n/a | Phone, team size | No | Sales follow-up only | Removed |

Copy: heading "Search your logs in five minutes"; button "Create account"; password error "Use at least 12 characters. A passphrase works."

## 5. Measurement

| Event | Fires when | Properties | Answers |
|---|---|---|---|
| `signup_field_error` | A field shows an error | field, message | Which field errors lose people |
| `signup_auth_method` | Account created | method (github, email) | GitHub versus email ratio |
| `first_query_run` | First search executes | seconds since signup | Whether unverified access leads to use |

## Open decisions

1. Remove the plan screen from the trial. Recommend: remove; the trial needs no card.
2. Skip adding Google SSO. Recommend: skip; 83% of accounts in the range use the GitHub button.
