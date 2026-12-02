# Method detail

## Job statement format

"When <situation>, I want to <motivation>, so I can <outcome>."

Rules:

- The situation is an event or condition, not a persona ("when a deploy fails at night", not "as a DevOps engineer").
- The motivation is progress, not a feature ("find the failing request", not "use search").
- The outcome is what changes for the developer ("get back to sleep", "ship before the freeze").
- Use words from the notes and `customerLanguage`. Do not tidy them into marketing words.

Worked example. Notes: "paged, no idea which service", "tracing across five repos", "just want to know where it broke". Job: "When a service pages me and I don't know which one broke, I want to see the failing request across all services, so I can fix it before the customer notices."

## 90-minute agenda

| Minutes | Step | Output |
|---|---|---|
| 0 to 10 | Frame: the one question, the rules, the starting wall of existing research | shared question |
| 10 to 20 | Silent writing: situations and struggles, one per note | notes |
| 20 to 35 | Share and cluster, no discussion of solutions | clusters |
| 35 to 55 | Write job statements per cluster | job statements |
| 55 to 70 | Force mapping on the top jobs: push, pull, anxiety, habit | force maps |
| 70 to 80 | Vote: importance (dots) and satisfaction with current solutions | votes |
| 80 to 90 | Close: what we believe, what we need to check | follow-ups |

At 60 minutes, cut force mapping to one job and skip satisfaction voting.

## Evidence status

| Status | Meaning | Can become a context proposal |
|---|---|---|
| supported | Named by participants or backed by two or more independent research entries | yes |
| team belief | Named only by team members and not in research | no; create a validation task |
| contradicted | A research entry or participant says the opposite | no; record both |

## Ranking

Frequency is the count of distinct participants who wrote a note in the cluster. Importance is the share of dots on the job's statement. Show both columns. A job that is frequent but unimportant is a commodity; one that is important but infrequent may be a niche worth a segment.

## Context proposal rules

- Propose only supported jobs.
- Compare against the current field with `get_context`. A job already stated is not proposed again.
- The proposed value is the complete field text with the change, not a diff.
- The rationale cites the workshop artifact and the research entries.
