# Example: Office hours plan for Cairnway

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Cairnway is a fully invented company: an end-to-end test recorder for web apps.

## Title block

# Office hours plan: QA and test automation engineers

Audience: qa-engineers · 2026-11-27 · Owner: Femi Adeyemi · Weekly, 30 minutes · Quiver: https://app.quiver.example/artifacts/a_b3a850

## 1. Purpose and demand

| Item | Value | Source |
|---|---|---|
| Audience | QA and test automation engineers | context `audiences.qa-engineers` |
| What attendees bring | a flaky test, a setup question, a request | research entry RE-44 |
| Demand | 21 questions in 28 days needed a live answer | community-health report a_e61b08 |
| Asking for contact | 3 research entries: RE-44, RE-47, RE-49 | research entries |
| Hosts | Femi Adeyemi, Louisa Park | person's input |

## 2. Format and cadence

| Decision | Chosen | Why | Skipped options |
|---|---|---|---|
| Format | open Q&A | the 21 questions vary: selectors, CI setup, flaky waits | topic-led: no theme covers more than 6 of 21; one-to-one slots: questions don't depend on accounts |
| Length | 30 minutes | hosts' hours; most answers fit in 3 minutes | 45 minutes: raises hours per session to 2.0 |
| Cadence | weekly, Thursdays 16:00 UTC | arithmetic below | every second week: 2 sessions a month, below need of 3 |
| Channel | Discord stage in the Cairnway server | RE-44 says the audience asks in Discord first | video call link: adds a sign-up step |
| Recording | notes only | no consent process exists | recording: needs a consent process first |

Hours per session 1.75. Capacity floor(3 * 4 / 1.75) = 6. Need ceil(21 / 10) = 3. Weekly gives 4.

## 3. Hosts and capacity

| Host | Role | Hours per week | Backup |
|---|---|---|---|
| Femi Adeyemi | lead host, solutions engineer | 3 | Louisa Park |
| Louisa Park | co-host, developer relations | 2 | Femi Adeyemi |

## 4. Run sheet

| Minutes | Segment | Who | Notes |
|---|---|---|---|
| 0 to 3 | opening, notes-only notice, rules | Femi Adeyemi | not covered: billing, private data |
| 3 to 18 | queued questions, oldest first | Femi Adeyemi | queue lives in the pinned thread |
| 18 to 26 | live questions | both | one answer each, then move on |
| 26 to 28 | parking lot, feedback ask | Louisa Park | "what got in your way this week?" |
| 28 to 30 | close | Femi Adeyemi | next date, where the recap goes |

A question the hosts can't answer goes in the parking lot. Louisa creates a task for a named engineer and the answer is posted in the thread within 5 working days.

## 5. Promotion drafts

### Community announcement

Cairnway office hours start Thursday 3 December at 16:00 UTC on the Discord stage. Femi and Louisa from the team answer questions about recorded tests, flaky waits and CI setup. Bring a question or a failing test. Add questions early in the pinned thread: discord.example/cairnway/office-hours. We take notes, we don't record. Billing and private data aren't covered.

### Social post

Weekly office hours for QA engineers: Thursdays 16:00 UTC, first session 3 December. Bring a flaky test. discord.example/cairnway/office-hours

### Calendar invite

Cairnway office hours. 30 minutes, open questions, notes only. Join the Discord stage at discord.example/cairnway/office-hours.

## 6. Session log

| Date | Attendees | Questions | Answered live | Follow-ups | Feedback items | Research entry | Tasks |
|---|---|---|---|---|---|---|---|
| 2026-11-19 (pilot) | 7 | 12 | 9 | 3 | 4 | RE-47 | T-402, T-403, T-404 |

## 7. Follow-up from the latest session

Recap post for 2026-11-19:

> Nine of twelve questions got an answer in the session. Waits after a page load: use the wait-for-network-idle step in the recorder settings (docs: cairnway.example/docs/waits). Selectors that change between builds: the data-test attribute option is in the same guide. Open: Safari headless support, with Femi looking at it. The next session is Thursday 3 December at 16:00 UTC.

| Item | Type | Asker's role | Quote or paraphrase |
|---|---|---|---|
| Recorder can't pause during a login redirect | bug | SDET | paraphrase |
| Export tests as plain scripts | feature request | QA lead | paraphrase |
| Waits guide hard to find | docs gap | QA engineer | paraphrase |
| Safari headless runs | feature request | SDET | paraphrase |

| Task | Owner | Due |
|---|---|---|
| Answer the Safari headless question in the thread | Femi Adeyemi | 2026-11-26 |
| Link the waits guide from the recorder settings page | Louisa Park | 2026-11-26 |
| Reproduce the pause during login redirect | Amira Haddad | 2026-11-26 |

## 8. Review test

Review after 8 sessions. Keep when average attendance is at least 8 (Femi's number) and at least 4 sessions produced a filed feedback item. Change when one holds. Stop when neither does.

## Open decisions

1. Recording is off because no consent process exists. Write one, or keep notes only. Recommend: keep notes only.
2. Louisa's 2 hours a week are confirmed by her manager only for this quarter. Confirm the longer commitment. Recommend: confirm.
