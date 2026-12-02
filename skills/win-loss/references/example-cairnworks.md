# Example: Win-loss synthesis for Cairnworks

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Cairnworks is an invented database branching tool: it gives each pull request its own copy of a Postgres database. It sells to backend developers on small teams. Competitors named below are invented.

## Title block

# Win-loss synthesis: backend-developers

Window 3 to 26 Nov 2026 · Written 27 Nov 2026 · Owner: Imani Brooks, product marketing · 9 conversations: 6 lost, 2 won, 1 churned · Quiver: quiver.example/artifacts/wl-0093

## 1. What the conversations say

Lost (6): four of six buyers named copy time on large databases as what ended the evaluation. Stated, three of those four said "price"; the conversations show they never asked for a discount and each asked how long a branch takes on a 500 GB database. One buyer named a missing Terraform provider; one named support response time. Won (2) and churned (1) are too few for patterns; the signals are in section 3. Pattern: branch creation time on large databases. Signals: Terraform provider, support, onboarding docs.

## 2. Conversations

| # | Date | Outcome | Segment | Alternatives evaluated | Stated reason | Revealed reason | Primary reason | Quote permission | Research entry |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 3 Nov | lost | 11 to 50 staff, Rails, 400 GB | Forkbase | Price | Asked about branch time twice, no discount ask | time to value | anonymous | RE-201 |
| 2 | 5 Nov | lost | 11 to 50, Django, 700 GB | Forkbase | Price | Tested a 700 GB branch, timed out | time to value | ok | RE-202 |
| 3 | 7 Nov | lost | 1 to 10, Node, 20 GB | none | Timing | Wanted it, project paused | timing and priority | anonymous | RE-203 |
| 4 | 12 Nov | lost | 51 to 200, Go, 1.2 TB | Forkbase, Snapdb | Price | Asked for branch time on 1.2 TB first | time to value | no | RE-204 |
| 5 | 18 Nov | lost | 11 to 50, Rails, 300 GB | Forkbase | Missing Terraform provider | Blocked on infra-as-code policy | integration | anonymous | RE-205 |
| 6 | 24 Nov | lost | 11 to 50, Node, 450 GB | Snapdb | Price | Asked three times for branch time on 450 GB | time to value | anonymous | RE-206 |
| 7 | 10 Nov | won | 11 to 50, Rails, 80 GB | Forkbase | Fast branches | Ran trial on own data | time to value | ok | RE-207 |
| 8 | 20 Nov | won | 1 to 10, Django, 15 GB | none | Easy setup | Finished quickstart in the call | time to value | anonymous | RE-208 |
| 9 | 25 Nov | churned | 11 to 50, Go, 90 GB | none | Support slow | Three unanswered tickets in 6 weeks | support | anonymous | RE-209 |

## 3. Reasons by outcome

Lost (6)

| Primary reason | Conversations | Of total | Secondary mentions | Competitors involved | Pattern or signal |
|---|---|---|---|---|---|
| time to value | 4 | 4 of 6 | price (3) | Forkbase, Snapdb | Pattern |
| integration | 1 | 1 of 6 | none | Forkbase | Signal, one conversation |
| timing and priority | 1 | 1 of 6 | none | none | Signal, one conversation |

Won (2): both name branch speed on their own data; two of two conversations, a signal. Churned (1): support response time; one conversation, a signal.

## 4. Forces

| Force | What conversations said | Count | Quote | Matches context entry |
|---|---|---|---|---|
| Push | Staging databases drift and tests fail on stale data | 6 of 9 | "Our staging data is three months old." | `coreProblem` |
| Pull | Branch per PR in seconds | 2 of 2 wins | "I ran it on our own data and it was done before I looked away." | Differentiator "Branches in seconds, at any size" |
| Anxiety | Large databases will be slow or costly | 4 of 6 losses | "Does it still work at a terabyte?" | Objection "Won't scale past our data" |
| Habit | A shared staging database already exists | 5 of 9 | "We have one staging and everyone knows it." | Switching dynamic "One shared staging is tolerated" |

## 5. Against our context

| Context entry (quoted) | Field | Conversations touching it | Verdict | Context proposal |
|---|---|---|---|---|
| "Branches in seconds, at any size" | `keyDifferentiators` | 6 | contradicted for databases above 400 GB (4 of 4 above that size) | Yes: qualify the claim with the measured size range |
| "Won't scale past our data" | `objections` | 4 | supported as an objection; the answer in context has no benchmark | Yes: add a benchmark to the answer once measured |
| "One shared staging is tolerated" | `switchingDynamics` | 5 | supported | No |

## 6. Follow-ups

| # | Finding | Action | Owner | Skill | Due |
|---|---|---|---|---|---|
| 1 | Claim fails above 400 GB | Review the "at any size" claim on the homepage and pricing page | Imani Brooks | messaging-doc | 3 Dec 2026 |
| 2 | Time to value is the loss reason | Measure branch time at 400 GB, 700 GB, 1.2 TB and publish the numbers | Tomas Wright, engineering | docs-audit | 10 Dec 2026 |
| 3 | Three won and churn conversations only | Capture six more conversations, 3 wins and 3 churns | Imani Brooks | win-loss | 18 Dec 2026 |

## 7. Coverage

| Source | Read | Not readable | Notes |
|---|---|---|---|
| Sales call transcripts, 3 to 26 Nov | 7 | 2 (notes only, marked from notes) | Quotes in rows 3 and 9 are from notes |
| Churn note | 1 | 0 | |

The `meetings` adapter is not connected; transcripts were pasted. Connecting one would read calls without copy and paste.

## Open decisions

1. Which of the two proposed context updates should go to Quiver for approval first? Recommend: the differentiator qualification, because it is on the homepage.
