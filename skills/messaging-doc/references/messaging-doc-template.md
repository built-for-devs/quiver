# Messaging doc template

The skeleton every run of `messaging-doc` fills. Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do).

## Title block

- **Purpose:** tells a reader which audience this messaging is for, which positioning it rests on and its status.
- **Length:** 20 to 50 words.
- **Structure:** `# Messaging doc: <audience name>`, then one line: audience slug, date, owner, positioning decision or memo link, Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. Locked positioning

- **Purpose:** anyone using the doc sees the position it rests on.
- **Length:** 40 to 100 words.
- **Structure:** the `positioningStatement` in a quote block, then one line each for category, for whom and leading alternative.
- **Voice notes:** quote context exactly. Do not reword the statement.

## 2. Core message

- **Purpose:** the sentence the audience hears; every other section supports it.
- **Length:** 15 to 40 words.
- **Structure:** one sentence in a quote block, then one line stating the outcome it promises and the proof point behind it.
- **Voice notes:** audience terms, no category explanation needed to understand it, no word from `wordsToAvoid`.

## 3. Pillars

- **Purpose:** the writer picks which three or four things to say, and in what order.
- **Length:** 150 to 350 words plus the table.
- **Structure:**

  | Pillar | Claim | Why this audience cares, in their words | Proof | Competitors saying the same |
  |---|---|---|---|---|

  After the table, one line stating whether any pillar is shared and what was done about it.
- **Voice notes:** a pillar is an outcome. Each has proof. Where fewer than three pillars are provable, say so in one line; do not add a third.

## 4. Value ladders

- **Purpose:** the writer moves from a feature to the reason it matters, without skipping a rung.
- **Length:** 150 to 400 words.
- **Structure:** one table per pillar:

  | Feature | Benefit | Value |
  |---|---|---|

  Two to four rows each.
- **Voice notes:** each cell is one sentence. Features use real product names. Benefits do not restate the feature. Values name who sees the change.

## 5. Proof map

- **Purpose:** the writer sees which claim may be used where.
- **Length:** 100 to 300 words.
- **Structure:**

  | Claim | Proof point or research entry | Where it may be used | Status |
  |---|---|---|---|

  Status is `proven` or `needs proof`.
- **Voice notes:** where-used values come from the proof point's own allowed uses. No claim marked `proven` without a link.

## 6. Objection answers

- **Purpose:** sales, docs and copy writers answer the doubts the audience actually has.
- **Length:** 120 to 350 words.
- **Structure:**

  | Objection | Raised by | Answer | Proof |
  |---|---|---|---|

- **Voice notes:** answers are two sentences at most. "Raised by" names the anti-persona or role from `objections` or research. An answer with no proof says `needs proof`.

## 7. Vocabulary

- **Purpose:** every writer uses the same words, and the audience's words win.
- **Length:** 100 to 300 words.
- **Structure:** three tables.

  | Use | Why | Source |
  |---|---|---|

  | Avoid | Why | Use instead |
  |---|---|---|

  | Their words | Our words | Source |
  |---|---|---|

- **Voice notes:** every row has a source (quote, research entry, existing context field). List only additions to what context already holds, and mark each as new. No avoided word appears elsewhere in the doc.

## 8. The message at four lengths

- **Purpose:** a writer picks the length the surface allows.
- **Length:** 190 words in total, across four items of about 10, 25, 50 and 100 words.
- **Structure:** four labelled paragraphs: Ten words, Twenty-five words, Fifty words, One hundred words.
- **Voice notes:** each uses only `proven` claims and matches the core message. No new claim appears in a longer version.

## 9. What we do not say

- **Purpose:** keeps unproven or rejected claims out of copy.
- **Length:** 60 to 200 words.
- **Structure:**

  | We do not say | Why | What would change it |
  |---|---|---|

- **Voice notes:** reasons are facts (no proof, audience rejects it in R-14, claim about a competitor without a source). Competitor claims need a cited source or are listed here.

## 10. Context proposal

- **Purpose:** shows exactly what will be proposed to context after the decision is answered yes.
- **Length:** 80 to 250 words plus the table.
- **Structure:**

  | Context field | Current value | Proposed value | Evidence |
  |---|---|---|---|

  Fields: `messagingPillars`, `keyDifferentiators`, `wordsToUse`, `wordsToAvoid`, and `customerLanguage` when quotes add terms.
- **Voice notes:** proposed values are final text. List fields show additions only, never items already present.

## Open decisions

- **Purpose:** what a person has to choose before this doc is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer. The first line is the `yes_no` decision to propose the messaging to context.
- **Voice notes:** leave out any item that is not a real choice. Never pad it.
