# Feedback ticket template

The skeleton every ticket from `feedback-route` follows. Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do).

## Title block

- **Purpose:** lets an engineer triaging the tracker understand the issue from its title and header.
- **Length:** 15 to 40 words.
- **Structure:** `# <Title: the problem in six to twelve words>`, then one line: type, severity, voices, audience slug, tracker project, record link (private trackers only).
- **Voice notes:** a problem, not a fix; no "feature request" prefix.

## 1. Problem

- **Purpose:** the engineer reads this to know what to reproduce or understand.
- **Length:** 40 to 120 words.
- **Structure:** one short paragraph: the job the developer is trying to do, what stops them, what they see.
- **Voice notes:** the audience's words; facts only; no blame; no guess at cause stated as fact.

## 2. Who is affected

- **Purpose:** the owner sizes the problem and the segments.
- **Length:** 20 to 80 words.
- **Structure:** a table:

  | Voices | Roles | Company bands | Stacks | Severity |
  |---|---|---|---|---|

- **Voice notes:** counts, not names; in a public tracker, bands collapse to "small team" or "large team".

## 3. Evidence

- **Purpose:** gives the engineer the developers' words.
- **Length:** 30 to 150 words.
- **Structure:** up to three quotes, each followed by its source type (and link only when public), then one line for the suggested fix if the developer proposed one, labelled "Suggested by a developer".
- **Voice notes:** quotes at most 40 words; only from voices whose `credit` allows; omitted in a public tracker unless already public.

## 4. Impact and workaround

- **Purpose:** shows what is lost and what developers do about it.
- **Length:** 30 to 100 words.
- **Structure:** two short paragraphs, "Impact" then "Workaround".
- **Voice notes:** impact is what the developer cannot do or does slowly; no revenue figures unless in the record.

## 5. What we do not know

- **Purpose:** keeps the ticket honest and prevents guesses from becoming requirements.
- **Length:** 15 to 80 words.
- **Structure:** a bulleted list of open questions.
- **Voice notes:** each is a question the engineer can answer by looking; omit the section when none.

## 6. Acceptance

- **Purpose:** gives the reviewer a check.
- **Length:** 20 to 80 words.
- **Structure:** one to three numbered outcomes, each observable.
- **Voice notes:** each outcome names the input and the output; no "improve" or "fix".

## 7. Tracker fields

- **Purpose:** records how the ticket was filed so a person can audit it.
- **Length:** 20 to 80 words across the table.
- **Structure:** a table:

  | Field | Value | Source |
  |---|---|---|
  | Project | | integrations mapping |
  | Labels | | integrations mapping |
  | Priority | | mapping rule, or "not set" |
  | Related issues | | duplicate search |
  | Decision | | decision id |

- **Voice notes:** "not set" is a valid value; every value has its source.

## Open decisions

- **Purpose:** what a person has to choose before this ticket is filed.
- **Length:** 0 to 100 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
