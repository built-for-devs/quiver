# Paid ads plan template

The skeleton every run of `ads` fills, whether the work is a new plan, a weekly check or an account review. Playbooks to load by intent are listed in the Reference Routing table of `SKILL.md`; the check order and call labels are in `operating-check.md`, scoring discipline in `audit-guardrails.md`. Each section has four parts: **Purpose**, **Length**, **Structure** and **Voice notes**.

## Title block

- **Purpose:** tells a reader which account, which period and which call.
- **Length:** 20 to 40 words.
- **Structure:** `# Paid ads plan: <platform or account>`, then one line: audience, date, owner, period read, the one call (HOLD, FIX, TEST or INVESTIGATE) or "new plan", Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. Targets and economics

- **Purpose:** the budget owner sees what the account must achieve and what a customer is worth.
- **Length:** 80 to 200 words.
- **Structure:** a table:

  | Item | Value | Source |
  |---|---|---|

  Rows: objective, conversion definition, target CPA or ROAS, break-even CPA, gross-margin payback in months, monthly budget, brand and non-brand split.

- **Voice notes:** payback is computed from gross margin, following `payback-period.md`, never from blended LTV:CAC. A value that was not supplied is MISSING, not estimated.

## 2. Facts

- **Purpose:** separates what was verified from what is inferred.
- **Length:** 120 to 300 words.
- **Structure:** a table, in the order spend, traffic, conversions, creative, landing page, tracking:

  | Layer | Metric | Previous period | This period | Source and date range |
  |---|---|---|---|---|

  followed by the change history for the period.

- **Voice notes:** brand and non-brand are separate rows. Attribution windows are shown side by side and never summed. Search terms state disclosed against total clicks.

## 3. The call

- **Purpose:** gives one decision for the week.
- **Length:** 60 to 160 words.
- **Structure:** the call label in bold, then three lines: **Why**, **What would change it**, **Stopping rule** (for TEST).
- **Voice notes:** exactly one call. INVESTIGATE overrides the others when data cannot be trusted. No fixed kill rules: a CPA spike is a question, so name sample size, conversion lag and learning state.

## 4. Proposed changes

- **Purpose:** each change can be approved or declined alone.
- **Length:** 0 to 250 words.
- **Structure:** a table:

  | # | Current state | Change | Expected effect | Rollback | Evidence |
  |---|---|---|---|---|---|

- **Voice notes:** a change appears only when the facts support it. An empty table says "No changes proposed" and why. Nothing is applied without approval.

## 5. Hypotheses

- **Purpose:** the media owner sees what is guessed and how it would be tested.
- **Length:** 60 to 200 words.
- **Structure:** a table:

  | Hypothesis | Metric | Comparison | Expected direction | Test or data needed |
  |---|---|---|---|---|

- **Voice notes:** each can lose. Label each as hypothesis, never as fact.

## 6. Missing data

- **Purpose:** lists what could not be checked, so unknown is not read as failing.
- **Length:** 40 to 150 words.
- **Structure:** a table:

  | Input | Why it matters | How to get it | Owner |
  |---|---|---|---|

- **Voice notes:** label unavailable inputs MISSING. Never estimate them. No invented negative keywords: with no search-terms report, request it.

## Open decisions

- **Purpose:** what a person has to choose before this plan is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
