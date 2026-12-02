# Daily review template

The skeleton for a daily review that has something to report. A silent day produces no artifact (the finding is still written). Each section has four parts: **Purpose**, **Length**, **Structure** and **Voice notes**.

## Title block

- **Purpose:** tells a reader which day and which sources.
- **Length:** 20 to 50 words.
- **Structure:** `# Daily review: <YYYY-MM-DD>`, then one line: sources read, run id, Quiver artifact link.
- **Voice notes:** no adjectives.

## 1. Headline

- **Purpose:** the person sees in one line whether anything moved.
- **Length:** 10 to 40 words.
- **Structure:** `**<n> unusual moves.**` then one factual sentence naming the biggest move with its value and usual range.
- **Voice notes:** a count, never a verdict; no "good day" or "worrying".

## 2. Unusual moves

- **Purpose:** the person sees each number outside its usual range and what the data says caused it.
- **Length:** 40 to 250 words.
- **Structure:** a table:

  | Metric | Source | Value | Delta | Usual range | Likely cause | Hypothesis |
  |---|---|---|---|---|---|---|

  Likely cause cites the number one level down that shows it, or "cause not found in <source>". Hypothesis names an `activeHypotheses` entry the move bears on, or is blank.
- **Voice notes:** no cause without a number behind it.

## 3. Everything else

- **Purpose:** the person sees what held and what has no range yet.
- **Length:** 30 to 200 words.
- **Structure:** a table:

  | Metric | Source | Value | Delta | Usual range |
  |---|---|---|---|---|

  Usual range shows the band, or "not established (<k> of 8 weeks)".
- **Voice notes:** every number read appears here or in section 2.

## 4. Plan measures

- **Purpose:** the person sees each measure from the strategy against where it should be on this date.
- **Length:** 30 to 150 words.
- **Structure:** a table:

  | Measure | Target and date | Pro-rata for the date | Current | On track | Open task or decision |
  |---|---|---|---|---|---|

- **Voice notes:** leave the section out, with one line saying so, when no Strategy artifact exists.

## 5. Open tasks

- **Purpose:** the person sees tasks that touch what moved, and what is overdue.
- **Length:** 0 to 120 words.
- **Structure:** a table:

  | Task | Owner | Due | Touches |
  |---|---|---|---|

- **Voice notes:** leave out when none apply.

## 6. Proposed tasks

- **Purpose:** at most two concrete tasks for a person to approve.
- **Length:** 0 to 120 words.
- **Structure:** a numbered list, at most two items: the task, owner, due date, and the move or measure it answers.
- **Voice notes:** imperative; never "monitor"; leave out when none.

## 7. Coverage

- **Purpose:** the reader sees what was read and what was missing.
- **Length:** 15 to 80 words.
- **Structure:** one paragraph: sources read with metric counts, sources not connected with the tool that would unlock each, the number of rows written with `record_metrics`. With no source connected, it opens "No source connected: reviewed Quiver's metric snapshots, latest <YYYY-MM-DD>." (see `method.md`, "Coverage").
- **Voice notes:** one sentence per missing source.

## Open decisions

- **Purpose:** one approval per proposed task.
- **Length:** 0 to 120 words.
- **Structure:** the Decisions block from conventions section 9: `- D<n> | yes_no | daily-review | Create the task '<task>' for <owner>, due <date>? | recommend: yes | reason: <move or measure> | score: <n>/30 | evidence: <metric link> | artifact: <artifact link>`.
- **Voice notes:** at most two lines; leave out when no task is proposed.
