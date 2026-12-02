# Example: Demo script for Corvid Queue

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Corvid Queue is an invented job queue that runs on the Postgres a team already has. Its audience is backend engineers choosing a queue.

## Title block

# Demo script: a failing job retries itself and shows up in the dashboard

Audience: backend-engineers · Live call · 10 minutes · 2026-12-04 · Presenter: Priya Nair · Quiver: art_c41f08 · Rubric score: 28/35 (8.0 of 10) · Status: unverified (no browser adapter connected)

## 1. Scenario

| Field | Value |
|---|---|
| Viewer and their situation | A backend engineer with a cron table and a hand-written retry loop in their app, comparing queues. In research entry r-31 they say "I just want failed jobs to come back on their own and tell me when they don't." |
| Outcome the demo ends on | A job that throws is retried three times with backoff, then lands in the dead-letter view with its error. |
| Setting | Live call, screen share |
| Length and buffer | 10 minutes: 8:30 of steps, 1:30 for questions |
| Environment | The `demo` project in the staging workspace, Postgres 16 container |
| First value arrives at | Step 2, at 3:00 (the job fails and is retried by itself) |

## 2. Prep checklist

- [ ] Staging Postgres container running; `corvid migrate` already applied.
- [ ] The `send_receipt` worker file open in the editor, font size 18.
- [ ] Dashboard open in tab 2, logged in as the demo user, filter cleared.
- [ ] Terminal in the demo repo, history cleared, notifications off.
- [ ] Recorded clip `step-03-backoff.mp4` loaded in a tab, for step 3.
- [ ] Reset step ready: `corvid jobs purge --queue demo` run once before the call.

## 3. Script

| Step | Time | Show | Say | Claim source | If it goes wrong |
|---|---|---|---|---|---|
| 1. The setup | 1:30 | Editor with the `send_receipt` worker, 9 lines. Terminal beside it. | "This is a worker that sends a receipt email. It already runs on the Postgres you have. No broker, no second thing to operate. Here is the whole worker. It throws when the mail provider times out, which is the case you described." | docs: /docs/workers, "Runs on Postgres" | Skip to step 2 and say the worker is on screen in the docs |
| 2. Enqueue and fail | 1:30 | Terminal: `corvid enqueue send_receipt --payload '{"order":4411}'`. Dashboard tab, job list. | "I enqueue one job. It fails the first time, on purpose. Watch the list: the job is marked retrying, with the error and the next attempt time. I did nothing." | docs: /docs/retries, "Default policy" | Show the screenshot `step-02-retrying.png` and read the status aloud |
| 3. Backoff | 2:00 | Dashboard: the attempts timeline for the job. | "Attempts one to three are spaced out by the backoff policy: the gap grows each time. That is configurable per queue. Here is the policy file, four lines." | docs: /docs/retries, "Backoff"; proofPoints: retry-default-3 | Play the clip `step-03-backoff.mp4` |
| 4. Dead-letter | 2:00 | Dashboard: Dead-letter tab, the job with its last error and payload. Button: Requeue. | "After the last attempt the job stops retrying and lands here, with the error and the payload. This is the part you said you do not want to lose. Requeue puts it back." | docs: /docs/dead-letter | Describe the tab from the screenshot `step-04-dead-letter.png` |
| 5. Close | 1:30 | Terminal: `npm install @corvid/queue`. Docs quickstart page. | "That is the loop you described: failed jobs come back, and the ones that cannot are kept with the reason. The quickstart is a single page and takes an existing Postgres." | docs: /docs/quickstart | None needed |

Total: steps 8:30, buffer 1:30, length 10:00.

## 4. Questions to expect

| Question | Answer | Source | Screen to switch to |
|---|---|---|---|
| "How does this compare to running Redis for the queue?" | Corvid uses the Postgres you already run, so there is no second system. Redis-backed queues give higher throughput; Corvid's documented ceiling is stated on the scaling page. | competitiveLandscape: "Redis-backed queues: higher throughput, extra infrastructure"; docs: /docs/scaling | Scaling page |
| "Does enqueue happen inside my transaction?" | Yes, a job enqueued in a transaction commits or rolls back with it. | docs: /docs/transactions | Transactions page |
| "What happens if a worker dies mid-job?" | gap: the docs page does not state the visibility timeout. Ask Chidi Obi before the call. | none | none |

## 5. Close

Say: "The quickstart takes an existing Postgres and gets you to this failing-and-retrying job. I will send the link after the call." Command: `npm install @corvid/queue`. Source: docs /docs/quickstart.

## 6. Verification log

| Step | Status | Detail |
|---|---|---|
| 1 | unverified | Worker file taken from docs /docs/workers |
| 2 | unverified | Command and "retrying" label taken from docs /docs/retries |
| 3 | unverified | Timeline view name taken from docs |
| 4 | unverified | Tab name "Dead-letter" and "Requeue" button taken from docs |
| 5 | unverified | Install command from docs /docs/quickstart |

Check before use: the label "retrying" on the job list, the "Dead-letter" tab name, the "Requeue" button, the screenshots listed in prep, and the time a failed attempt takes with the demo project's backoff policy.

## Skipped options

| Option | Reason skipped |
|---|---|
| Scheduled and recurring jobs | Not the outcome in r-31, and it adds a second concept in a 10-minute slot |
| Throughput benchmark | No figure in proofPoints; the scaling page states a ceiling only |
| Multi-queue priorities | Three steps to set up; breaks first value at 3:00 |

## Open decisions

1. Approve this script as the team's 10-minute demo for retries and dead-letter? Recommend: yes, after Priya runs the check-before-use list in the staging project.
2. Who answers the worker-death question? Recommend: Chidi Obi, before the first call.
