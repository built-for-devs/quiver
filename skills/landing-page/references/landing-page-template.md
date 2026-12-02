# Landing page template

The skeleton every run of `artemis:landing-page` fills. Each section has four parts: **Purpose**, **Length**, **Structure** and **Voice notes**.

## Title block

- **Purpose:** tells a reader which page, for whom, to do what.
- **Length:** 20 to 40 words.
- **Structure:** `# Landing page: <subject>`, then one line: audience, goal, date, owner, Quiver artifact link, rubric score.
- **Voice notes:** no tagline.

## 1. Brief

- **Purpose:** the approver and the builder agree on the page's single job before reading copy.
- **Length:** 80 to 200 words plus the table.
- **Structure:** a table:

  | Field | Value |
  |---|---|
  | Audience | |
  | Goal and primary action | |
  | Secondary action, if any | |
  | Traffic source and its promise | |
  | Length choice and reason | |
  | Baseline | |

- **Voice notes:** the traffic source's promise is quoted. The baseline is a number with its source, or "no baseline".

## 2. Visitor and objections

- **Purpose:** the approver sees what the visitor fears and which section answers it.
- **Length:** 100 to 250 words plus the table.
- **Structure:** one paragraph on what the visitor was doing when they clicked, then a table ranked by frequency:

  | Rank | Objection in their words | Evidence | Answer | Section |
  |---|---|---|---|---|

- **Voice notes:** words come from `customerLanguage`, research or quotes. An objection with no answer in context says "gap".

## 3. Page copy

- **Purpose:** the builder puts this on the page as written.
- **Length:** 250 to 500 words for a short page, 700 to 1,400 for a long page.
- **Structure:** in page order, each as a heading with the copy beneath: first screen (headline, subhead, primary CTA, proof line), problem, how it works, proof, objections, switching, FAQ, final CTA.
- **Voice notes:** `brandVoice`; no word from `wordsToAvoid`; no hype or aphorisms; no em dashes; one primary action repeated; every number appears in the proof inventory.

## 4. Proof inventory

- **Purpose:** the approver checks that every claim on the page has evidence and permission.
- **Length:** 60 to 250 words plus the table.
- **Structure:** a table:

  | Slot | Claim on the page | Source | Permitted use | Status |
  |---|---|---|---|---|

- **Voice notes:** Status is `filled` or `gap`. Each gap names what would fill it and links its task.

## 5. Find-ability and tracking

- **Purpose:** the builder sets the page's metadata and events.
- **Length:** 50 to 150 words plus the table.
- **Structure:** a table:

  | Item | Value |
  |---|---|
  | Title tag (60 characters or fewer) | |
  | Meta description (155 or fewer) | |
  | URL slug | |
  | One standalone sentence stating the offer and the audience | |
  | Events | `lp_view`, `lp_cta_click`, `lp_submit` |
  | UTM handling | |

- **Voice notes:** the standalone sentence stands without the rest of the page.

## 6. Skipped options

- **Purpose:** shows rejected headlines, sections and goals, so the same ones are not proposed again.
- **Length:** 40 to 150 words.
- **Structure:** a table:

  | Option | Reason skipped |
  |---|---|

- **Voice notes:** reasons are specific.

## Open decisions

- **Purpose:** what a person has to choose before the page is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
