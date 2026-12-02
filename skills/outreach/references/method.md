# Method detail

Loaded when a step in `SKILL.md` needs the working rules.

## Touch pattern

| Touch | Day | Job | Words | Subject pattern |
|---|---|---|---|---|
| 1 | 0 | State the trigger, name the problem in their words, ask | 50 to 90 | the trigger in four words or fewer |
| 2 | 3 | Give the proof, repeat the ask | 40 to 80 | a reply to touch 1 (`Re:` only when the thread is real; otherwise a new line) |
| 3 | 7 | Answer the most common objection from `objections`, repeat the ask | 50 to 90 | the objection as a question |
| 4 | 14 | Close the loop, offer the resource, give permission to say no | 30 to 60 | "close the loop" or the resource name |

The day numbers are defaults; the person changes them. If the person asks for fewer touches, drop touch 3 first, then touch 2.

## Rules for every touch

- Plain text. No images, no attachments, one link at most, no tracking pixels unless the workspace's email tool adds them and the person asked.
- First sentence is about the reader's situation, not the sender.
- One ask, the same ask in each touch.
- No claim not in `proofPoints`. No "we helped companies like yours" without the named entry.
- Every touch ends with the sender's name, role, company, postal address and an opt-out line in the workspace's wording.
- Words from `wordsToAvoid` never appear. Words from `wordsToUse` appear where natural.

## Variables

| Field | Data source | Fallback |
|---|---|---|
| `{{first_name}}` | contact list | drop the greeting name; use "Hi," |
| `{{company}}` | contact list | drop the clause |
| `{{trigger}}` | the segment definition (for example the job title of the open role) | segment-level sentence without the detail |
| `{{sender_name}}`, `{{sender_role}}` | the person's input | none; the run stops if absent |

A personalization field is written only when the person's list has the column. The sequence artifact has a "Variables and sources" table; a field in a draft with no row there is removed.

## Reply handling

| Reply | Response | Who sends |
|---|---|---|
| Interested | one line, two time options, no deck | sender |
| Wrong person | thanks, ask who owns it, one sentence | sender |
| Not this quarter | acknowledge, ask permission to check back at a named month, log the month | sender |
| Unsubscribe or stop | confirm removal in one line; remove from every sequence | sender or the email tool |

A reply that asks a question about the product goes to the sender with the relevant `objections` entry attached.

## Measure and stop rule

- Metric: positive replies over delivered emails. Report unsubscribes beside it.
- Judge the sequence after 100 delivered emails (a default; the person may set another). With fewer than 100 recipients, judge after all four touches finish and treat the result as a direction, not a rate.
- When the metric misses the person's target, change the problem or the proof (the angle). Rewriting sentences does not change the angle.
- Log results with `log_performance` so the next run reads them.

## Worked example, touch 1

Segment: engineering managers at companies with an open build-engineer role. Trigger: the job post. Problem in their words: "our CI takes forty minutes and nobody owns it" (research entry R-12).

> Subject: build engineer role
>
> Hi Mara,
>
> Saw the build-engineer opening at Fenwick. Teams hiring for that role often tell us CI takes forty minutes and nobody owns it.
>
> Driftwood CI caches dependency layers across branches. Would a 15-minute look at where your build time goes be useful?
>
> Tomás Reyes, co-founder, Driftwood CI
> 14 Quay Street, Cork. Reply "stop" and I will remove you.

The trigger line uses the `{{trigger}}` field from the list's job-title column. The 40-minute figure is from R-12, not from Fenwick; the sentence says "teams hiring for that role often tell us" so it makes no claim about Fenwick.
