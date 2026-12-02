# Example: Pricing recommendation for Tracewell

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

One finished deliverable, filled to the template, for a fully invented company. Tracewell sells distributed tracing for backend teams.

## Title block

# Pricing recommendation: restructure from per-seat to per-span-volume

Audience: backend-lead · 2026-11-27 · Owner: Marit Solheim (product) · Quiver: artifact link on save · Score 8.6/10 · page teardown: in scope

## 1. Situation and constraints

Tracewell is self-serve below $500 a month and sales-assisted above it. The goal is revenue growth without raising churn. Customers say a per-seat price punishes teams that share one login.

| Fact | Value | Source |
|---|---|---|
| Current plans | Team $29 per seat, Business $59 per seat | pricing page, 2026-11-26 |
| Trial to paid conversion | 6.1% | analytics adapter, 2026-11-20 |
| Average seats at paid | 3.2 | CRM export, 2026-11-20 |
| Monthly logo churn | 2.8% | analytics adapter, 2026-11-20 |
| Price feedback | 11 of 40 interviews mention shared logins | research entry "Q3 interviews" |

## 2. Evidence

| Competitor or alternative | Plans and prices | Value metric | Source and date |
|---|---|---|---|
| Spanhawk | $0 to 1M spans, $99 per 10M | Spans | competitor profile, 2026-11-12 |
| Threadlight | $45 per host | Hosts | competitor profile, 2026-11-12 |
| Self-hosted OpenTelemetry | Infrastructure cost | None | interviews |

| Research | Method | Sample | Finding | Research entry |
|---|---|---|---|---|
| Q3 interviews | Interviews | 40 backend leads | 11 name shared logins; 9 name span volume as the cost they track | Q3 interviews |
| Willingness to pay | None | none | Not run | none |

No willingness-to-pay research exists. The cheapest study that would settle the span-price question is a four-question Van Westendorp survey to the 600 active trial users.

## 3. Value metric

The metric is monthly ingested spans. Customers already watch it, it grows with the traffic the product protects, and the dashboard shows it.

| Candidate metric | Scales with value | Easy to predict | Easy to measure | Verdict |
|---|---|---|---|---|
| Seats | No | Yes | Yes | Rejected: encourages shared logins |
| Hosts | Partly | Yes | Yes | Rejected: serverless customers have none |
| Spans | Yes | Partly | Yes | Chosen, with a cap and alerts |

## 4. Tier structure

| Tier | Who it is for | Price (monthly, annual) | Limits | Features that define the tier | Upgrade trigger |
|---|---|---|---|---|---|
| Free | Solo developers | $0 | 5M spans, 7-day retention | Core tracing | Retention or volume |
| Team | Teams of 2 to 15 | $149, $1,490 | 50M spans, 30-day retention | Alerts | Volume or SSO |
| Scale | Platform teams | $599, $5,990 | 250M spans, 90-day retention | SSO, audit log | Volume or compliance |
| Enterprise | Regulated buyers | Custom | Negotiated | Private deployment | Contract |

Annual billing is two months free.

## 5. Price points and the basis for each

| Price | Basis | Alternative considered | Why not |
|---|---|---|---|
| $149 Team | Accounts currently pay about $93 (3.2 seats x $29); Spanhawk's 50M-span equivalent is $495, so $149 sits at 30% of that anchor | $99 | Raises revenue per account by 6% and leaves the competitor anchor unused |
| $599 Scale | Business accounts average 6 seats x $59 = $354; the step is priced to be a stretch | $399 | No evidence of demand at that price; a first price to learn from |

## 6. Pricing page teardown

Paste test: asked "what are the plans and prices", the assistant returned the Team and Business seat prices correctly and missed the annual discount.

| # | Dimension | Verdict | Note |
|---|---|---|---|
| 1 | Value-prop clarity | Partial | Headline names features, not the outcome |
| 2 | Plan differentiation | Partial | Limits are in a tooltip |
| 3 | Cognitive load | Pass | Two tiers |
| 4 | Trust signals | Gap | No customer logos near the buttons |
| 5 | Pricing psychology | Partial | No recommended tier |
| 6 | Transparency | Pass | Prices shown; overage rate missing |
| 7 | Machine-readable pricing | Pass | Prices are in HTML |
| 8 | FAQ and objection coverage | Gap | No FAQ |
| 9 | Per-tier depth in text | Partial | Retention stated only on the Business card |
| 10 | Structured data | Gap | No Offer markup |

Fixes by impact over effort: (1) add Offer markup, handed to `schema`; (2) state limits in words under each tier, handed to `copywriting`. Highest-leverage fix: state span limits and retention in text.

## 7. Rollout and tests

1. New signups see the new plans on 2026-12-15.
2. Existing accounts keep seat pricing for 12 months, then choose a plan; accounts that would pay more get the lower of the two for the first 6 months.
3. Email goes to each account 30 days before its date, written by Marit.

| Test or signal | Metric | Expected range and basis | Sample needed | Owner |
|---|---|---|---|---|
| New plans for new signups | Trial to paid | 5.5% to 7.0%, current 6.1% | 4,000 trials | Marit |
| Downside | Monthly logo churn | Above 3.5% pauses the migration of existing accounts | all accounts | Marit |

## Open decisions

1. Run the Van Westendorp survey before the Team price is final? Recommend yes, to 600 active trial users.
2. Grandfather existing accounts for 12 months or 6? Recommend 12.
