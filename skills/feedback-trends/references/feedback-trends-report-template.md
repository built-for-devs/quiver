# Feedback trends report template

The skeleton every run of `feedback-trends` fills. Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do).

## Title block

- **Purpose:** tells a reader the period, the base and the comparison.
- **Length:** 20 to 50 words.
- **Structure:** `# Feedback trends: <audience or "all audiences">`, then one line: period, previous period, records read, distinct voices, themes, date written, Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. Themes at a glance

- **Purpose:** product owners read this to see what developers raise most and what moved.
- **Length:** 80 to 350 words across the table.
- **Structure:** one paragraph (two sentences: the top theme by weight and the largest mover), then a table, ordered by weight:

  | Rank | Theme | Owner | Stage | Records | Voices | Previous voices | Movement | Blocks | Weight |
  |---|---|---|---|---|---|---|---|---|---|

  Then the weight formula in one line.
- **Voice notes:** counts with the previous period beside them; movement is a label and the numbers; no verbs like "exploding".

## 2. Top themes in detail

- **Purpose:** the owner of each theme reads the evidence behind it.
- **Length:** 80 to 160 words per theme, five themes at most.
- **Structure:** one block per theme:
  - **Problem** (one or two sentences in the audience's words)
  - **Voices** (count, severity mix, company-band spread, new voices)
  - **Status** (status mix and ticket links)
  - **Quote** (one, at most 40 words, only where credit allows)
  - **Question for the owner** (one)
- **Voice notes:** the Problem is a problem, not a solution; quotes are linked to the record; the question can be answered by reading the evidence.

## 3. By audience

- **Purpose:** shows whether audiences raise different things.
- **Length:** 60 to 250 words across the table.
- **Structure:** a table, one row per audience entry:

  | Audience | Voices | Top theme 1 | Top theme 2 | Top theme 3 | Differs from all-audience ranking |
  |---|---|---|---|---|---|

- **Voice notes:** the last column states a fact ("theme 2 is rank 6 overall"), not an interpretation.

## 4. Movement

- **Purpose:** shows what changed since the previous report.
- **Length:** 50 to 200 words.
- **Structure:** a table:

  | Theme | Label | Voices (previous to this period) | Why it moved (from records) |
  |---|---|---|---|

  Rows for each new, rising, falling, quiet and resolved theme.
- **Voice notes:** "why it moved" cites record ids, not speculation; "steady" themes are omitted.

## 5. Loop health

- **Purpose:** the head of product sees whether feedback reaches tickets and replies.
- **Length:** 50 to 150 words.
- **Structure:** a table:

  | Measure | Count | Base | Note |
  |---|---|---|---|
  | Qualifying records | | | |
  | Routed | | | |
  | Shipped | | | |
  | Replied | | | |

  Then one line naming the oldest unrouted record that meets the test, with its first seen date and link.
- **Voice notes:** counts out of a base; no grading words.

## 6. Hypotheses

- **Purpose:** shows which active hypotheses the feedback bears on.
- **Length:** 0 to 150 words.
- **Structure:** a table:

  | Hypothesis (quoted) | Supporting themes | Contradicting themes | Voices |
  |---|---|---|---|

- **Voice notes:** omit when `activeHypotheses` is absent and say so in coverage; no proposed changes to context.

## 7. Coverage

- **Purpose:** states what the report did not read or could not theme.
- **Length:** 30 to 100 words.
- **Structure:** a table:

  | Item | Count | Note |
  |---|---|---|
  | Records read | | |
  | Unthemed records | | |
  | Records with no severity | | |
  | Sources with no records | | |

- **Voice notes:** names any source the workspace has that produced none, such as support tickets.

## Open decisions

- **Purpose:** what a person has to choose before this report is final.
- **Length:** 0 to 100 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
