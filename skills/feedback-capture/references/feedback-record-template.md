# Feedback record template

The skeleton every feedback record follows, one record per distinct problem. Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do).

## Title block

- **Purpose:** tells an engineer or product owner the problem, the count and the status at a glance.
- **Length:** 15 to 40 words.
- **Structure:** `# <Title: the problem in six to twelve words>`, then one line: type, severity, distinct voices, status, audience slug, first seen to last seen, Quiver research entry link.
- **Voice notes:** the title states the problem, not the fix: "Retries ignore Retry-After", not "Add backoff option".

## 1. Problem

- **Purpose:** the engineer reads this to understand what is going wrong for the developer without opening the source.
- **Length:** 30 to 90 words.
- **Structure:** one to three sentences: what the developer is trying to do, what stops them, what happens as a result.
- **Voice notes:** written in the audience's own terms (`customerLanguage`); must not propose a solution; must not contain a name or an email.

## 2. What they asked for

- **Purpose:** keeps the developer's proposed fix separate from the problem, so engineering can choose a better one.
- **Length:** 0 to 60 words.
- **Structure:** one sentence in the developer's words, or "No ask."
- **Voice notes:** quoted, not rephrased; omitted when there was no ask.

## 3. Voices

- **Purpose:** shows how many different developers hit this, and who they are by segment.
- **Length:** 30 to 200 words across the table.
- **Structure:** a table, one row per distinct voice:

  | # | Role | Company band | Stack | Audience | Source | Date | Severity | Credit |
  |---|---|---|---|---|---|---|---|---|

- **Voice notes:** no names or emails; `Source` is a link; Credit is ok, anonymous or no.

## 4. Evidence

- **Purpose:** gives the engineer the words and the context.
- **Length:** 30 to 150 words.
- **Structure:** one to three quotes, each at most 40 words, each followed by its source link and "from notes" when not verbatim. Then one line on the workaround the developer uses, if any.
- **Voice notes:** quotes only where `credit` allows; no quote from a voice marked `credit: no`.

## 5. Routing

- **Purpose:** records why a decision was or was not raised and where the record goes.
- **Length:** 20 to 80 words.
- **Structure:** a table:

  | Test | Met | Basis |
  |---|---|---|
  | Two or more distinct voices | yes or no | count |
  | Blocks one voice | yes or no | which voice |
  | Matches an active hypothesis | yes or no | the entry, quoted |

  Then one line: the route (decision raised, task created with owner, or stays new) and the decision or task id.
- **Voice notes:** states the route in plain words; must not raise a decision for a record that met no test.

## Open decisions

- **Purpose:** what a person has to choose before this record is final.
- **Length:** 0 to 100 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
