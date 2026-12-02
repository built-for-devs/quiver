# Churn prevention plan template

The skeleton every run of `churn-prevention` fills. Section 2 and 3 draw on `cancel-flow-patterns.md`, section 5 on `dunning-playbook.md`. Each section has four parts: **Purpose**, **Length**, **Structure** and **Voice notes**.

## Title block

- **Purpose:** tells a reader which product, which modes and which baseline this plan covers.
- **Length:** 20 to 40 words.
- **Structure:** `# Churn prevention plan: <product>`, then one line: audience, date, owner, modes in scope (cancel flow, proactive retention, dunning), billing provider, Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. Churn situation

- **Purpose:** the owner sees how much churn there is, of which kind, and what it costs.
- **Length:** 100 to 250 words.
- **Structure:** a table, then two sentences on where to act first:

  | Measure | Value | Source | Date range |
  |---|---|---|---|

  Rows: active subscribers, average MRR, monthly churn rate, voluntary share, involuntary share, cancel reasons by count, current cancel flow, current dunning, activation metric.

- **Voice notes:** voluntary and involuntary are separate rows. A value not supplied reads MISSING. No benchmark is presented as this company's number.

## 2. Cancel flow

- **Purpose:** the designer builds the flow from this.
- **Length:** 150 to 350 words.
- **Structure:** a table of steps, then the survey list:

  | Step | Screen | Content | Branch |
  |---|---|---|---|

  Reasons listed with their share of cancellations.

- **Voice notes:** self-serve cancellation stays one clear path. No guilt-trip copy, no hidden cancel button. Copy follows `brandVoice` and avoids `wordsToAvoid`.

## 3. Save offers

- **Purpose:** each reason gets an offer that answers it.
- **Length:** 150 to 350 words.
- **Structure:** a table:

  | Reason | Share | Offer | Rule for showing it | Ceiling | Guardrail metric |
  |---|---|---|---|---|---|

- **Voice notes:** no blanket discount. Discounts stay below 50%. Pauses stay within three months. "Saved" is measured by retention after the offer ends, not at acceptance.

## 4. Proactive retention

- **Purpose:** names the signals that predict churn and what is done about them.
- **Length:** 100 to 300 words, or "Not in scope".
- **Structure:** a table:

  | Risk signal | Threshold | Source | Intervention | Owner |
  |---|---|---|---|---|

  Followed by the health score definition when one is proposed.

- **Voice notes:** signals tie to the activation metric. Thresholds come from the workspace's own data, labeled as proposed when untested.

## 5. Involuntary churn

- **Purpose:** the billing owner configures retries and the email owner writes the sequence.
- **Length:** 150 to 400 words, or "Not in scope".
- **Structure:** a retry table and an email table:

  | Decline type | Retry rule | Customer action |
  |---|---|---|

  | Email | Timing | Purpose | Subject line | Call to action |
  |---|---|---|---|---|

- **Voice notes:** hard declines are not retried. Pre-dunning (card expiry alerts, backup method) is listed. The grace period is stated.

## 6. Measurement and tests

- **Purpose:** defines how the next run will judge whether the plan worked.
- **Length:** 100 to 250 words.
- **Structure:** a metrics table and a tests table:

  | Metric | Formula | Baseline | Target | Basis for target |
  |---|---|---|---|---|

  | Test | Hypothesis | Metric | Sample needed | Owner |
  |---|---|---|---|---|

- **Voice notes:** targets cite the method's benchmark range and are not forecasts. One variable per test. Cohorts are cut by channel, plan, tenure and reason.

## Open decisions

- **Purpose:** what a person has to choose before this plan is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
