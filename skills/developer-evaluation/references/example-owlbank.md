# Example: Developer evaluation for Owlbank

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Owlbank is an invented company that sells a secrets manager for small engineering teams.

## Title block

# Developer evaluation: first-secret quickstart

Audience: backend-engineer · Mode: synthesise · 2025-06-24 · Owner: Jonas Feld · 6 sessions · Quiver: artifacts/de-0017

## 1. Question

Can a backend engineer who has never used Owlbank store a secret and read it from a running service within 15 minutes using only the quickstart? Journey stage: Onboarding Setup. A no sends the quickstart back to rewrite; a yes moves the effort to the CI integration page.

## 2. Screener

| # | Question | Purpose | Disqualify when |
|---|---|---|---|
| 1 | What is your role and for how long? | seniority | under 2 years |
| 2 | Which languages did you use last month? | stack | none of Go, Node, Python |
| 3 | When did you last add a secret to a service? | recency | over 12 months |
| 4 | How did you store it? | alternatives | none |
| 5 | How many engineers at your company? | size | over 500 |
| 6 | Do you work on a secrets product? | conflict | yes |

## 3. Sample and candidates

Six sessions: four newcomers, two who used a competitor in the last year.

| Candidate role | Source | Newcomer or existing | Screener result | Incentive |
|---|---|---|---|---|
| backend engineer | Jonas's list, week 1 | newcomer | pass | 75 USD gift card |
| backend engineer | community Slack volunteers | newcomer | pass | 75 USD gift card |
| senior engineer | community Slack volunteers | competitor user | pass | 75 USD gift card |

(Three of six rows shown; the full list is in the artifact.)

## 4. Tasks

| # | Goal | Starting state | Success | Limit |
|---|---|---|---|---|
| 1 | "Get an account and your first project ready." | no account | project exists | 5 min |
| 2 | "Store the database password so your service doesn't read it from .env." | sample service in Node | secret listed in the project | 8 min |
| 3 | "Run the sample service so it connects using that secret." | task 2 done | service logs a connection | 10 min |
| 4 | "A teammate left. Make sure they can't read it any more." | task 3 done | access removed | 8 min |

## 5. Session protocol

1. Record with consent in the first minute.
2. "Please think aloud. I won't answer how-to questions; I'll note where it gets hard. We are testing the quickstart, not you."
3. Read each task aloud and show it in text.
4. Offer a hint only after the limit or on request. Rung 1: restate the goal. Rung 2: point to the docs sidebar. Rung 3: show the step.
5. Close: "What was hardest?" "What did you expect that wasn't there?" "What would you tell a colleague?"

## 6. Invitation

Subject: 45 minutes to try a quickstart, 75 USD

"I'm Jonas at Owlbank. We're testing our quickstart with backend engineers who have added a secret to a service in the last year. You would spend 45 minutes on a video call doing four small tasks while talking us through it. We'll record your screen and voice; the recording stays with our research team and quotes use your role, never your name. You receive a 75 USD gift card whether or not you finish. Reply yes and I'll send times."

## 7. Results by task

| Task | Completed unaided | Completed with hint | Failed | Median time |
|---|---|---|---|---|
| 1 Account and project | 6 of 6 | 0 | 0 | 3 min |
| 2 Store the password | 3 of 6 | 2 | 1 | 9 min |
| 3 Run the service | 2 of 6 | 2 | 2 | 12 min |
| 4 Remove a teammate | 4 of 6 | 1 | 1 | 6 min |

## 8. Findings

| Finding | Sessions | Severity | Stage | Evidence | Task link |
|---|---|---|---|---|---|
| The quickstart shows the CLI install after the SDK step, so developers write code before they have a token | 4 of 6 | blocked | Onboarding Setup | "Where do I get the key it wants?" (backend engineer) | tasks/902 |
| The sample service reads `OWLBANK_TOKEN`, the dashboard calls it "access key" | 3 of 6 | slowed | Onboarding Setup | "Is the token the same as the key?" (senior engineer) | tasks/903 |
| Removing a member is under Billing | 2 of 6 | slowed | Adoption | "Why would that be under billing?" (backend engineer) | tasks/904 |

Watch items (one session): one developer expected a `.env` import button.

## 9. Hypotheses and follow-ups

| Hypothesis | Signal | Note |
|---|---|---|
| H3: developers expect environment variables to stay the default | contradicts | 4 of 6 asked how to stop using them without being prompted |
| H5: the dashboard is rarely needed in setup | supports | 5 of 6 finished task 2 from the CLI |

Follow-ups: rerun tasks 2 and 3 with four new developers after the quickstart reorder (owner Jonas Feld).

## Open decisions

1. Rerun tasks 2 and 3 with four new developers? Recommend: yes, because the first finding changes the page order and needs a fresh check.
2. Pay the incentive on completion or on attendance for the rerun? Recommend: attendance, so the quickstart's failures don't cost the participant.
