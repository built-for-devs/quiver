# Example: Referral program plan for Mockstream

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

One finished deliverable, filled to the template, for a fully invented company. Mockstream is an API mocking service for frontend and QA teams.

## Title block

# Referral program plan: team-invite referral

Program type: customer referral · Audience: frontend-lead · 2026-11-27 · Owner: Sade Okonkwo (growth) · Quiver: artifact link on save · Score 8.1/10 · Reward budget $60 per referred customer

## 1. Program type and starting point

A customer referral program, not an affiliate program. Mockstream is bought bottom-up: a developer tries it, then tells the next team over. Affiliate was skipped because the audience is reached through colleagues, not through creators, and the average plan ($49 a month) does not support a commission large enough to recruit partners. A review program was skipped as a separate effort; it is covered by one line in section 6.

| Question | Answer | Evidence |
|---|---|---|
| Is the product shareable? | Yes: a mock server URL is shared inside a team to run tests | Research entry "Team onboarding" |
| Network effects? | Weak: more teammates raise value inside one account only | Analytics adapter, seats per account |
| Do customers talk about it already? | 14 of 40 interviewed mention telling a colleague | Research entry "Q3 interviews" |
| Existing program, rate, past incentives | None; $10 credit tested by email in March, 0.4% referred anyone | `learnings` entry, 2026-03 |

Virality is not engineered first: the invite already exists as a team feature, so the plan attaches the reward to it.

## 2. Unit economics

| Input | Value | Source |
|---|---|---|
| Customer lifetime revenue | $1,180 | analytics adapter, cohort 2025 |
| Gross margin | 72% | finance, stated by Sade |
| Lifetime gross profit | $850 | calculated |
| Target total CAC | $250 | stated by Sade |
| Other acquisition costs per customer | $190 | analytics adapter, paid and content |
| Budget left for rewards per referred customer | $60 | $250 minus $190 |

The reward ceiling is $60 per referred customer. A reward above $60 triggers a redesign.

## 3. Referral loop

| Step | Design | Placement | Friction removed | Evidence |
|---|---|---|---|---|
| Trigger moment | The first time a mock passes a teammate's test run | In-app toast after the run | No form to find the link | Interview 22 |
| Share action | Invite by email or copy a link to the workspace | Toast and settings | One click to copy | Analytics, invite clicks |
| Referred convert | Referred team starts on a prefilled workspace with the same mocks | Landing page | No blank state | Research entry "Team onboarding" |
| Reward | $30 credit to the referrer and $30 to the new team after the new team's first paid month | Billing | Applied automatically | Unit economics |

## 4. Incentive and rules

| Item | Rule |
|---|---|
| Reward to referrer | $30 account credit |
| Reward to referred | $30 account credit |
| Eligibility | Active paid customers; the referred team is a new workspace with a different company domain |
| Attribution priority | Link click inside 30 days; the last referral link wins over a coupon |
| Hold period and payout | Credit applies after the first paid month and a 14-day refund window |
| Fraud and self-referral | Same domain, same card or same IP address block the credit; reviewed by Sade monthly |
| Platform rules that apply | Not in scope; no review reward is offered |

## 5. Measurement

| Metric | Definition | Baseline | Source | Target and basis |
|---|---|---|---|---|
| Participation rate | Customers who sent an invite or shared a link in 30 days | 3.1% | analytics adapter | 6% to 9%, based on the toast reaching all active users |
| Referral conversion rate | Referred teams that start a paid plan | unmeasured | none | Set after 60 days of data |
| Share of new customers from referral | | 2% | CRM, source field | 8% |
| Rewards paid | Credits issued per month | 0 | billing | Stays under $60 per referred customer |

## 6. Launch checklist and emails

| Step | Owner | Done when |
|---|---|---|
| Build toast and referral link | Frontend engineer | Link works in staging |
| Tracking and attribution | Sade | Click to paid conversion is queryable |
| Terms | Legal | Terms linked from the toast |
| Support brief | Support lead | Macros published |

Launch email (draft, not sent). Subject: "Give a teammate $30, get $30". Body: "When a teammate's tests pass against a Mockstream mock, share the workspace. If their team starts a paid plan, you each get $30 in credit. Your link is in settings." Nurture email on day 30 asks who else tests against the same API.

## Open decisions

1. Offer a $30 and $30 split or $60 to the referrer only? Recommend the split; the referred team is the one that must convert.
2. Add a review request at the same trigger? Recommend no: one ask per email.
