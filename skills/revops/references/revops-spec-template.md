# RevOps spec template

The skeleton every run of `revops` fills. Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do). Sections 2 to 6 are the five standalone documents of the upstream output format; each can be implemented on its own. A request for one document fills that section and writes "not in scope" in the others. Detail comes from `lifecycle-definitions.md`, `scoring-models.md`, `routing-rules.md`, `inbound-routing.md` and `automation-playbooks.md`.

## Title block

- **Purpose:** tells a reader in one glance which documents this spec contains, for which motion and CRM.
- **Length:** 20 to 50 words.
- **Structure:** `# RevOps spec: <scope>`, then one line: motion (product-led, sales-led, hybrid), CRM, audience slug, date, owner, Quiver artifact link, rubric score, documents included.
- **Voice notes:** no tagline, no adjectives.

## 1. Current state and goals

- **Purpose:** the approver checks the spec fits the problem.
- **Length:** 100 to 220 words.
- **Structure:** a paragraph on how leads are handled now and what is working, then:

  | Fact | Value | Source |
  |---|---|---|

  Rows: ACV range, sales cycle in days, leads per month, current MQL definition, current stage conversion, speed-to-lead, SLAs in place, stack. Then one line naming the goal.
- **Voice notes:** a fact the workspace stated and the crm did not confirm reads "stated, not read".

## 2. Lifecycle stage document

- **Purpose:** marketing, sales and customer success agree on what each stage means.
- **Length:** 200 to 450 words.
- **Structure:**

  | Stage | Entry criteria | Exit criteria | Owner | SLA |
  |---|---|---|---|---|

  Then the MQL definition (fit and engagement thresholds), the MQL-to-SQL handoff SLA (alert, first contact, qualify or reject, recycle reason codes) and the outbound stages when the motion has them.
- **Voice notes:** every stage has an owner and an SLA; must not define a stage by a job title.

## 3. Scoring specification

- **Purpose:** the person building the scoring rule configures it from this table.
- **Length:** 200 to 450 words.
- **Structure:**

  | Type (fit, engagement, negative) | Attribute or behavior | Points | Evidence it predicts outcome |
  |---|---|---|---|

  Then the MQL threshold and its basis, the holdout test (cohort, features available at decision time, precision, recall, missed wins, false positives, workload) and decay rules.
- **Voice notes:** state the basis for the threshold; must not use features only known after the decision.

## 4. Routing rules document

- **Purpose:** the person configuring assignment follows the tree without a question.
- **Length:** 200 to 400 words.
- **Structure:** a numbered decision tree, then:

  | Condition | Assign to | Fallback | Max wait | Existing-owner rule |
  |---|---|---|---|---|

  Followed by the speed-to-lead target and how late enrichment results are handled.
- **Voice notes:** an existing account owner is kept unless an explicit reassignment rule applies; must not leave a lead with no fallback.

## 5. Pipeline configuration

- **Purpose:** sales operations configures stages, fields and automation.
- **Length:** 200 to 450 words.
- **Structure:**

  | Pipeline stage | Entry criteria | Required fields | Exit criteria | Max days in stage | Automation trigger |
  |---|---|---|---|---|---|

  Then stage hygiene rules, the automations (marketing to sales, scheduling) and deal desk tiers when ACV warrants them.
- **Voice notes:** each required field names where it comes from (rep, enrichment, form).

## 6. Metrics dashboard spec

- **Purpose:** the person building the dashboard knows what to chart and for whom.
- **Length:** 150 to 350 words.
- **Structure:**

  | Metric | Definition | Data source | Target and basis | Audience (operational, management, executive) |
  |---|---|---|---|---|

  Rows: stage-to-stage conversion, speed-to-lead, MQL to SQL rate, pipeline coverage, win rate, sales cycle, CAC, LTV to CAC.
- **Voice notes:** a target has a stated basis; must not list a metric with no data source.

## Open decisions

- **Purpose:** what a person has to choose before this spec is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
