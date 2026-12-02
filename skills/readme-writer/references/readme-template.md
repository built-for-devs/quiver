# README template

The skeleton every run of this skill fills. Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do).

## Title block

- **Purpose:** tells a reader in one glance which repo and kind of page this is.
- **Length:** 20 to 40 words.
- **Structure:** `# README: <repo>`, then one line: audience, date, kind (README or quickstart), owner, Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. First success

- **Purpose:** the reviewer sees which first result was chosen and why the others were skipped.
- **Length:** 80 to 180 words.
- **Structure:** a table, then one line on the test result.

  | Option | Commands | Needs | Result the reader sees | Chosen | Reason |
  |---|---|---|---|---|---|

  The line states pass or fail on each point of the first-success test.
- **Voice notes:** at least two options, one chosen.

## 2. Verified commands

- **Purpose:** the reviewer knows each command and prerequisite came from the repo.
- **Length:** one row per command and prerequisite.
- **Structure:** a table.

  | Command or prerequisite | Confirmed by | Source file and line | Result |
  |---|---|---|---|

  Result is confirmed or left out.
- **Voice notes:** name the file and the line. A command confirmed only by the old README is left out.

## 3. The file

- **Purpose:** the text that becomes the README, ready to commit.
- **Length:** README 300 to 900 words; quickstart page 400 to 1,200 words.
- **Structure:** the complete file in one fenced block, in the order of the section table in `method.md`.
- **Voice notes:** the opening is 50 words or fewer, in the audience's words. No claim without a source. No hype. No table of contents.

## 4. Changes from the existing README

- **Purpose:** the maintainer sees what was kept, changed, moved or removed.
- **Length:** 40 to 200 words.
- **Structure:** a table.

  | Section | Change | Reason |
  |---|---|---|

  Change is kept, changed, moved or removed.
- **Voice notes:** leave the section out when no README exists, and say so in one line.

## 5. Claims and sources

- **Purpose:** every factual statement in the file traces to a source.
- **Length:** 30 to 150 words.
- **Structure:** a table.

  | Claim in the file | Source |
  |---|---|

  Source is a proof point, a repo file or a research entry.
- **Voice notes:** a claim with no source is removed from the file, not listed here.

## Open decisions

- **Purpose:** what a person has to choose before this deliverable is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
