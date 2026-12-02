# Method detail

## The extraction frame

Read the source once for shape, then once per field below. Keep the field order; it is the order of the template.

| Field | What to capture | Skip when |
|---|---|---|
| Job | The progress the speaker wants, in "when <situation>, I want <motivation>, so I can <outcome>" form, built from their words | The source never states a goal |
| Trigger | The event that made them look for a solution (a missed deploy, a new hire, a bill) | Only a general complaint is present |
| Pain | What went wrong, how often, what it cost in time or money | Cost is not stated; record the pain without a number |
| Alternatives | What they used or considered, including doing nothing and spreadsheets | Never mentioned |
| Switching | What they gave up or would have to redo to move | Never mentioned |
| Objection | A reason they hesitate, in their words | Never mentioned |
| Vocabulary | Terms they use for the problem and for categories | The source is translated or summarised by a third party |

## Source weight

| Source class | Weight | Note |
|---|---|---|
| First-hand interview or call with the audience | High | Quote and attribute |
| Support thread or issue written by the user | High | Public issues may be quoted with the URL |
| Survey free text | Medium | The question wording is part of the evidence; record it |
| Public post, review or comment | Medium | Selection bias: people who post are the extremes |
| Second-hand account (a salesperson's notes about a call) | Low | Mark as `second-hand`; never quote as the user |
| Internal doc or opinion | Low | Record as a claim to test, not as evidence |

## Promotion threshold

A claim goes to a context proposal when either holds:

1. Two or more independent sources agree. Independent means different speakers at different companies; two people on one call count once.
2. One first-hand source contradicts a current context statement and the quote is unambiguous.

Worked example. Context `coreProblem` says "teams cannot see why a webhook failed". This call: "we see the failure fine, what we can't do is replay it without rewriting the payload." One source, first-hand, narrows the claim but does not contradict it. Record it as a theme, mark `single source`, add a follow-up task to ask two more people about replay. No proposal.

Three entries later, two more speakers say the same thing. Now propose a revision of `coreProblem` that adds replay, citing the three entries.

## Sentiment labels

- positive: the speaker states a benefit or intent to continue.
- mixed: benefit and cost in the same breath.
- negative: the speaker states a cost, a stop or a switch away.
- neutral: description without evaluation.

Label what the speaker said, not how the speaker sounded.
