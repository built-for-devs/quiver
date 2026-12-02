# Analytics tracking plan template

The skeleton every run of `analytics` fills, for a new plan or an audit of existing tracking. Sections 2 to 4 follow the upstream tracking plan document kept in `upstream-output-format.md`; event naming and the standard event list come from `event-library.md`, the GA4 and GTM build detail from `ga4-implementation.md` and `gtm-implementation.md`. Each section has four parts: **Purpose**, **Length**, **Structure** and **Voice notes**.

## Title block

- **Purpose:** tells a reader which product, tools and mode this is.
- **Length:** 20 to 40 words.
- **Structure:** `# Tracking plan: <product or site>`, then one line: audience, date, owner, tools, mode (new plan or audit), Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. Decisions and questions

- **Purpose:** every event traces to a decision someone will make.
- **Length:** 80 to 200 words.
- **Structure:** a table:

  | Decision | Question the data answers | Metric | Owner |
  |---|---|---|---|

- **Voice notes:** work backwards from the question. No metric without a decision. Vanity metrics are listed as skipped, with a reason.

## 2. Events

- **Purpose:** the implementer builds from this table.
- **Length:** 150 to 500 words.
- **Structure:** a table:

  | Event name | Category | Description | Properties | Trigger | Notes |
  |---|---|---|---|---|---|

- **Voice notes:** object_action names in one case and one tense. Every event is tied to a row in section 1. Page-level and product events are separate groups.

## 3. Properties and dimensions

- **Purpose:** keeps property names and scopes consistent across events.
- **Length:** 60 to 200 words.
- **Structure:** a table:

  | Name | Scope | Parameter | Values | Used by |
  |---|---|---|---|---|

- **Voice notes:** no personal data in any property. Allowed values are listed, not described.

## 4. Conversions and UTMs

- **Purpose:** defines what counts as a conversion and how traffic is labeled.
- **Length:** 100 to 300 words.
- **Structure:** a conversions table, then a UTM table:

  | Conversion | Event | Counting |
  |---|---|---|

  | Partner or channel type | utm_source | utm_medium | utm_campaign | utm_content |
  |---|---|---|---|---|

- **Voice notes:** lowercase, hyphens, one spelling per source. Campaign names match `list_campaigns`. AI assistant traffic gets its own channel rule and is stated as a floor.

## 5. Metric definitions

- **Purpose:** each rate the team reads is computed the same way every time.
- **Length:** 80 to 250 words.
- **Structure:** a table:

  | Metric | Numerator | Denominator | Observation window | Pending cohorts | Cross-check |
  |---|---|---|---|---|---|

  followed by one worked recomputation from rows.

- **Voice notes:** numerator and denominator cover the same closed window. Cohorts still inside their window are pending and excluded. Every headline figure carries a second, independent check.

## 6. Validation

- **Purpose:** shows the implementation fires correctly.
- **Length:** 60 to 150 words.
- **Structure:** a table:

  | Check | Result | Evidence | Owner |
  |---|---|---|---|

  Rows: events fire on the right triggers, property values populate, no duplicate events, browsers and mobile, conversions recorded once, no personal data leaking.

- **Voice notes:** pass, fail or not checked; "not checked" is never reported as pass. Without the analytics adapter this section is marked not checked.

## 7. Audit findings

- **Purpose:** for an audit, lists what is wrong and what to do. For a new plan, one line: "New plan, no audit."
- **Length:** 0 to 300 words.
- **Structure:** a table:

  | # | Finding | Evidence | Severity | Fix | Owner |
  |---|---|---|---|---|---|

- **Voice notes:** each finding quotes the figure that exposes it and the second figure it disagrees with. Recommendations name the stated goal each option serves.

## 8. Privacy

- **Purpose:** records consent and data-handling choices.
- **Length:** 40 to 120 words.
- **Structure:** a short table:

  | Item | Choice |
  |---|---|

  Rows: consent mode, IP handling, retention, deletion path, what is not collected.

- **Voice notes:** collect only what the decisions in section 1 need.

## Open decisions

- **Purpose:** what a person has to choose before this plan is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
