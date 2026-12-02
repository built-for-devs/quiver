# Test plan template

The skeleton every run of `ab-testing` fills. It follows the plan structure in `test-templates.md` and adds the readout rule and the backlog. Each section has four parts: **Purpose**, **Length**, **Structure** and **Voice notes**.

## Title block

- **Purpose:** tells a reader in one glance what is being tested, on which page, for whom.
- **Length:** 20 to 40 words.
- **Structure:** `# Test plan: <page or flow>`, then one line: audience, date, owner, test type (A/B, A/B/n, MVT or split URL), Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. Hypothesis

- **Purpose:** the owner and the reviewer agree on what is believed and how it will be judged.
- **Length:** 60 to 140 words.
- **Structure:** the sentence form `Because <observation>, we believe <change> will cause <expected outcome> for <audience>. We'll know this is true when <metrics>.`, then a table:

  | Evidence | Source | Link |
  |---|---|---|

- **Voice notes:** one observation per row, each with a source from Quiver research or analytics. No "might" or "let's see what happens". Predict a direction and a size.

## 2. Design

- **Purpose:** the engineer building the test and the analyst reading it use the same setup.
- **Length:** 100 to 220 words.
- **Structure:** a table:

  | Item | Value | Why |
  |---|---|---|

  Rows in order: test type, single variable changed, traffic allocation, implementation (client-side or server-side), baseline rate, smallest effect worth detecting, sample size per variant, weekly traffic, duration in whole weeks.

- **Voice notes:** state the sample size source (`sample-size-guide.md` row or a named calculator). Duration is rounded up to whole weeks. When traffic cannot support the test, say so and name the cheaper alternative.

## 3. Metrics

- **Purpose:** fixes the metric that calls the test before any data arrives.
- **Length:** 80 to 180 words.
- **Structure:** a table:

  | Tier | Metric | Definition | Source | Stop rule |
  |---|---|---|---|---|

  One primary row, one to three secondary rows, one to three guardrail rows.

- **Voice notes:** exactly one primary metric. Each guardrail names the level at which the test stops. Downstream metrics name their longer observation window.

## 4. Variants

- **Purpose:** the reviewer sees what each version is without opening the page.
- **Length:** 60 to 200 words.
- **Structure:** a table:

  | Variant | What the visitor sees | What changed | Screenshot link |
  |---|---|---|---|

- **Voice notes:** one change per variant. Copy follows `brandVoice` and avoids `wordsToAvoid`.

## 5. Readout rule

- **Purpose:** decides, before launch, how the result will be read, so nobody argues it afterward.
- **Length:** 80 to 180 words.
- **Structure:** short paragraphs with these labels: **Analysis**, **Stop**, **Segments**, **If no difference**.

- **Voice notes:** the analysis names the method (fixed-horizon or sequential) and the significance level. The stop line forbids peeking and names the guardrail exception. Unplanned segment findings are labeled exploratory. No extension of a finished fixed-horizon test.

## 6. Pre-launch checks

- **Purpose:** the owner confirms the test can start.
- **Length:** 40 to 100 words.
- **Structure:** a checklist with these items: hypothesis documented, primary metric defined, sample size calculated, variants implemented, tracking verified, QA on every variant.
- **Voice notes:** each item is checked or carries a named owner and a date.

## 7. Backlog

- **Purpose:** shows what is queued behind this test and why this one runs first.
- **Length:** 60 to 200 words.
- **Structure:** a table:

  | Hypothesis | Impact | Confidence | Ease | ICE | Source |
  |---|---|---|---|---|---|

  Ranked by ICE, highest first. Include skipped ideas with a one-line reason.

- **Voice notes:** confidence scores rest on data, not gut. Skipped options carry reasons.

## Open decisions

- **Purpose:** what a person has to choose before this plan is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
