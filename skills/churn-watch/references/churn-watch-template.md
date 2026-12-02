# Churn watch template

The skeleton every run of this skill fills. Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do).

## Title block

- **Purpose:** tells the account owners which period, threshold and how many accounts are flagged.
- **Length:** 20 to 40 words.
- **Structure:** `# Churn watch: <YYYY-MM-DD>`, then one line: audience slug, lookback, threshold, accounts flagged, annual value flagged, run id, Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. Run summary

- **Purpose:** the reader sees what was read and what it produced before reading accounts.
- **Length:** 60 to 120 words.
- **Structure:** a table:

  | Accounts read | Skipped (under 8 weeks of data) | Excluded | Flagged | Annual value flagged | Threshold |
  |---|---|---|---|---|---|

  then one sentence naming the defaults used.
- **Voice notes:** counts and settings only.

## 2. Flagged accounts

- **Purpose:** the account owners choose whom to contact first.
- **Length:** 80 to 300 words.
- **Structure:** a table in priority order:

  | Rank | Account | Owner | Annual value | Renewal | Signals met | Strongest evidence | Reason on record |
  |---|---|---|---|---|---|---|---|

- **Voice notes:** evidence carries its number, the account's usual range and the period. Reason is sourced or `reason unknown`.

## 3. Check-ins

- **Purpose:** the owner reads what changed and sends or edits the note.
- **Length:** 150 to 250 words per account.
- **Structure:** one block per account:

  | Field | Content |
  |---|---|
  | Evidence | each signal with value, usual range, period and source |
  | Reason | sourced, or `reason unknown` |
  | The help offered | one specific offer |
  | The question | the single question in the note |
  | Draft | the note, under 110 words |
  | Owner task | the task created, with its date |

- **Voice notes:** the draft leads with the change in their terms, not the renewal. No discount, no pressure, no outcome claims.

## 4. Excluded accounts

- **Purpose:** an owner overrules an exclusion that is wrong.
- **Length:** 40 to 200 words.
- **Structure:** a table:

  | Account | Signals met | Reason excluded |
  |---|---|---|

- **Voice notes:** leave the section out when none were excluded.

## 5. Data coverage

- **Purpose:** the reader knows what the numbers rest on.
- **Length:** 40 to 100 words.
- **Structure:** adapters used, the eight points used for each usual range, accounts without enough data, signals that could not be computed and why.
- **Voice notes:** state gaps plainly.

## Open decisions

- **Purpose:** what a person has to choose before the notes go out.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
