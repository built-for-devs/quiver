# Roadmap update template

The skeleton every run of `roadmap-comms` fills. Sections 1 and 2 are public and are saved as two content records. Sections 3 and 4 are internal and are saved as an artifact. Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do).

## Title block

- **Purpose:** tells the approver the period, the audience and what is in the update.
- **Length:** 20 to 50 words.
- **Structure:** `# Roadmap update: <period>`, then one line: audience slug, items shipped, items featured, items on the roadmap page, owner, Quiver content and artifact links.
- **Voice notes:** no tagline, no adjectives.

## 1. Post: you asked, we built

- **Purpose:** developers read this to see that their feedback led to a change, with a way to use it.
- **Length:** 250 to 650 words.
- **Structure:**
  - Headline (6 to 12 words).
  - Opening of two sentences.
  - One block per featured item (up to five), each with: **You asked**, **What shipped**, **Try it**, **Credit**.
  - A list of other shipped items, one line each with a link.
  - A closing line with where to tell the team what is missing.
- **Voice notes:** in `brandVoice`; none of `wordsToAvoid`; counts only from the records; commands run as written; no promise about what follows; no superlatives.

## 2. Page: roadmap

- **Purpose:** developers read this to see what the team is building and what it decided against.
- **Length:** 120 to 450 words across the tables.
- **Structure:** one line stating the date range and the date the owner confirmed it, then one table per status in this order: Shipped, In progress, Planned, Exploring, Not planned:

  | Item | What it is | Asked by | Link |
  |---|---|---|---|

  Then a table of status changes since the previous update:

  | Item | Previous status | New status | Date |
  |---|---|---|---|
- **Voice notes:** present tense, no "will", no dates unless the owner supplied them, a reason on every Not planned item.

## 3. Held back (internal)

- **Purpose:** shows the approver what was left out and why.
- **Length:** 0 to 200 words.
- **Structure:** a table:

  | Item | Record | Reason held | What would release it |
  |---|---|---|---|

  Reasons are one of: no verified release, developers not told, security wording missing, credit missing, no public mark, no reason for Not planned.
- **Voice notes:** one line per item; omit the section when nothing was held back.

## 4. Evidence (internal)

- **Purpose:** lets the approver check every claim in sections 1 and 2.
- **Length:** 60 to 300 words across the table.
- **Structure:** a table, one row per item in the public pieces:

  | Item | Status | Record ids | Release tag and link | Voices | Public mark (who, date) | Reply posted |
  |---|---|---|---|---|---|---|

- **Voice notes:** every cell filled or "not applicable"; a stale status (unchanged through two updates) is marked for the owner.

## Open decisions

- **Purpose:** what a person has to choose before this update is published.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer. The two publish decisions come first.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
