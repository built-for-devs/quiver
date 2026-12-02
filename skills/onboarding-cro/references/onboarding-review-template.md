# Onboarding review template

The skeleton every run of `onboarding-cro` fills. Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do). The principles, toolkit and flow patterns are in `../SKILL.md`; activation models are in `activation-models.md`, the inventory, remove and reconstruct process in `minimum-path-to-value.md`, and experiment ideas in `experiments.md`.

## Title block

- **Purpose:** tells a reader in one glance which flow was reviewed, for whom and who owns it.
- **Length:** 20 to 40 words.
- **Structure:** `# Onboarding review: <product or flow>`, then one line: audience, date, owner, activation model, Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. Activation definition

- **Purpose:** the owner agrees what "activated" means before anything is redesigned.
- **Length:** 100 to 220 words.
- **Structure:** a table, then a status line:

  | Item | Value | Source |
  |---|---|---|
  | Activation model (freemium, free trial, paid trial, money-back, consultation) | | |
  | Aha moment | | |
  | Early activation window (signup is time zero) | | |
  | Retention outcome and its window | | |
  | Cohort used (size, dates, fully observed) | | |
  | Activation rate now and target | | |

  Status line: confirmed on a mature cohort, candidate hypothesis, or assumed.
- **Voice notes:** the early window and the retention window do not overlap. Recent cohorts are shown separately and never counted as churned. A correlation is a candidate, not a proven cause.

## 2. Current state

- **Purpose:** the owner sees where users go after signup and where they leave.
- **Length:** 100 to 250 words.
- **Structure:** a funnel table, then the first-30-seconds description:

  | Step | Screen or event | Users reaching it (%) | Drop from previous step (points) | Source |
  |---|---|---|---|---|

  The first-30-seconds line names the approach (product-first, guided setup or value-first) and its risk.
- **Voice notes:** every figure names its source or says "supplied by the person". No figure from a benchmark in place of the product's own.

## 3. Findings

- **Purpose:** the owner sees every issue, what it costs and what to do, in priority order.
- **Length:** 150 to 450 words.
- **Structure:** a table:

  | # | Finding | Impact | Recommendation | Priority | Evidence |
  |---|---|---|---|---|---|

- **Voice notes:** each row is Finding, then Impact, then Recommendation, then Priority. Impact is the step and the share of users affected. The minimum path to value is part of the findings: steps now, steps after removing the unneeded ones.

## 4. Flow design

- **Purpose:** product, design and lifecycle owners build from it.
- **Length:** 250 to 600 words.
- **Structure:** the activation goal in one sentence, then:

  | Step | What the user does | Component (from the toolkit) | Single next action | Skippable |
  |---|---|---|---|---|

  followed by a checklist table (three to seven items, ordered by value), empty state copy as quoted text per screen, and a table of email triggers:

  | Trigger | Timing | Purpose | Handed to |
  |---|---|---|---|

- **Voice notes:** one goal per session. Do, do not show. Every screen has one clear next action and no dead end. Checklist items start with the quickest win. Empty-state and email copy follow `brandVoice` and avoid `wordsToAvoid`.

## 5. Metrics and experiments

- **Purpose:** the owner knows how the redesign will be judged and what to test.
- **Length:** 100 to 250 words.
- **Structure:** two tables:

  | Metric | Definition | Baseline | Target | Source |
  |---|---|---|---|---|

  | Experiment | Hypothesis | Primary metric | Owner |
  |---|---|---|---|

- **Voice notes:** metrics include activation rate, time to activation, onboarding completion and day 1, 7 and 30 retention. Each hypothesis states one change and the expected direction. Test design belongs to `ab-testing`.

## Open decisions

- **Purpose:** what a person has to choose before the review is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer. The first is the `yes_no` approval of the flow design.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
