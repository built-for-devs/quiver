# Signup flow review template

The skeleton every run of `signup-cro` fills. Each section has four parts: **Purpose**, **Length**, **Structure** and **Voice notes**. The method's field-by-field guidance, single versus multi-step rules, mobile and post-submit checks and experiment ideas are in `SKILL.md`.

## Title block

- **Purpose:** tells the approver in one glance which flow, audience and data this review covers.
- **Length:** 20 to 50 words.
- **Structure:** `# Signup review: <flow>`, then one line: audience slug, flow type (trial, freemium, paid, waitlist), data range, date, owner, Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. Flow as it is

- **Purpose:** everyone reviewing agrees on what the flow does before changes are discussed.
- **Length:** 80 to 200 words plus the table.
- **Structure:** a short paragraph (flow type, entry points, what happens right after submit), then a table, one row per step or screen:

  | Step | Screen | Fields | Required | Conversion from previous step | Source |
  |---|---|---|---|---|---|

  `Source` is the analytics range, "walked with the browser adapter" or "described by the person". `Conversion` is "unmeasured" when no analytics data was read.
- **Voice notes:** describes, does not judge. Numbers carry their range.

## 2. Findings

- **Purpose:** the owner sees what is costing completions and why.
- **Length:** 200 to 500 words.
- **Structure:** a table, one row per finding, ordered by priority:

  | # | Issue | Impact | Fix | Priority |
  |---|---|---|---|---|

  Findings are grouped under the four principles: required fields, value before commitment, perceived effort, uncertainty; then mobile and post-submit.
- **Voice notes:** `Impact` states the mechanism and the measured number when one exists, or "unmeasured". One issue per row.

## 3. Recommended changes

- **Purpose:** the owner assigns work and chooses what to test.
- **Length:** 150 to 400 words plus the tables.
- **Structure:** three groups. Quick wins and high-impact changes as one table:

  | Group | Finding # | Change | Owner | Due |
  |---|---|---|---|---|

  Test hypotheses as a second table:

  | Hypothesis | Variant | Primary metric | Guardrail metric | Earlier test in `learnings` |
  |---|---|---|---|---|

- **Voice notes:** a change names the field or screen. A hypothesis follows "If we <change>, then <metric> moves because <reason>". Must not repeat a test already logged in `learnings`.

## 4. Form redesign

- **Purpose:** the designer and engineer build the revised form without asking what to write.
- **Length:** 0 to 400 words. Leave out when no redesign was requested.
- **Structure:** a table, then a short copy list:

  | Order | Field | Required | Why it stays or moves | Where it moves to |
  |---|---|---|---|---|

  Copy list: heading, button, placeholder, helper text and each error message, in `brandVoice`.
- **Voice notes:** copy uses `customerLanguage` and avoids `wordsToAvoid`. Error messages say what happened and what to do.

## 5. Measurement

- **Purpose:** the engineer instruments the flow so the next review has data.
- **Length:** 60 to 180 words plus the table.
- **Structure:** a table:

  | Event | Fires when | Properties | Answers |
  |---|---|---|---|

  Covers form start, completion, field-level focus, blur and error, step progression, social versus email ratio and time between steps.
- **Voice notes:** event names in the workspace's existing naming style when analytics shows one.

## Open decisions

- **Purpose:** what a person has to choose before the changes ship.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
