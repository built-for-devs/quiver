# Roadmap update evidence template

The internal skeleton every run of `roadmap-comms` fills, output type `roadmap-comms-internal`. It is saved as one artifact beside the two public content records, which follow `roadmap-update-template.md`. It is never published. Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do).

## Title block

- **Purpose:** tells the approver which update this evidence backs.
- **Length:** 20 to 50 words.
- **Structure:** `# Roadmap update evidence: <period>`, then one line: audience slug, items in the public pieces, items held back, owner, and the Quiver links of the post and the page it backs.
- **Voice notes:** no tagline, no adjectives.

## 1. Held back

- **Purpose:** shows the approver what was left out of the public pieces and why.
- **Length:** 5 to 200 words.
- **Structure:** a table:

  | Item | Record | Reason held | What would release it |
  |---|---|---|---|

  Reasons are one of: no verified release, developers not told, security wording missing, credit missing, no public mark, no reason for Not planned.
- **Voice notes:** one row per item. When nothing was held back, the section is the single line "Nothing held back.", so the approver sees the check was made.

## 2. Evidence

- **Purpose:** lets the approver check every claim in the post and the page.
- **Length:** 60 to 300 words across the table.
- **Structure:** a table, one row per item in the public pieces:

  | Item | Status | Record ids | Release tag and link | Voices | Public mark (who, date) | Reply posted |
  |---|---|---|---|---|---|---|

  Then one line per count in the post, showing the sum of distinct voices behind it and that duplicates across records were removed.
- **Voice notes:** every cell filled or "not applicable"; a stale status (unchanged through two updates) is marked for the owner.
