# Code examples template

The skeleton every run of this skill fills. Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do).

## Title block

- **Purpose:** tells a reader which examples were checked, against which version and when.
- **Length:** 20 to 40 words.
- **Structure:** `# Code examples: <product> <version>`, then one line: audience, date, owner, repo and examples path, Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. Summary

- **Purpose:** the maintainer sees the state of the examples and the size of the change.
- **Length:** 60 to 140 words.
- **Structure:** one sentence naming the target version and the version the examples pinned, then a table.

  | Status | Examples |
  |---|---|

  Rows: Current, Stale, Broken, Unverified, New proposed.
- **Voice notes:** counts. Unverified is its own row and is never folded into Current.

## 2. Inventory

- **Purpose:** every example has a status and the evidence behind it.
- **Length:** one row per example.
- **Structure:** a table.

  | Example | Language | Pinned | Concept | Status | Evidence | Not run because |
  |---|---|---|---|---|---|---|

- **Voice notes:** Evidence is the error text, the source line or the output seen.

## 3. Fixes

- **Purpose:** the change to each broken or stale example, ready to apply.
- **Length:** one block per example; each block under 40 lines.
- **Structure:** a heading with the path and status, one line on the cause, then a fenced unified diff.
- **Voice notes:** the smallest change that restores the example. State the changelog entry or source line that explains the cause.

## 4. New examples

- **Purpose:** features with no example get one.
- **Length:** 100 to 400 words per example, at most five.
- **Structure:** for each: the feature and journey stage, the file path, the code in a fenced block, the run command, the expected output.
- **Voice notes:** one concept per file. Credentials from an environment variable.

## 5. Not verified

- **Purpose:** a reader knows what the run could not cover and what would unlock it.
- **Length:** 0 to 150 words.
- **Structure:** a table.

  | Item | Reason | What would unlock it |
  |---|---|---|

  Rows include rendered pages not checked when no `browser` adapter is connected, and docs blocks duplicated from example files.
- **Voice notes:** leave the section out when every check ran.

## Open decisions

- **Purpose:** what a person has to choose before this deliverable is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
