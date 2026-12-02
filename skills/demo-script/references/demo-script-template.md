# Demo script template

The skeleton every run of `artemis:demo-script` fills. Each section has four parts: **Purpose**, **Length**, **Structure** and **Voice notes**.

## Title block

- **Purpose:** tells a reader which scenario, for whom, how long, and whether it was verified in the product.
- **Length:** 20 to 40 words.
- **Structure:** `# Demo script: <scenario>`, then one line: audience, setting, length, date, presenter, Quiver artifact link, rubric score, verified or unverified.
- **Voice notes:** no tagline.

## 1. Scenario

- **Purpose:** the presenter and the approver agree on the situation and the outcome the demo ends on.
- **Length:** 60 to 150 words plus the table.
- **Structure:** a table:

  | Field | Value |
  |---|---|
  | Viewer and their situation | |
  | Outcome the demo ends on | |
  | Setting | |
  | Length and buffer | |
  | Environment | |
  | First value arrives at | |

- **Voice notes:** the situation uses the audience's words. First value arrives within the first third of the time.

## 2. Prep checklist

- **Purpose:** the presenter sets the environment so nothing is set up on screen.
- **Length:** 60 to 200 words.
- **Structure:** a checkbox list: account state, seed data, tabs, flags, notifications, display size, fallbacks loaded, reset step.
- **Voice notes:** each item is checkable.

## 3. Script

- **Purpose:** the presenter runs the demo from this table.
- **Length:** 100 to 200 words per step, within the step's word budget.
- **Structure:** a table:

  | Step | Time | Show | Say | Claim source | If it goes wrong |
  |---|---|---|---|---|---|

  followed by a total line: the sum of step times, the buffer, and the length.
- **Voice notes:** Say is spoken English, short sentences, `customerLanguage`; no word from `wordsToAvoid`; no em dashes; no hype. Show uses the product's exact labels.

## 4. Questions to expect

- **Purpose:** the presenter answers the usual interruptions from sources.
- **Length:** 80 to 250 words plus the table.
- **Structure:** a table:

  | Question | Answer | Source | Screen to switch to |
  |---|---|---|---|

- **Voice notes:** an answer with no source says "gap" and names who to ask.

## 5. Close

- **Purpose:** the viewer knows the one thing to do next.
- **Length:** 30 to 80 words.
- **Structure:** the spoken close, the link or command, where it comes from.
- **Voice notes:** one action.

## 6. Verification log

- **Purpose:** the presenter and approver see what was checked in the product.
- **Length:** 40 to 200 words plus the table.
- **Structure:** a table:

  | Step | Status | Detail |
  |---|---|---|

  Status is `verified`, `differed` or `unverified`. Below it, the "check before use" list when any step is unverified.
- **Voice notes:** for a difference, state both the docs text and what the product showed.

## Skipped options

- **Purpose:** shows scenarios and steps left out, so the same ones are not proposed again.
- **Length:** 30 to 120 words.
- **Structure:** a table:

  | Option | Reason skipped |
  |---|---|

- **Voice notes:** reasons are specific.

## Open decisions

- **Purpose:** what a person has to choose before the script is final.
- **Length:** 0 to 120 words.
- **Structure:** a numbered list, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
