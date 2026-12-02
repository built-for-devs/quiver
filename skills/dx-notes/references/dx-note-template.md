# DX note template

The skeleton every run of this skill fills. Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do).

## Title block

- **Purpose:** tells a reader which friction this is, who hit it and when.
- **Length:** 20 to 40 words.
- **Structure:** `# DX note: <short title>`, then one line: audience, date, reporter, tracker, Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. Ticket

- **Purpose:** the maintainer files or reads the ticket and acts without asking a question.
- **Length:** 120 to 400 words.
- **Structure:** the title on its own line, then the body in one fenced block with the sections What happened, What was expected, Steps to reproduce, Environment, Evidence, Impact, Suggested direction (optional).
- **Voice notes:** observed facts in plain words. Exact messages in code blocks. No blame, no hype, no prescribing the fix in the body.

## 2. Classification

- **Purpose:** the triager sorts the ticket.
- **Length:** 40 to 100 words.
- **Structure:** a table.

  | Field | Value |
  |---|---|

  Rows: type, journey stage, severity, new developer would hit it (yes, no or unknown, with the reason), the reporter's own words (quoted).
- **Voice notes:** the quote is verbatim from the person.

## 3. Duplicate check

- **Purpose:** shows that the ticket is new.
- **Length:** 30 to 100 words.
- **Structure:** a table.

  | Source | Query | Result |
  |---|---|---|

  Sources: tracker (exact error text), tracker (command and nouns), Quiver tasks, feedback research entries.
- **Voice notes:** a match is named with its identifier and the section ends with the action taken.

## 4. Redactions

- **Purpose:** shows that nothing sensitive was kept.
- **Length:** 0 to 80 words.
- **Structure:** a table.

  | Type | Where |
  |---|---|

- **Voice notes:** never the value. Leave the section out when nothing was redacted, and say so in one line.

## 5. Reproduction

- **Purpose:** the maintainer knows whether it happens again.
- **Length:** 30 to 120 words.
- **Structure:** a table.

  | Step | Result |
  |---|---|

  The last row is the verdict: reproduced, not reproduced or not reproduced with the reason.
- **Voice notes:** give the command exactly as run.

## Open decisions

- **Purpose:** what a person has to choose before this deliverable is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
