# Attribution readout template

The skeleton every run of `attribution` fills. Sections 1 to 7 keep the upstream readout headings (kept in `upstream-output-format.md`); the model detail is in `attribution-models.md`, the paradigm choice in `measurement-paradigms.md`, the business-type defaults in `by-business-type.md` and the first-party build in `first-party-tracking.md`. Each section has four parts: **Purpose**, **Length**, **Structure** and **Voice notes**.

## Title block

- **Purpose:** tells a reader which question and period this readout answers.
- **Length:** 20 to 40 words.
- **Structure:** `# Attribution readout: <question>`, then one line: audience, date range, owner, business type, Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. The question

- **Purpose:** ties the numbers to a decision.
- **Length:** 40 to 100 words.
- **Structure:** one paragraph naming the decision, the budget or setting at stake and who decides.
- **Voice notes:** one decision, stated as a choice between options.

## 2. Source of truth

- **Purpose:** fixes which system counts conversions, so every other number explains origin and never count.
- **Length:** 50 to 120 words.
- **Structure:** one paragraph, then a one-row table:

  | Conversion | System | Definition | Count for the period |
  |---|---|---|---|

- **Voice notes:** the system is the one where money is real (CRM or backend). Conversions are counted once.

## 3. What each source says

- **Purpose:** shows where sources disagree and what the team believes anyway.
- **Length:** 150 to 350 words.
- **Structure:** a table, then a total row and two sentences on directional agreement:

  | Channel | Platform-reported | Web analytics | CRM | Self-reported | Our read |
  |---|---|---|---|---|---|

- **Voice notes:** de-duplicated against the source of truth and never summed across platforms. Self-reported shares are discounted before they become credit. No multiplier rules built from a gap between sources. Windows and view-through settings are named for each platform number.

## 4. Model comparison

- **Purpose:** shows the gap between first-touch and last-touch, which is the insight.
- **Length:** 80 to 200 words.
- **Structure:** a table:

  | Channel | First-touch | Last non-direct | Position-based | Gap and reading |
  |---|---|---|---|---|

- **Voice notes:** at least first-touch and last-touch side by side for long cycles. Names whose story each model tells. Data-driven models are used only above the volume the platform recommends.

## 5. Blind spots

- **Purpose:** names where conversions hide.
- **Length:** 80 to 200 words.
- **Structure:** a table:

  | Blind spot | Share of conversions | What was checked | Reading |
  |---|---|---|---|

  Rows: direct, branded search, dark social, AI assistant traffic.

- **Voice notes:** direct is investigated before it is called a tracking defect. Says which misread the evidence supports.

## 6. Confidence and gaps

- **Purpose:** states how far the readout can be trusted.
- **Length:** 80 to 200 words.
- **Structure:** a table:

  | Claim | Confidence (high, medium, low) | Basis | What would raise it |
  |---|---|---|---|

- **Voice notes:** the attribution gap is reported as "platforms claim N, verified M". No false reconciliation to the decimal.

## 7. Recommendation

- **Purpose:** gives the allocation call and the test that settles the main disagreement.
- **Length:** 100 to 250 words.
- **Structure:** the call in one paragraph, then a table for the test:

  | Test | Channel | Design | Metric | Owner | What each result would mean |
  |---|---|---|---|---|---|

- **Voice notes:** the call carries a confidence level. The test is an incrementality test or survey change chosen with `measurement-paradigms.md`. Skipped tests carry reasons.

## 8. Build track

- **Purpose:** for a first-party build request, lists the instrumentation to add. Otherwise one line: "Interpretation only."
- **Length:** 0 to 250 words.
- **Structure:** a table:

  | Gap | Where | Fix | Guardrail | Owner |
  |---|---|---|---|---|

- **Voice notes:** audit before building; close only the conversions that do not call identify. Only anonymous ids go into third-party URLs.

## Open decisions

- **Purpose:** what a person has to choose before this readout is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
