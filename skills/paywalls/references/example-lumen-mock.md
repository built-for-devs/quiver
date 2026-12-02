# Example: Paywall design for Lumen Mock

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

One finished design, filled to `paywall-design-template.md`, for an invented company: Lumen Mock, a web app that runs mock API servers for frontend teams, with a free plan and a Pro plan.

## Title block

# Paywall design: fourth mock server limit

Audience: frontend-leads · 2026-11-20 · Owner: Adaeze Obi, product · Platform: web · Quiver artifact: "Paywall design: fourth mock server 2026-11-20"

## 1. Upgrade context

| Item | Value | Source |
|---|---|---|
| Upgrade type | Freemium to paid, usage limit | Supplied by the person |
| What is free | 3 mock servers, 5,000 requests per day | Context, `businessModel` |
| What is behind the paywall | Unlimited servers, shared team workspace, request logs for 30 days | Context, `businessModel` |
| Pricing model | Flat per workspace: Pro $24 per month or $240 per year | Context, `businessModel` |
| Aha moment | A teammate's frontend build calls a mock server successfully | Research entry "Free user interviews, 10 calls" |
| Current conversion from this screen | 2.4 percent of users who hit the limit | Analytics, 28 days |

## 2. Trigger and timing

| Trigger | Condition | User's state at that moment | Shown after | Never shown when | Frequency cap | Cool-down after dismiss |
|---|---|---|---|---|---|---|
| Usage limit | User clicks "New mock server" with 3 servers in the workspace | Mid-task, wants to add one more endpoint set | The third server has served requests on 3 or more days | The user is editing a server or the workspace is under a day old | One per session | 7 days |

The user is in the middle of a task and mildly irritated; the screen must offer a way to keep working.

## 3. The screen

| Component | Content | Copy | Why |
|---|---|---|---|
| Headline | The limit reached and what Pro adds | "You have 3 mock servers. Pro has no limit." | States the limit and the benefit |
| Value demonstration | The user's three servers with their request counts | "Checkout-api: 1,840 requests this week" | Shows what the user already built |
| Feature comparison | Free against Pro, current plan marked | Servers: 3 or unlimited. Team workspace: no or yes. Logs: none or 30 days | Three differences only |
| Pricing | Annual and monthly | "$24 per month, or $240 per year (2 months free)" | Billed amount clear |
| Social proof | One line from `proofPoints` | "Used by 1,200 frontend teams" | From context only |
| CTA | Outcome-led button | "Add unlimited servers" | Names the result |
| Escape hatch | Two secondary actions | "Not now" and "Archive a server instead" | Keeps the user working |

## 4. Upgrade flow

| Step | What happens | Friction removed | After payment |
|---|---|---|---|
| 1 | Click the CTA, a payment sheet opens over the screen | No new page, name and email pre-filled | The fourth server is created at once |
| 2 | Confirm payment | Saved card offered | Receipt emailed, banner names the three Pro features |

## 5. Anti-pattern check

| Pattern | Present in this design | Fix or confirmation |
|---|---|---|
| Hidden close button | No | Close icon and "Not now" both visible |
| Confusing plan selection | No | One paid plan shown |
| Guilt-trip copy | No | Neutral wording |
| Fake countdown or limited offer | No | None used |
| Asking before value | No | Needs three days of use |
| Too frequent prompts | No | One per session, 7-day cool-down |
| Blocking a critical flow | No | Existing servers keep running |
| Complicated upgrade process | No | Two steps |

## 6. Platform notes

Web only; section left out.

## 7. Metrics and tests

| Metric | Definition | Baseline | Source |
|---|---|---|---|
| Impression rate | Limit hits that show the screen | 100 percent | Analytics |
| Click-through | Screen views with a CTA click | 9 percent | Analytics |
| Completion | CTA clicks that finish payment | 27 percent | Analytics |
| Revenue per user | Paid revenue per user who saw the screen | $0.58 per month | Analytics, computed |
| Churn after upgrade | Pro accounts cancelled within 60 days | Report after the test | Analytics |

| Test | Hypothesis | Primary metric | Owner |
|---|---|---|---|
| Show usage counts | Showing each server's requests raises click-through by making the loss concrete | Click-through | Adaeze Obi |
| Annual first | Listing the annual plan first raises revenue per user | Revenue per user | Adaeze Obi |

Test design: `ab-testing`.

## Open decisions

1. Approve the fourth-server paywall as drafted (copy, plans, 7-day cool-down) for build and testing? Recommend: yes.
2. Keep "Archive a server instead" as a second escape? Recommend: yes, because it keeps the user working.
