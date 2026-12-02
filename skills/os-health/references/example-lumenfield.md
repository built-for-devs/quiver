# Example: OS health report for Lumenfield

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Lumenfield is an invented edge-functions platform for frontend teams.

## Title block

# OS health: 2026-10-30 to 2026-11-26

1 job failing, 1 paused, 2 noisy sources, 3 skills with no use · Quiver: artifact "OS health: 2026-10-30 to 2026-11-26"

## 1. Failed and paused jobs

| Job | Runs | Failures | Failed step | Error as recorded | Last success | State | Owner |
|---|---|---|---|---|---|---|---|
| daily-review | 28 | 3 | step 4, read analytics | "401 from PostHog" | 2026-11-24 | recovered | Ines Varga |
| community-health | 4 | 4 | step 2, read channels | "failed: auth community" | 2026-10-23 | paused | Ines Varga |
| weekly-report | 4 | 0 | none | none | 2026-11-23 | none | Ines Varga |

The `community-health` job is paused by decision d_88, which names the community service. Its last success was 2026-10-23, before the window.

## 2. Jobs that produced nothing

| Job | Scheduled runs | Runs with output | Measure it serves | Measure moved |
|---|---|---|---|---|
| competitor-watch | 4 | 0 | none in the Strategy artifact | not applicable |

`competitor-watch` is quiet and serves no strategy measure, so it is not flagged.

## 3. Decision sources

| Source skill | Decisions | Yes | No | Unanswered | Noise rate | Noisy | Likely cause |
|---|---|---|---|---|---|---|---|
| competitor-watch | 9 | 2 | 3 | 4 | 0.78 | yes | four of the last five (d_71, d_74, d_77, d_80) are price changes under 5% |
| content-draft | 6 | 5 | 1 | 0 | 0.17 | no | none |
| community-reply | 3 | 1 | 0 | 2 | too few to judge | too few to judge | fewer than five |
| social-pipeline | 12 | 4 | 2 | 6 | 0.67 | yes | six unanswered posts older than seven days, d_60 to d_69 |

## 4. Skills with no use

| Skill | Last use | Uses in 90 days | Category |
|---|---|---|---|
| podcast-outreach | never | 0 | unused |
| hackathon | 2026-05-02 | 0 | no occasion |
| sponsorships | never | 0 | unused |

## 5. Proposed fixes

1. `competitor-watch` raises price changes under 5%. Fix: raise the price-change threshold from 3% to 10%. Owner: Ines Varga. Evidence: d_71, d_74, d_77, d_80.
2. `social-pipeline` leaves six posts unanswered. Fix: change the daily decision into one weekly list. Owner: Ines Varga. Evidence: d_60 to d_69.
3. `community-health` is paused on auth. Fix: restore the community connection, then re-run the connection check for that service. Owner: Ines Varga. Evidence: d_88.

No fix is proposed for the three unused skills; the owner chooses whether to schedule or switch off.

## Open decisions

1. Does the team want `podcast-outreach` and `sponsorships` switched off in the settings? Recommend: leave both; neither is in the plan's bets, so unused is expected.
