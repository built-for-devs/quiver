# Prospect scan template

The skeleton every run of this skill fills. Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do).

## Title block

- **Purpose:** tells a reader in one glance which audience was scanned, when and how many prospects are proposed.
- **Length:** 20 to 40 words.
- **Structure:** `# Prospect scan: <audience>`, then one line: date, owner, score, Quiver artifact link.
- **Voice notes:** no adjectives.

## 1. Fit rules

- **Purpose:** the owner confirms what counts as a fit before reading the list.
- **Length:** 80 to 180 words.
- **Structure:** one table:

  | Rule type | Rule | Source field |
  |---|---|---|

- **Voice notes:** every rule cites a context field. Disqualifiers include the exclusion list's categories.

## 2. Scan coverage

- **Purpose:** the owner sees what was searched and what came back.
- **Length:** 60 to 160 words.
- **Structure:** one table, then the recency window in one line:

  | Source | Queried | Candidates | Removed (excluded or in CRM) | Rejected (evidence rule) | Kept |
  |---|---|---|---|---|---|

- **Voice notes:** counts from the run. Name Treg as connected or not.

## 3. Prospects

- **Purpose:** the person answering each decision reads the row and can answer without opening anything else.
- **Length:** 60 to 120 words per prospect.
- **Structure:** one table, ranked by score:

  | Rank | Company | Domain | Why it fits | Signal 1 (URL, date) | Signal 2 (URL, date) | Other signals | Public role to contact | Score | Decision |
  |---|---|---|---|---|---|---|---|---|---|

- **Voice notes:** "why it fits" is one sentence naming the problem signal. Roles only, no personal names. Score is out of 7.

## 4. Already in the CRM

- **Purpose:** the owner sees candidates that match but are not new.
- **Length:** 0 to 100 words.
- **Structure:** one table:

  | Domain | CRM stage | New signal | Suggested action |
  |---|---|---|---|

- **Voice notes:** leave the section out when empty. A new signal on an existing prospect is a task for the owner, not a decision.

## 5. Rejected

- **Purpose:** the owner sees why candidates fell out, so rules can be adjusted.
- **Length:** 40 to 120 words.
- **Structure:** one table:

  | Reason | Count | Example domain |
  |---|---|---|

- **Voice notes:** reasons are from the rules: one signal only, stack-only signals, stale, excluded, outside size range.

## 6. Handling and coverage

- **Purpose:** the owner and counsel see what was collected and what was missing.
- **Length:** 60 to 140 words.
- **Structure:** a short list: data kept (company, signals, public role), data never kept, regional flags, adapters used, what Treg would add.
- **Voice notes:** state each missing source and what would unlock it.

## Open decisions

- **Purpose:** what a person has to choose before the next scan.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer. The per-prospect decisions are listed in the Decisions block, not here.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
