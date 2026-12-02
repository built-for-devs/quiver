# Docs review template

The skeleton every run of this skill fills. Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do).

## Title block

- **Purpose:** tells a reader in one glance which doc was reviewed, for whom and when.
- **Length:** 20 to 40 words.
- **Structure:** `# Docs review: <doc title>`, then one line: audience, date, path, Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. Verdict

- **Purpose:** the doc's owner decides whether to publish or revise.
- **Length:** 50 to 120 words.
- **Structure:** one sentence with the verdict (Not ready, Ready with fixes, Ready) and the rule that produced it, then a table.

  | Category | Must fix | Should fix | Nit |
  |---|---|---|---|

  Rows: Structure, Style, Consistency, Code, Total.
- **Voice notes:** counts and the single most expensive finding by its location. No praise paragraph.

## 2. Doc profile

- **Purpose:** a reader sees what was judged and against which rules.
- **Length:** 40 to 100 words.
- **Structure:** a table.

  | Item | Value |
  |---|---|

  Rows: path, doc type, the reader's task, repo style guide found (path or none), words, code blocks, source repo and version checked against.
- **Voice notes:** state the doc type as judged, in one noun.

## 3. Findings

- **Purpose:** the author fixes each item without asking a question.
- **Length:** one row per finding, at most 40; each cell under 50 words.
- **Structure:** one H3 per category (Structure, Style, Consistency, Code), each a table.

  | Location | Severity | Found | Replace with | Why |
  |---|---|---|---|---|

  Repeats are one row with a count in Found.
- **Voice notes:** Replace with is paste-ready text. Why cites the source line, the repo rule or the wordsToAvoid entry. Leave a category out when it has no findings, and say so in the verdict.

## 4. Term table

- **Purpose:** the author picks one name for each thing.
- **Length:** 0 to 150 words.
- **Structure:** a table.

  | Term variants | Where | Source of truth | Recommended |
  |---|---|---|---|

- **Voice notes:** leave the section out when no term has variants.

## 5. Code blocks checked

- **Purpose:** a reader knows which blocks were confirmed against the source and which were not.
- **Length:** one row per block; 40 to 200 words in all.
- **Structure:** a table.

  | Block | Lines | Language tag | Confirmed against | Result | Not run |
  |---|---|---|---|---|---|

  Result is confirmed, wrong or unconfirmed. Not run says why when the block was not executed.
- **Voice notes:** name the source file and line for every confirmed block.

## Open decisions

- **Purpose:** what a person has to choose before this deliverable is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
