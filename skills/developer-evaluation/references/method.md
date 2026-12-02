# Method detail

## Screener

| # | Question | Purpose | Disqualify when |
|---|---|---|---|
| 1 | What is your role and how long in it? | seniority | outside the audience's seniority |
| 2 | Which languages and frameworks did you use in the last month? | stack | none of the audience's stack |
| 3 | When did you last <do the job the product serves>? | recency | never, or more than a year ago |
| 4 | Which tools did you use for it? | alternatives | none |
| 5 | How many engineers are at your company? | size | outside the audience's size range |
| 6 | Do you work for, or contribute to, a product in this category? | conflict | yes |

Accept on answers, not on enthusiasm. Keep rejected candidates' answers for the audience review, with permission.

## Sample size

| Sessions | What it gives |
|---|---|
| 3 or fewer | anecdotes; no findings |
| 5 | most frequent usability problems for one segment |
| 8 | frequent problems for two segments, newcomer and existing |

Add sessions when a task fails in two sessions with different causes.

## Task design

A task has: goal in the developer's words, starting state, success condition, time limit.

| Weak | Strong |
|---|---|
| "Use the dashboard to find the failing request." | "A customer says their webhook never arrived. Find out why." |
| "Install the SDK." | "Get a first event showing up in your project." |

Success condition: something observable ("an event appears in the project"). Time limit: at least twice the expected time for a developer who knows the product.

## Session protocol

1. Consent and recording, in the first minute.
2. "Please think aloud. I won't answer questions about how to do it; I'll note where you get stuck. We are testing the product, not you."
3. Tasks one at a time, read aloud and shown in text.
4. Silence is allowed. Offer a hint only after the time limit passes or the developer asks to stop.
5. Hint ladder: restate the goal; point to the area ("look at the docs sidebar"); show the step. Record the highest rung used.
6. After the tasks: "What was hardest?" "What did you expect that was not there?" "What would you tell a colleague?"

## Observation sheet

| Session | Task | What happened | Time | Hint rung | Quote |
|---|---|---|---|---|---|

## Severity

- Blocked: the developer could not complete the task, or needed rung 3.
- Slowed: completed with extra steps, rung 1 or 2, or more than 1.5 times the expected time.
- Annoyed: completed; the developer commented negatively.

## Invitation checklist

What it is; who is asking; length; what they do; what they receive; what happens with the recording; how to decline. One sentence each, no adjectives, no promise about the product.
