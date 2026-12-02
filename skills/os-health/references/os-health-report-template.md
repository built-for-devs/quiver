# OS health report template

The skeleton every run of this skill fills. Each section has four parts: **Purpose**, **Length**, **Structure** and **Voice notes**.

## Title block

- **Purpose:** the reader knows the window and the counts at a glance.
- **Length:** 20 to 40 words.
- **Structure:** `# OS health: <window start> to <window end>`, then one line: jobs failed, jobs paused, noisy sources, unused skills, Quiver artifact link.
- **Voice notes:** counts only. No verdict.

## 1. Failed and paused jobs

- **Purpose:** the owner sees what is broken and since when.
- **Length:** 40 to 300 words.
- **Structure:** a table:

  | Job | Runs | Failures | Failed step | Error as recorded | Last success | State | Owner |
  |---|---|---|---|---|---|---|---|

- **Voice notes:** state is "failing", "paused", "recovered". Error text is quoted from the record. Says "no failures" when none.

## 2. Jobs that produced nothing

- **Purpose:** the owner sees jobs that are quiet while their measures moved.
- **Length:** 0 to 200 words.
- **Structure:** a table:

  | Job | Scheduled runs | Runs with output | Measure it serves | Measure moved |
  |---|---|---|---|---|

- **Voice notes:** a quiet job with a quiet measure is not listed. Leave out when none.

## 3. Decision sources

- **Purpose:** the team sees where decisions are noise.
- **Length:** 80 to 350 words.
- **Structure:** a table:

  | Source skill | Decisions | Yes | No | Unanswered | Noise rate | Noisy | Likely cause |
  |---|---|---|---|---|---|---|---|

- **Voice notes:** likely cause cites decisions by id. "Too few to judge" under five decisions.

## 4. Skills with no use

- **Purpose:** the owner decides what to use or switch off.
- **Length:** 40 to 250 words.
- **Structure:** a table:

  | Skill | Last use | Uses in 90 days | Category |
  |---|---|---|---|

- **Voice notes:** category is "unused" or "no occasion". No removal advice.

## 5. Proposed fixes

- **Purpose:** the person approves each fix as a decision.
- **Length:** 40 to 250 words.
- **Structure:** a numbered list, one per finding: finding, fix, owner, evidence link.
- **Voice notes:** each fix is one action. None for a finding with no fix.

## Open decisions

- **Purpose:** what a person has to choose before the report is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
