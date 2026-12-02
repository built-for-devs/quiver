# Feedback close-out template

The skeleton every run of `feedback-close` fills. Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do).

## Title block

- **Purpose:** tells a reader the window, the releases checked and the counts.
- **Length:** 20 to 50 words.
- **Structure:** `# Feedback close-out: <date range>`, then one line: releases checked, records checked, verified shipped, replies drafted, owner, Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. What shipped

- **Purpose:** the product owner confirms each fix is in a release and matches the problem.
- **Length:** 60 to 300 words across the table.
- **Structure:** a table, one row per verified record:

  | Record | Title | Ticket | Change | Release | Release date | Matches problem | Outcome |
  |---|---|---|---|---|---|---|---|

  `Matches problem` is yes, partial (with the part), or no. `Outcome` is shipped, partial, declined or duplicate.
- **Voice notes:** every Change and Release cell is a link; "partial" names what is not covered.

## 2. Record updates

- **Purpose:** shows exactly what was written back, so a person can audit it.
- **Length:** 30 to 150 words across the table.
- **Structure:** a table:

  | Record | Status before | Status after | Outcome and release | Verified on |
  |---|---|---|---|---|

  The status columns are the `status` part of each record's `product_note` line.
- **Voice notes:** nothing in "Status after" reads `closed` unless a reply is already posted.

## 3. Replies

- **Purpose:** the person answering the decisions reads each reply and its thread.
- **Length:** 40 to 90 words per reply.
- **Structure:** one block per reply:
  - A heading: `D<n>: <channel>: <thread link>`
  - Who: the voice's role and `credit`.
  - The reply text.

  Followed by a table of replies with no draft:

  | Record | Voice | Reason no reply |
  |---|---|---|

- **Voice notes:** in `brandVoice`; none of `wordsToAvoid`; no promises; a command in a reply runs as written; reasons for no reply are one of: no channel, `credit: no`, awaiting an answer.

## 4. Not closed

- **Purpose:** lists records checked and left open, with why.
- **Length:** 0 to 150 words.
- **Structure:** a table:

  | Record | Ticket | State | Reason |
  |---|---|---|---|

  `State` is open, merged awaiting release, or unverified.
- **Voice notes:** one line per record; no estimates of when they will close.

## 5. Coverage

- **Purpose:** states what was and was not read.
- **Length:** 20 to 80 words.
- **Structure:** a table:

  | Source | Read | Not read |
  |---|---|---|

  Rows for the tracker, the repo, the feedback records and the threads.
- **Voice notes:** must name any adapter that was missing and what stopped.

## Open decisions

- **Purpose:** what a person has to choose before this close-out is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
