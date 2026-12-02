# Example: Journey audit for Tarnbridge Queue

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Tarnbridge Queue is an invented hosted job queue with Node and Python clients.

## Title block

# Journey audit: Tarnbridge Queue

Audience: backend-engineers · 2026-11-24 · Walker: Artemis, browser adapter (Playwright local) · Quiver: artifact jrn-0142

## 1. Summary

| Stage | Time | Status | Worst friction |
|---|---|---|---|
| Discovery | 04:10 | clear | Top result for the problem phrase is a competitor's tutorial |
| First Impression | 00:48 | slowed | Home page names the product but not who it is for |
| Onboarding Setup | 11:32 | slowed | Verification email took 02:05; API key shown once with no copy control |
| First Value | 06:20 | blocked | Quickstart imports `Queue`; the package exports `TarnbridgeQueue` |
| Adoption | 09:05 | slowed | No page lists error codes |
| Expansion | 03:40 | stopped | Stopped at checkout by rule; plan limits stated in "job-units" with no definition |
| Advocacy | 02:15 | slowed | Community link on the footer returns 404 |

Total time to first value (Onboarding Setup start to First Value stop): 17:52. The proof point says under 5:00. The import error accounts for 04:40 and the verification wait for 02:05.

## 2. Walk setup

| Item | Value |
|---|---|
| Walker brief | Backend engineer, Node 20, has used BullMQ, knows nothing of Tarnbridge |
| First job | Run a background job with automatic retries |
| Start URL | Search: "retry failed background jobs node without redis" |
| Account state | Fresh test account on a mailbox the person supplied |
| Browser tool | Playwright local |
| Product version | Client 2.3.1, dashboard build of 2026-11-22 |
| Date | 2026-11-24 |

## 3. Stages

### Discovery (start: first search; stop: reached tarnbridgequeue.example; 04:10)

| Step | Clock | What happened | Evidence |
|---|---|---|---|
| Search the phrase | 00:00 | Results 1 to 3 were a competitor tutorial, a forum thread, a blog comparison | shot-01 |
| Reach site | 04:10 | Landing page loaded after two redirects | shot-03 |

### First Impression (start: page load; stop: one-sentence statement; 00:48)

| Step | Clock | What happened | Evidence |
|---|---|---|---|
| Read first screen | 00:20 | Headline "Jobs that finish"; no code sample | shot-04 |

### Onboarding Setup (start: "Start free" click; stop: key and client ready; 11:32)

| Step | Clock | What happened | Evidence |
|---|---|---|---|
| Verify email | 02:45 | Spinner for 02:05 | shot-07 |
| Create queue, reveal key | 06:30 | Key shown once, no copy control; re-created | shot-08 |
| `npm install @tarnbridge/queue` | 11:32 | Installed 2.3.1; Node 18 minimum stated only in the package page | shot-09 |

### First Value (start: client ready; stop: first job `completed`; 06:20)

| Step | Clock | What happened | Evidence |
|---|---|---|---|
| Paste quickstart code | 00:30 | Import error, entry 1 | shot-11 |
| Run corrected code | 06:20 | Dashboard showed one `completed` job | shot-13 |

### Adoption (start: first job done; stop: retry policy and key in env var; 09:05)

| Step | Clock | What happened | Evidence |
|---|---|---|---|
| Look up an error code | 05:20 | /docs/errors 404, entry 4 | shot-14 |
| Move key to `TARNBRIDGE_API_KEY` | 09:05 | Documented on the install page | shot-16 |

### Expansion (start: Adoption stop; stop: next tier cost and limits stated; 03:40, stopped)

| Step | Clock | What happened | Evidence |
|---|---|---|---|
| Find usage page | 02:00 | /app/usage shows jobs, not job-units | shot-18 |
| Open checkout | 03:40 | Stopped before the payment form | shot-19 |

### Advocacy (start: Expansion stop; stop: feedback, question and share paths found; 02:15)

| Step | Clock | What happened | Evidence |
|---|---|---|---|
| Find community | 01:00 | Footer Community link returned 404 | shot-20 |
| Look for share control | 02:15 | None found | shot-22 |

## 4. Claims against measurements

| Claim | Source | Start and stop events | Measured | Match |
|---|---|---|---|---|
| First job processed in under 5 minutes | proofPoints, home page | "Start free" click to dashboard shows `completed` | 17:52 | no |

## 5. Friction log

| # | Stage | Location | Severity | What happened | Likely cause | Evidence | Minutes lost |
|---|---|---|---|---|---|---|---|
| 1 | First Value | /docs/quickstart | Blocker | `SyntaxError: The requested module '@tarnbridge/queue' does not provide an export named 'Queue'` | Hypothesis: the export was renamed in 2.0 and the page was not updated | shot-11 | 4:40 |
| 2 | Onboarding Setup | /signup/verify | Slow | Spinner for 02:05 awaiting the email | Hypothesis: queue on the sending provider | shot-07 | 2:05 |
| 3 | Onboarding Setup | /app/keys | Slow | Key shown once, no copy control; the walker re-created it | Hypothesis: missing component | shot-08 | 1:50 |
| 4 | Adoption | /docs/errors | Slow | Page returns 404; error `E_RATE_4012` found only through search | Hypothesis: page removed in a docs restructure | shot-14 | 3:10 |

## 6. Top fixes

| Rank | Fix | Stage | Owner | Effort | Time it removes | Friction entries |
|---|---|---|---|---|---|---|
| 1 | Change the import in /docs/quickstart to `TarnbridgeQueue` and run the page's code in CI | First Value | docs | S | 4:40 | 1 |
| 2 | Add a copy button and an export line to the key reveal on /app/keys | Onboarding Setup | product | S | 1:50 | 3 |
| 3 | Let the dashboard load before the email is verified | Onboarding Setup | product | M | 2:05 | 2 |
| 4 | Restore /docs/errors with every `E_` code | Adoption | docs | M | 3:10 | 4 |

## 7. Not walked

| Stage or step | Reason | What would unlock it |
|---|---|---|
| Expansion, checkout | Rule: no payment details | A person walks it with a test card |
| Advocacy, share control | Rule: no public posts | A person posts from a test account |

## Open decisions

1. Create a task to change the quickstart import to `TarnbridgeQueue`? Recommend: yes.
2. Create a task to add a copy button to the key reveal? Recommend: yes.
3. Create a task to restore /docs/errors? Recommend: yes.
4. Propose changing the proof point "under 5 minutes" in context to the measured 17:52? Recommend: yes, as a context proposal for a person to approve.
