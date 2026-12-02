# Dogfooding report template

The skeleton every run of this skill fills. Plan mode fills sections 1 to 3; report mode fills the rest. Each section has four parts: **Purpose**, **Length**, **Structure** and **Voice notes**.

## Title block

- **Purpose:** tells a reader what area was used, by whom and over which period.
- **Length:** 20 to 40 words.
- **Structure:** `# Dogfooding report: <area>`, then one line: audience persona, period, participants by role, owner, Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. Real work

- **Purpose:** participants and the owner agree on the work that exercises the product.
- **Length:** 60 to 150 words.
- **Structure:** a table:

  | Person (role) | Real task | Persona used | Where their knowledge differs from the audience's |
  |---|---|---|---|

- **Voice notes:** tasks are work that had to be done anyway.

## 2. Logging rules

- **Purpose:** every participant logs the same way.
- **Length:** 60 to 150 words.
- **Structure:** bullets with the friction log columns and the rules.
- **Voice notes:** imperative.

## 3. Period and check-in

- **Purpose:** the owner knows when logs are collected.
- **Length:** 20 to 60 words.
- **Structure:** dates, owner, location of the logs.
- **Voice notes:** calendar dates only.

## 4. Coverage

- **Purpose:** a reader judges how much was seen.
- **Length:** 60 to 150 words.
- **Structure:** a table:

  | Person | Events logged | Days active | Stages touched | Tracker queried |
  |---|---|---|---|---|

- **Voice notes:** counts only. Say when a participant logged nothing.

## 5. Findings

- **Purpose:** the product owner sees what to fix first.
- **Length:** 250 to 600 words.
- **Structure:** a table:

  | Finding (cause) | Occurrences | People | Severity | Stage | Tracker match | Status | Minutes lost |
  |---|---|---|---|---|---|---|---|

  Tracker match is an issue link or `none`. Status is open, regression candidate or new.
- **Voice notes:** a finding names a cause, not a symptom.

## 6. Insider workarounds

- **Purpose:** the docs owner sees where a developer outside the team would be stuck.
- **Length:** 60 to 200 words.
- **Structure:** a table:

  | Finding | What the person knew | Where the audience would find it | Gap |
  |---|---|---|---|

- **Voice notes:** leave the section out when none occurred, and say so in one line.

## 7. What works

- **Purpose:** the team protects what developers like.
- **Length:** 40 to 120 words.
- **Structure:** bullets from `works` rows with the event.
- **Voice notes:** facts, not praise.

## 8. Hypotheses and follow-ups

- **Purpose:** ties findings to what the team believed and lists the tasks created.
- **Length:** 60 to 200 words.
- **Structure:** a table of active hypotheses with signal, then a table of tasks:

  | Task | Finding | Owner | Link |
  |---|---|---|---|

- **Voice notes:** contradictions first.

## Open decisions

- **Purpose:** what a person has to choose before this deliverable is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
