# Example: RevOps spec for Shipdock

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

One finished deliverable, filled to the template, for a fully invented company. Shipdock sells feature flag management to engineering teams, with self-serve plans and a sales-assisted tier above them.

## Title block

# RevOps spec: lead lifecycle, scoring and routing

Motion: hybrid · CRM: HubSpot · Audience: eng-manager · 2026-11-27 · Owner: Camille Duarte (revenue operations) · Quiver: artifact link on save · Score 8.3/10 · documents: all five

## 1. Current state and goals

Leads come from product sign-ups, content downloads and a demo form. Sales works demo requests but ignores most sign-ups, and marketing counts all of them as MQLs. The goal is to agree on one MQL definition and reach 5 minutes to first contact for demo requests.

| Fact | Value | Source |
|---|---|---|
| ACV range | $6,000 to $40,000 | CRM, closed-won last 12 months |
| Sales cycle | 38 days median | CRM |
| Leads per month | 1,900 | analytics adapter, 2026-10 |
| Current MQL definition | Any sign-up with a work email | stated, not read |
| MQL to SQL rate | 7% | CRM, 2026-10 |
| Speed-to-lead on demo requests | 3 hours median | CRM activity timestamps |

## 2. Lifecycle stage document

| Stage | Entry criteria | Exit criteria | Owner | SLA |
|---|---|---|---|---|
| Lead | Contact with a work email | Fit score 20 or more | Marketing | none |
| MQL | Fit 20 or more and engagement 30 or more, or a demo request | Sales accepts or rejects | Marketing | Alert on creation |
| SQL | Rep confirms need and a user count over 10 | Opportunity created or recycled | SDR | First contact in 4 business hours; decision in 48 |
| Opportunity | Budget and timeline confirmed | Closed-won or closed-lost | AE | Next step booked in 3 days |
| Customer | Closed-won | Renews, expands or churns | CS | Onboarding call in 5 days |

Recycled MQLs carry one reason code: not a fit, no budget, no need, no response. Outbound contacts are not covered; the sales team has no outbound motion.

## 3. Scoring specification

| Type | Attribute or behavior | Points | Evidence it predicts outcome |
|---|---|---|---|
| Fit | 50 to 500 employees | +15 | 71% of closed-won in last 12 months |
| Fit | Engineering or platform title | +10 | 64% of closed-won |
| Engagement | Visited pricing twice in 14 days | +20 | 3.1x win rate versus no visit |
| Engagement | Created a flag in the product | +25 | 2.4x win rate |
| Negative | Personal email or student domain | -30 | 0 wins in 410 |

MQL threshold: 50 points, set where the holdout (leads created 2026-01 to 2026-06, scored using only data known at creation) found 82% recall of won deals at a workload of 310 MQLs a month; 40 points raised workload to 520 for 4 more wins. Points halve after 60 days without activity.

## 4. Routing rules document

1. Demo request: assign to the on-call SDR; if no first touch in 15 minutes, to the next SDR.
2. MQL from an existing account: assign to the account owner.
3. MQL from a new account with 200 or more employees: assign to an AE; otherwise to the SDR queue by round robin.
4. Enrichment arrives after assignment: keep the assignment unless the account owner field changes.

| Condition | Assign to | Fallback | Max wait | Existing-owner rule |
|---|---|---|---|---|
| Demo request | On-call SDR | Next SDR | 15 min | Owner is notified, not replaced |
| Account has an owner | Owner | SDR manager if owner is on leave | 4 business hours | Keeps the lead |
| New account, 200 or more employees | AE pool | SDR queue | 4 business hours | n/a |

Speed-to-lead target: 5 minutes median on demo requests.

## 5. Pipeline configuration

| Pipeline stage | Entry criteria | Required fields | Exit criteria | Max days in stage | Automation trigger |
|---|---|---|---|---|---|
| Discovery | SQL accepted | Use case (rep), team size (enrichment) | Pain and budget confirmed | 10 | Task to book next call |
| Evaluation | Trial or proof of concept started | Decision maker (rep), close date (rep) | Pricing sent | 21 | Alert at day 14 |
| Negotiation | Pricing sent | Discount reason (rep) | Signed or lost | 14 | Deal desk review above 15% discount |

Deal desk applies above $25,000 ACV or a discount over 15%, approved by Camille.

## 6. Metrics dashboard spec

| Metric | Definition | Data source | Target and basis | Audience |
|---|---|---|---|---|
| Speed-to-lead | Minutes from demo request to first touch | CRM activity | 5 minutes; current median is 180 | Operational |
| MQL to SQL rate | SQLs created over MQLs, by creation month | CRM | 15%, set from holdout precision | Management |
| Pipeline coverage | Open pipeline over quota | CRM | 3x, based on 33% win rate | Executive |

## Open decisions

1. Stop counting self-serve sign-ups as MQLs unless they score 50? Recommend yes; it removes 1,500 leads a month from sales' view.
2. Give AEs the 200-employee threshold or 100? Recommend 200; revisit when the holdout shows otherwise.
