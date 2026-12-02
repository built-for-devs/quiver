# Method detail

## Cadence arithmetic

```
hours per session   = session length + 0.5 (preparation) + 0.75 (follow-up)
capacity            = floor(host hours per week * 4 / hours per session)   (sessions per month)
need                = ceil(questions needing a live answer in 28 days / 10)
```

Options are monthly (1 session a month), every second week (2) and weekly (4). Choose the least frequent option with sessions per month at or above need and at or under capacity. When need is above capacity, plan at the largest option capacity allows and say so.

The 10 questions per session ratio is a planning default. The person can change it.

Worked example. Femi Adeyemi has 3 hours a week for this. Sessions run 30 minutes. 21 questions in the last 28 days needed a live answer.

```
hours per session = 0.5 + 0.5 + 0.75 = 1.75
capacity          = floor(3 * 4 / 1.75) = floor(6.86) = 6
need              = ceil(21 / 10) = 3
```

Weekly gives 4 sessions a month, which is at least 3 and at most 6. Every second week gives 2, below need. The cadence is weekly.

## Format choice

| Pattern in the demand evidence | Format |
|---|---|
| the same questions repeat | topic-led, one theme a session |
| varied questions, short answers | open Q&A |
| questions depend on an account or a setup | one-to-one slots of 15 minutes |
| people want a fast answer, not a conversation | drop-in chat with a host present for a set hour |

## Run sheet, 30 minutes

| Minutes | Segment | Who | Notes |
|---|---|---|---|
| 0 to 3 | opening, recording notice, rules | lead host | says what is not covered |
| 3 to 18 | queued questions, oldest first | lead host | questions collected in the thread before the session |
| 18 to 26 | live questions | both hosts | one answer each, then move on |
| 26 to 28 | parking lot and feedback ask | co-host | "what got in your way this week?" |
| 28 to 30 | close | lead host | next session date, where the recap will be |

Unanswerable question rule: the host says so, writes it in the parking lot, a task goes to a named owner, and the answer is posted in the thread within 5 working days.

## Recording and consent

- Default: notes only, no recording.
- With a recording: say so in the promotion and at minute 0; anyone who speaks can ask for their part to be cut; the recording is held by a named person.
- Quotes: use an attendee's words in the recap or research only when they agreed. Otherwise paraphrase and give the role.

## Follow-up classification

| Class | Route |
|---|---|
| answered | recap |
| needs follow-up | task for a named owner, due in 5 working days |
| feature request | row in the feedback table for `artemis:feedback-capture` |
| bug | feedback table; a task for an engineer if it blocks the asker |
| docs gap | task for the docs owner; a link to the fix goes in the recap |
| comparison | counted in the research entry |

## Research entry fields

Title: "Office hours <date>". Body: counts per class, three to five themes, paraphrases or consented quotes, a link to the artifact. Never names.

## Review test

After 8 sessions. Keep when average attendance meets the person's number and at least half the sessions produced one filed feedback item. Change when one of the two holds. Stop when neither holds.
