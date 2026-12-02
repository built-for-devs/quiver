# Decision record template

The skeleton every decision record fills. Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do). The question set is in `questions.md`; the workflow is in `../SKILL.md`.

## Title block

- **Purpose:** tells a reader in one glance what was decided, how reversible it is, and when to look again.
- **Length:** 30 to 60 words.
- **Structure:** `# Decision: <one line>`, then four lines: `**Date:**`, `**Decide by:**` (a date or "open"), `**Reversibility:**` (easy, hard, one-way door), `**Stakes:**` (low, medium, high).
- **Voice notes:** the one line names the options being decided between, not the topic ("Hire a second support engineer or buy an AI triage tool", not "Support staffing").

## Context

- **Purpose:** someone reading the record at the revisit understands the situation without the session.
- **Length:** 30 to 90 words.
- **Structure:** one to three sentences, then the facts the answers lean on:

  | Fact | Value | Source |
  |---|---|---|

  Facts come from Quiver context, research, earlier decision records or what the person supplied, with the field or entry named.
- **Voice notes:** facts only. A fact without a source is marked "supplied by the person".

## Questions

- **Purpose:** shows which load-bearing questions were applied and what the person actually said.
- **Length:** 150 to 500 words (six to eight questions).
- **Structure:** one line naming the questions picked and why (the triage), then for each question `### <the question text>` and the answer. Q9 (first instinct) comes first among the answers.
- **Voice notes:** the heading is the question text, not "Q3". Answers are verbatim from the person, not paraphrased. In an unattended run, an answer not given is marked "assumed: <the reading>", never invented.

## Decision

- **Purpose:** the call, impossible to misread.
- **Length:** 5 to 30 words.
- **Structure:** one bold line: the call, which is one of decide now (with the choice), decide smaller (with the pieces), wait (with what would change the answer), don't decide, or wrong person (with who).
- **Voice notes:** no "lean toward", "probably" or "maybe". When the call differs from the first instinct, the rationale says why.

## Rationale

- **Purpose:** the reasoning a person checks at the revisit.
- **Length:** 40 to 100 words.
- **Structure:** two or three sentences synthesizing the answers, naming the questions that carried the call.
- **Voice notes:** ties back to the answers above; introduces no new facts.

## Expected outcome

- **Purpose:** the test of whether the call was right.
- **Length:** 20 to 60 words.
- **Structure:** what should be true if the call was right, by a date, stated as something observable (a metric, an event, a behavior).
- **Voice notes:** observable, never "things go well".

## Revisit

- **Purpose:** when to look again and what to look for.
- **Length:** 15 to 40 words.
- **Structure:** `**<YYYY-MM-DD>**`, then what to look for, then the Quiver task link created for it.
- **Voice notes:** the date follows the method's guide (tools 30 days, strategy 90, hires and partnerships 90 to 180, launches 30 to 60 after launch).

## Outcome

- **Purpose:** filled at the revisit: whether the call was right.
- **Length:** 0 to 120 words.
- **Structure:** what happened against the expected outcome, right or wrong, and what the person would do differently.
- **Voice notes:** leave out until the revisit run.

## Source

- **Purpose:** credit.
- **Length:** one line.
- **Structure:** "Questions adapted from [The 37signals Guide to Making Decisions](https://37signals.com/how-we-make-decisions)".
- **Voice notes:** always present.

## Open decisions

- **Purpose:** what a person has to choose before the record is closed.
- **Length:** 0 to 120 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer. The first is the `pick_one` call, then any assumption from an unattended run that changes the call.
- **Voice notes:** never pad it.
