# Example: Strategy for Fieldnote

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Fieldnote is an invented OpenAPI documentation generator for backend teams.

## Title block

# Strategy: Fieldnote, Q1

Audience: backend-leads · Stage: Series A · Period: January to March · Owner: Aiko Brandt · Quiver: artifact "Strategy: Fieldnote, Q1 2026-11-24"

## 1. Where we are

Stage: Series A. The biggest risk is spreading across too many channels. Evidence: the performance log shows posts on four channels last quarter and signups traced to one (search).

| Fact | Value | Source |
|---|---|---|
| Last period's measure: signups from search, 28d | 410, target 500 | performance log, 2026-10-02 |
| Last period's measure: activated accounts | unmeasured | no recorded slug |
| Active hypothesis | Generated reference pages are what developers share | `activeHypotheses` 2 |
| Learning | Posts with a working example got 3 of the 4 replies | learnings, 2026-09-18 |
| Running campaigns | Docs changelog series | list_campaigns |

## 2. Objectives and measures

| Objective | Key result | Metric slug | Baseline | Target | Source | Owner |
|---|---|---|---|---|---|---|
| Backend leads find Fieldnote when they search for API docs tooling | Search clicks, 28d | `search_clicks_28d` | 520, 2026-11-23 | 600 (proposed: top of the last eight readings, 430 to 520, plus the largest weekly gain of 40) | search-console | Aiko Brandt |
| New accounts reach a generated reference page | Accounts with a published reference page, 28d | `accounts_first_reference_28d` | baseline to establish | set after the first reading | analytics | Tomasz Wirth |

## 3. Bets

| Bet | Hypothesis | Key result | Owner | Cost | Kill criterion |
|---|---|---|---|---|---|
| Comparison pages for the three tools buyers name | If we publish three comparison pages, search clicks for comparison queries rise by 60 per 28 days | `search_clicks_28d` | Aiko Brandt | 6 hours per week | Under 20 added clicks after eight weeks |
| Working example in every post (continue) | If every post carries a runnable example, replies per post stay at or above last quarter's 4 | `search_clicks_28d` | Imani Cole | 2 hours per week | Replies fall below 2 per post for four posts |
| First-run checklist in the app | If new accounts see a three-step checklist, accounts with a published reference page rise | `accounts_first_reference_28d` | Tomasz Wirth | 10 hours of product work | No rise after 200 new accounts |

## 4. Not doing

| Option | Reason | What would change the answer |
|---|---|---|
| Paid search | No spend approved; the one working channel is organic | An approved budget and a measured cost per activated account |
| Conference sponsorship | No audience evidence in research for conferences | Three research entries naming a conference |
| A podcast | Capacity: Imani has no spare hours | A hire in content |

## 5. Review rhythm

| Measure | Read by | Compared against | Reported in |
|---|---|---|---|
| `search_clicks_28d` | daily-review | its usual range | weekly-report |
| `accounts_first_reference_28d` | daily-review | its usual range | weekly-report |
| Both objectives | weekly-report | targets | leadership-report |

## 6. Context proposals

1. "If we publish comparison pages for the three tools buyers name, comparison-query clicks rise." Evidence: research entries 12 and 19.
2. "A three-step first-run checklist raises the share of new accounts that publish a reference page." Evidence: onboarding notes in research entry 23.

# Playbook: Fieldnote

## P1. Stage failure modes

| Failure mode | Sign in the data | What to do |
|---|---|---|
| Too many channels | posts on four or more channels, signups traced to one | cut to the channels with traced signups |
| Activity reported as results | weekly updates list posts, not measures | report key results first |

## P2. Tactics by journey stage

| Journey stage | Tactic | Use when | Skill | Evidence |
|---|---|---|---|---|
| Discovery | Comparison pages | buyers name alternatives in research | `competitors` | research entries 12, 19 |
| Discovery | AI visibility gaps to pages | a problem-aware prompt names a competitor and not us | `ai-visibility` | no evidence in this workspace |
| First Impression | Answer-first landing pages | the first screen does not say what it does | `copywriting` | learning 2026-09-18 |
| Onboarding Setup | First-run checklist | accounts sign up and do not reach a first output | `onboarding-cro` | no evidence in this workspace |
| First Value | Working example in docs | replies ask how to run it | `content-strategy` | learning 2026-09-18 |

## Open decisions

1. The target for `search_clicks_28d` is proposed at 600. Confirm or replace. Recommend: confirm.
2. Approve 10 hours of product work for the checklist bet. Recommend: yes.
