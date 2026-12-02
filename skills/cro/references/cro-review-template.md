# CRO review template

The skeleton every run of `cro` fills. Each section has four parts: **Purpose**, **Length**, **Structure** and **Voice notes**. The analysis follows the seven dimensions in `SKILL.md`, in order of impact. Detailed form findings use `form.md`; experiment ideas by page type come from `experiments.md`.

## Title block

- **Purpose:** tells a reader in one glance which page was reviewed, for which goal and by whom.
- **Length:** 20 to 40 words.
- **Structure:** `# CRO review: <page>`, then one line: audience slug, date, owner, page URL, Quiver artifact link.
- **Voice notes:** no verdict, no adjectives.

## 1. Page and goal

- **Purpose:** the owner confirms the review is aimed at the right page, goal and traffic.
- **Length:** 60 to 140 words.
- **Structure:** a table:

  | Field | Value | Source |
  |---|---|---|
  | Page type (homepage, landing, pricing, feature, blog, about) | | the person or the page |
  | Primary conversion goal | | the person |
  | Traffic context (organic, paid, email, social) | | the person or `analytics` |
  | Current conversion rate | | `analytics` or the person |
  | What has been tried | | the person |
  | Page seen how (live page, screenshot, pasted copy) | | `browser` or the person |

- **Voice notes:** a missing row says "not provided" and what it would change in the review.

## 2. Analysis

- **Purpose:** the owner sees what was found on each dimension, with evidence, ranked by impact.
- **Length:** 200 to 450 words.
- **Structure:** a table with seven rows in this order: value proposition clarity, headline effectiveness, CTA placement, copy and hierarchy, visual hierarchy and scannability, trust signals and social proof, objection handling, friction points.

  | Dimension | Finding | Evidence | Basis (observed or inferred) | Impact (high, medium, low) |
  |---|---|---|---|---|

- **Voice notes:** evidence quotes the page or cites a metric. "Observed" means seen on the page or in data; "inferred" means reasoned. Objection rows use `objections` and research, not guesses.

## 3. Quick wins

- **Purpose:** the owner ships easy changes with likely immediate impact.
- **Length:** 80 to 200 words.
- **Structure:** a table:

  | # | Change | Where on the page | Why it should help | Effort |
  |---|---|---|---|---|

- **Voice notes:** each change is one a person can make without a redesign. No claim of a conversion lift unless a cited source states one.

## 4. High-impact changes

- **Purpose:** the owner prioritizes bigger changes that take more effort.
- **Length:** 100 to 250 words.
- **Structure:** a table:

  | # | Change | Expected effect | Effort | Depends on |
  |---|---|---|---|---|

- **Voice notes:** rank by expected effect on the primary goal. Page-type framework points (message match for landing pages, plan comparison for pricing) appear here by name.

## 5. Test ideas

- **Purpose:** the owner sees which changes should be tested rather than assumed.
- **Length:** 100 to 250 words.
- **Structure:** a table:

  | # | Hypothesis | Variant | Primary metric | Source |
  |---|---|---|---|---|

- **Voice notes:** each hypothesis is written "If we change X, Y will change because Z". The source column cites a row of `experiments.md` or `activeHypotheses`. Test design and sample size belong to `artemis:ab-testing`.

## 6. Copy alternatives

- **Purpose:** the owner picks wording for headlines and calls to action.
- **Length:** 80 to 250 words.
- **Structure:** a table:

  | Element | Current | Alternatives (two or three) | Rationale |
  |---|---|---|---|

- **Voice notes:** alternatives use `brandVoice` and `customerLanguage`; claims come from `proofPoints`. No words from `wordsToAvoid`. Button copy states the value, not only the action.

## Open decisions

- **Purpose:** what a person has to choose before the review is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
