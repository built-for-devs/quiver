# Example: Plan 30/60/90 for Ravenmoor

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Ravenmoor is an invented observability agent for platform teams.

## Title block

# 30/60/90 plan: Priya Raman, Developer relations lead

Starts 2026-12-07 · manager Ines Varga · pillar education and community · lead · Quiver: artifact "30/60/90 plan: Priya Raman"

## 1. Situation

Ravenmoor's Q4 strategy has three bets: examples first, docs-first pricing page, community answers within a day. Docs visits are outside their usual range, up; time to first value is above its range, which is the wrong direction.

| Measure | Reading | Usual range | Target in strategy | Source |
|---|---|---|---|---|
| `docs_visits_28d` | 3,980 | 2,800 to 3,400 | none in strategy | weekly report 2026-11-23 |
| `time_to_first_trace_p50` | 14 minutes | 9 to 12 minutes | under 10 minutes | weekly report 2026-11-23 |
| `unanswered_threads_7d` | 7 | 3 to 6 | under 5 | community-health report 2026-11-20 |

## 2. Inherited

| Item | Kind | Owner now | Status | First action | By mark |
|---|---|---|---|---|---|
| Docs contractor (Joaquin Reyes) | vendor | Tomas Eide | active, no renewal date | read the scope and last deliverable | day 30 |
| Community channels | task | Tomas Eide | 7 unanswered threads | meet Tomas Eide, take over weekly review | day 30 |
| Examples repo, 2 failing in CI | task | none | open | read the failures | day 60 |
| Event budget line | budget | Mina Hallberg | 12,500 USD paid | read the budget report | day 60 |
| 2 direct reports (Tomas Eide, Dara Okafor) | person | Ines Varga | active | one-to-ones | day 30 |

## 3. Days 1 to 30: learn

| Person | Why | Question |
|---|---|---|
| Ines Varga | strategy owner | which of the three bets needs developer relations first |
| Tomas Eide | community | what are the seven unanswered threads about |
| Dara Okafor | docs reviews | how are docs pages reviewed and how long does it take |
| Joaquin Reyes | docs contractor | what is in scope and what is waiting |

Read: positioning and voice in context, the Strategy artifact, the last four weekly reports, research entries r_31 to r_44. Access: analytics workspace, examples repo, community channels. Written summary of what you found, to Ines Varga at day 30. No targets.

## 4. Days 31 to 60: change one thing

| Change | Pillar | Measure and reading | Hypothesis | Reviewer | Done when |
|---|---|---|---|---|---|
| Put the install command first in the quickstart, step 3 | education | `time_to_first_trace_p50`, 14 minutes | 4 of 6 interviews (r_31 to r_36) install before reading | Dara Okafor | page published, event recorded |
| Add an answer owner rota for community threads | community | `unanswered_threads_7d`, 7 | threads wait when no one is named (community-health 2026-11-20) | Tomas Eide | rota in the team reference |

## 5. Days 61 to 90: own a result

| Measure | Starting reading | Usual range | Target | Report due | Reviewer |
|---|---|---|---|---|---|
| `time_to_first_trace_p50` | 14 minutes | 9 to 12 minutes | under 10 minutes, from the strategy | day 90 | Ines Varga |

The first report is written by Priya Raman: the number, the change, what was done, what was learned.

## 6. Day 365

| Outcome | Objective in strategy | Measure | Starting reading | Target |
|---|---|---|---|---|
| Quickstart under ten minutes for most users | developers reach first value | `time_to_first_trace_p50` | 14 minutes | under 10 minutes |
| Community answers within a day | community responsiveness | `unanswered_threads_7d` | 7 | under 5 |
| Docs growth | developers find the docs | `docs_visits_28d` | 3,980 | no target in strategy; set with Ines Varga at day 45 |

By day 365 the examples repo passes in CI and Tomas Eide has taught Dara Okafor the community review.

## 7. Check-ins and risks

| Check-in | Who | Reads | Asks |
|---|---|---|---|
| Weekly one-to-one | Ines Varga and Priya Raman | this plan and the weekly report | what blocks the next item |
| Day 30 review | Ines Varga | the written summary | what to change in the plan |
| Day 60 review | Ines Varga and Dara Okafor | the quickstart change and its reading | keep or reverse |
| Day 90 review | Ines Varga and Tomas Eide | the first report | are the measure and target right |

Risks: no link for the analytics workspace in the team reference (Tomas Eide supplies it); two failing examples (CI record); the docs contractor has no renewal date, so notice cannot be computed.

## Open decisions

1. Should the event budget line move to Priya Raman at day 60? Recommend: no; Mina Hallberg keeps it, and Priya reads it.
