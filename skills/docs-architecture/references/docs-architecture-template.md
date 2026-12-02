# Docs architecture template

The skeleton every run of this skill fills. Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do).

## Title block

- **Purpose:** tells a reader in one glance which docs site this plan covers, for whom and when.
- **Length:** 20 to 40 words.
- **Structure:** `# Docs architecture: <product>`, then one line: audience, date, owner, repo and docs path, Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. Summary

- **Purpose:** the docs owner sees the size of the change and the first move.
- **Length:** 80 to 160 words.
- **Structure:** one paragraph with counts (pages found, jobs listed, jobs served, partly served, unserved) and a table.

  | Action | Pages |
  |---|---|

  Rows: Keep, Create, Rewrite, Move, Merge, Split, Delete.
- **Voice notes:** counts and the P1 list by page title. No "streamline" or "restructure for clarity".

## 2. Current state

- **Purpose:** a reader sees what the repo holds and what navigation reaches.
- **Length:** one row per page up to 40 rows; group the rest as "<n> reference pages under /api".
- **Structure:** a table.

  | Path | Title | Type | Words | Last changed | In navigation |
  |---|---|---|---|---|---|

- **Voice notes:** Type is judged from content. State the navigation config file read.

## 3. Jobs by stage

- **Purpose:** the plan is traceable to what the audience is trying to do.
- **Length:** 8 to 20 rows.
- **Structure:** a table, in journey order.

  | Stage | Job in the audience's words | Source | Served by | Status |
  |---|---|---|---|---|

  Status is served, partly or unserved. Source is a research entry, a quote or `assumed`.
- **Voice notes:** keep the audience's wording, including their errors in terminology.

## 4. Proposed structure

- **Purpose:** the docs team sees the target layout.
- **Length:** a tree of 15 to 60 lines and a table of up to seven rows.
- **Structure:** a code block tree of sections and pages, then a table.

  | Section | For whom and which jobs | Page types | Pages | Owner |
  |---|---|---|---|---|

- **Voice notes:** page titles in the audience's words. State any page type left out and why, in one line below the table.

## 5. Navigation and URLs

- **Purpose:** engineers implementing the nav have the rules.
- **Length:** 60 to 150 words.
- **Structure:** a bulleted list of rules (depth, sibling limit, ordering, canonical URL, versioned paths), then a table of three example URLs.

  | Page | URL | Reason |
  |---|---|---|

- **Voice notes:** rules, not rationale.

## 6. Gaps and changes

- **Purpose:** each row becomes a task.
- **Length:** one row per page with an action other than Keep; each cell under 30 words.
- **Structure:** a table, P1 first.

  | Priority | Action | Page | Job | Stage | Owner | Effort |
  |---|---|---|---|---|---|---|

- **Voice notes:** every Create names its job. Effort is S (under a day), M (under a week) or L.

## 7. Redirects

- **Purpose:** nothing that had inbound links disappears.
- **Length:** one row per Move, Merge and Delete.
- **Structure:** a table.

  | Old path | New path | Reason |
  |---|---|---|

- **Voice notes:** leave the section out when no page moves.

## 8. Page standards

- **Purpose:** authors and reviewers apply one shape per page type.
- **Length:** 60 to 180 words.
- **Structure:** a table.

  | Type | Title formula | Required parts | Checked by |
  |---|---|---|---|

- **Voice notes:** only the types the structure uses.

## Open decisions

- **Purpose:** what a person has to choose before this deliverable is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
