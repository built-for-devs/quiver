> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

# Example: Email sequence for Hookline

Hookline is an invented company: a webhook inspection and replay tool for backend developers, with a 14-day trial. Every figure below belongs to the invented workspace.

## Title block

# Email sequence: Trial onboarding

Audience: backend-engineers · 2026-11-27 · Onboarding sequence · Owner: Lena Park, lifecycle · Tool: Loops · Quiver: artifact "Email sequence: Trial onboarding 2026-11-27"

## 1. Sequence overview

| Field | Value |
|---|---|
| Sequence name | Trial onboarding |
| Trigger | Account created, email verified |
| Goal | Send a first real webhook to a Hookline endpoint |
| Length | 5 emails |
| Timing | Immediately, then day 1, 3, 6 and 12; weekdays only, 09:30 recipient time |
| Exit conditions | First real event received (skip to email 4); plan upgraded; unsubscribed |
| Success measure | Share of trials with a real event by day 3 |

At entry they have a verified email and an endpoint URL, nothing sent to it. They also receive the in-app checklist and the weekly product update; the update is suppressed during the sequence.

## 2. Email map

| # | Job | Send | Subject | Preview text | CTA | Segment or condition |
|---|---|---|---|---|---|---|
| 1 | Get the endpoint URL into the sender | Immediate | Your Hookline endpoint is ready | Paste this URL into your provider's webhook settings and send one test event | Copy endpoint | All |
| 2 | Unblock senders who have not sent | Day 1 | Webhooks not arriving? Check these three things | Most first events fail on a signature header or a blocked IP; here is how to tell which | Open the test sender | No real event yet |
| 3 | Show replay on a real failure | Day 3 | Replay a failed webhook against your local server | Fix the handler, then resend the exact payload without waiting for the provider | See replay | Real event received |
| 4 | Social proof from the same job | Day 6 | How a payments team found a duplicate-delivery bug | An 11-person team traced a double charge to retries; the steps they used are below | Read the walkthrough | Real event received |
| 5 | Ask for the upgrade with the cost named | Day 12 | Your trial ends in 2 days | Free keeps 24 hours of history; Team keeps 30 days and adds shared endpoints | Compare plans | All not upgraded |

Delays are short early because the activation window is the first three days; the last email lands before the trial ends.

## 3. Email copy

Email 1: Your endpoint is ready
Send: Immediate
Subject: Your Hookline endpoint is ready
Preview: Paste this URL into your provider's webhook settings and send one test event
Body: Your endpoint is https://in.hookline.example/e/{{endpoint_id}}. Paste it into the webhook settings of the service you are building against, then trigger one test event. It shows up in your dashboard within a second, headers and body intact. If you want a quick start, the CLI command `hookline listen` forwards events to localhost.
CTA: Copy endpoint → app dashboard, endpoint page
Segment or conditions: All

Email 2: Webhooks not arriving?
Send: Day 1
Subject: Webhooks not arriving? Check these three things
Preview: Most first events fail on a signature header or a blocked IP; here is how to tell which
Body: If nothing has reached your endpoint, the cause is almost always one of three: the provider is posting to a different URL than the one you pasted, it signs the request and your verification rejects it, or an IP allowlist blocks ours. The test sender in your dashboard sends a sample event from our side, so you can see which of the three it is in under a minute.
CTA: Open the test sender → test sender page
Segment or conditions: No real event yet

Email 3: Replay against localhost
Send: Day 3
Subject: Replay a failed webhook against your local server
Preview: Fix the handler, then resend the exact payload without waiting for the provider
Body: Your first events are in. When one fails in your handler, replay sends the stored payload and headers to any URL, including `localhost:3000` through the CLI. Fix the code, replay, and check the response. You never have to ask the provider to resend.
CTA: See replay → docs, replay page
Segment or conditions: Real event received

Email 4: A duplicate-delivery bug
Send: Day 6
Subject: How a payments team found a duplicate-delivery bug
Preview: An 11-person team traced a double charge to retries; the steps they used are below
Body: A payments team saw two charges for one order. Their provider retried a webhook after a slow response, and their handler processed both. They found it by comparing delivery IDs in the Hookline timeline, then made the handler idempotent. The walkthrough shows each step.
CTA: Read the walkthrough → blog
Segment or conditions: Real event received

Email 5: Your trial ends in 2 days
Send: Day 12
Subject: Your trial ends in 2 days
Preview: Free keeps 24 hours of history; Team keeps 30 days and adds shared endpoints
Body: On Friday your workspace moves to the Free plan. Free keeps 24 hours of event history. Team keeps 30 days and lets colleagues share endpoints. If replay has saved you a debugging session, Team is the plan that keeps the history around long enough to use it.
CTA: Compare plans → pricing
Segment or conditions: All not upgraded

## 4. Coordination and gaps

| Other message | Overlap | Rule |
|---|---|---|
| In-app checklist | Both ask for a first event | Email 1 links to the checklist item instead of repeating its steps |
| Weekly product update | Competes in the inbox | Suppress for the 14 days |

Lifecycle gaps from the audit: no failed-payment email and no win-back for expired trials. Tasks T-18 and T-19, owner Lena Park.

## 5. Metrics plan

| Metric | Why it matters here | Baseline | Benchmark | First check |
|---|---|---|---|---|
| Real event by day 3 | The activation step | 31 percent (analytics, last 8 weeks) | None cited; compare with the baseline | 2027-01-08 |
| Email 2 click rate | Tells whether the test sender helps | Ask | None | 2027-01-08 |

First test: email 1 subject, "Your Hookline endpoint is ready" against "Send your first webhook in two minutes". Hypothesis: the second names the job and lifts clicks.

## Open decisions

1. Create the 5-email sequence in Loops as drafted, left inactive? Recommend: yes, score 8.4 of 10.
2. Keep the weekly update suppressed for 14 days? Recommend: yes, so activation is measured without interference.
