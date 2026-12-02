# Example: Churn prevention plan for Wrenlight

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Wrenlight is an invented company that sells hosted backups for Postgres, billed monthly on cards, self-serve.

## Title block

# Churn prevention plan: Wrenlight Backups

Audience: backend-engineers · 2026-10-06 · Owner: Ibrahim Cole (lifecycle marketing) · Modes: cancel flow, dunning · Billing: Stripe · Quiver: artifact link added on save

## 1. Churn situation

| Measure | Value | Source | Date range |
|---|---|---|---|
| Active subscribers | 1,850 | Billing export | At start of month |
| Average MRR per customer | $64 | Billing export | Same month |
| Monthly churn rate | 3.4% (63 customers) | Billing export | Same month |
| Voluntary churn | 38 customers (60%) | Billing export | Same month |
| Involuntary churn | 25 customers (40%) | Billing export | Same month |
| Cancel reasons, 112 cancels | Not using 33, too expensive 31, missing feature 17, switched to a competitor 14, technical problem 11, other 6 | Exit survey on the cancel page | Last 90 days |
| Current cancel flow | Instant cancel, no survey in the product; a one-question email goes out after cancel | Product review | Not applicable |
| Current dunning | Stripe default retries, no custom emails | Stripe settings | Not applicable |
| Activation metric | First restore test completed | Context, `learnings` | Not applicable |

Act first on involuntary churn: 25 customers a month are lost to failed payments with no email sent. The cancel flow comes second.

## 2. Cancel flow

| Step | Screen | Content | Branch |
|---|---|---|---|
| 1 | Reason | "What is the main reason you are leaving?" with the six reasons and a free-text field | Each reason leads to step 2 |
| 2 | Offer | One offer chosen by the reason; a plain "Continue to cancel" link beside it | Accept goes to step 4; decline goes to step 3 |
| 3 | Confirmation | What is deleted, when backups stop, the export link | Cancel completes in this step |
| 4 | Saved | What changed and the next billing date | Ends |

Cancellation stays two clicks from the billing page. The copy is direct: "Your backups stop on 2026-11-01. Export them first."

## 3. Save offers

| Reason | Share | Offer | Rule for showing it | Ceiling | Guardrail metric |
|---|---|---|---|---|---|
| Not using | 29% | Pause for 1 or 2 months, backups kept | Show when no restore test ran in 30 days | 2 months | Reactivation rate |
| Too expensive | 28% | Move to the Solo plan, or 20% off for 3 months | Show Solo to accounts under 100 GB; the discount to others | 20% | Retention 90 days after the offer ends |
| Missing feature | 15% | Route to the feature request board with a reply from product | Always | None | Support load |
| Switched to a competitor | 12% | Ask which; offer a call with an engineer | Always | None | Calls booked |
| Technical problem | 10% | Open a priority support ticket before cancel completes | Always | None | Ticket resolution time |
| Other | 5% | No offer | Not applicable | None | Not applicable |

Skipped: a 50% discount, because deep discounts train customers to cancel and return for a deal. A pause beyond 2 months, because long pauses rarely reactivate.

## 4. Proactive retention

Not in scope for this plan. The activation metric is tracked, but usage events per account are not exported, so thresholds cannot be set. Request: the `analytics` adapter, and a weekly usage export by account.

## 5. Involuntary churn

| Decline type | Retry rule | Customer action |
|---|---|---|
| Soft decline (insufficient funds, timeout) | Retry 4 times over 8 days, at different weekdays | None before the third failure |
| Hard decline (card closed or reported) | No retry | Email asks for a new card |
| Authentication required | No retry | Email links to the payment page |

Pre-dunning: card expiry alerts at 30, 15 and 7 days; a backup payment method prompt at signup.

| Email | Timing | Purpose | Subject line | Call to action |
|---|---|---|---|---|
| 1 | Day of failure | Tell them, with the amount and the plan | "Your Wrenlight payment did not go through" | Update card |
| 2 | Day 3 | Reminder, backups still running | "Backups are running; the card on file needs an update" | Update card |
| 3 | Day 7 | State the grace period end | "Backups pause on day 14 if the card is not updated" | Update card |
| 4 | Day 12 | Final notice, export link | "Two days left before backups pause" | Update card |

Grace period: 14 days, then backups pause and data is kept for 30 days.

## 6. Measurement and tests

| Metric | Formula | Baseline | Target | Basis for target |
|---|---|---|---|---|
| Dunning recovery rate | Recovered / failed payments | 8 of 25 (32%) | 50% to 60% | Method benchmark range |
| Cancel flow save rate | Saved / cancel sessions | Not applicable, no flow | 25% to 35% | Method benchmark range |
| Offer acceptance rate | Accepted / shown | Not applicable | 15% to 25% | Method benchmark range |

| Test | Hypothesis | Metric | Sample needed | Owner |
|---|---|---|---|---|
| Discount 20% against 30% | The higher discount saves more without a worse 90-day retention | Save rate, then retention | Per `ab-testing`, about 1,400 cancel sessions per arm | Dana Whitcombe |

Targets are benchmark ranges, not forecasts.

## Open decisions

1. Offer the Solo plan to accounts under 100 GB only? Recommend: yes, larger accounts would downgrade out of the plan they need.
2. Send dunning email 4 from the founder's address? Recommend: no, the billing address keeps replies in the billing queue.
