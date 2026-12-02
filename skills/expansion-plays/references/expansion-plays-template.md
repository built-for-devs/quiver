# Expansion plays template

The skeleton every run of this skill fills. Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do).

## Title block

- **Purpose:** tells the account owners which period, threshold and how many accounts are ready.
- **Length:** 20 to 40 words.
- **Structure:** `# Expansion plays: <YYYY-MM-DD>`, then one line: audience slug, lookback, threshold, accounts ready, run id, Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. Run summary

- **Purpose:** the reader sees what was read and what it produced before reading accounts.
- **Length:** 60 to 120 words.
- **Structure:** a table:

  | Accounts read | Skipped (no usage data) | Excluded | Ready | Threshold | Lookback |
  |---|---|---|---|---|---|

  then one sentence naming the defaults used.
- **Voice notes:** counts and settings only.

## 2. Ready accounts

- **Purpose:** the account owners choose whom to contact first.
- **Length:** 80 to 300 words.
- **Structure:** a table in priority order:

  | Rank | Account | Owner | Plan | Signals met | Strongest evidence | Play | Champion | Renewal |
  |---|---|---|---|---|---|---|---|---|

- **Voice notes:** evidence carries its number and period.

## 3. Plays and drafts

- **Purpose:** the owner reads why the account is ready and sends or edits the note.
- **Length:** 150 to 250 words per account.
- **Structure:** one block per account:

  | Field | Content |
  |---|---|
  | Evidence | each signal with value, period and source |
  | Play | the play and why the nearest alternative was not chosen |
  | Ask | the single question in the note |
  | Draft | the note, under 120 words |
  | What would make this wrong | one line |

- **Voice notes:** the draft is in `brandVoice` and the owner's name. No urgency, no pressure, no discount unless given.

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
- **Structure:** adapters used, period, accounts without data, signals that could not be computed and why.
- **Voice notes:** state gaps plainly.

## Open decisions

- **Purpose:** what a person has to choose before the notes go out.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
