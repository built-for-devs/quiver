# Example: Offer design for Vesper Deploy

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

One finished offer design, filled to `offer-design-template.md`, for an invented company: Vesper Deploy, a deployment platform for small engineering teams, priced at $149 per month for the Team plan.

## Title block

# Offer design: Team plan with done-for-you migration

Audience: platform-engineers · 2026-11-18 · Owner: Mara Lindqvist, product marketing · Business type: self-serve SaaS · Quiver artifact: "Offer design: Team plan with migration 2026-11-18"

## 1. The current offer

`pricing` handles the plan tiers; this design is the offer around the Team plan.

| Component | Current |
|---|---|
| Name | Team plan |
| Core deliverable | Deploys, previews and rollbacks for up to 15 engineers |
| Bonuses | None |
| Guarantee | 30-day refund, not shown on the pricing page |
| Scarcity or urgency | None |
| Price and payment structure | $149 per month, or $1,490 per year |
| Current conversion rate and source | 8 percent trial to paid, analytics, last 28 days |

## 2. The value equation

Lowest lever: effort and sacrifice.

| Lever | Score (1 to 10) | Evidence | Source |
|---|---|---|---|
| Dream outcome | 7 | "I want deploys to stop being a thing I think about" | Quote 6, interview with a lead of 9 engineers |
| Perceived likelihood of achievement | 6 | Four customer logos, no named results | Context, `proofPoints` |
| Time delay | 7 | First deploy takes about 20 minutes | Analytics, median time to first deploy |
| Effort and sacrifice | 3 | 11 of 14 lost trials cite moving pipelines and secrets from the old tool | Research entry "Lost trial calls, Q3" |

## 3. Anatomy audit

| Component | Present | Strength (weak, adequate, strong) | Gap |
|---|---|---|---|
| Core deliverable | Yes | Strong | None |
| Bonus stack | No | Weak | Nothing removes the move |
| Guarantee | Yes | Weak | Hidden, and it refunds money, not the work of moving |
| Scarcity or urgency | No | Weak | No reason to start this week |
| Name | Yes | Adequate | Describes the plan, not the outcome |
| Price and payment structure | Yes | Adequate | Annual saves 17 percent, stated |

Weakest: the guarantee and the missing bonus, which together leave the migration fear unanswered.

## 4. The change

Lever fixed: effort and sacrifice, because 11 of 14 lost trials name the move, and no discount is proposed.

| Component changed | Before | After | Cost to deliver | Why it moves the lever |
|---|---|---|---|---|
| Bonus | None | Done-for-you migration of up to 10 pipelines and the secrets | 2 engineers, 3 days per account | Removes the stated work of moving |
| Guarantee | 30-day refund, hidden | 30 days to work on your own pipelines or we finish the move at no cost, or refund | Refund exposure up to 6 times $149 per month | Covers the move, not only the money |
| Scarcity | None | Six migrations per month, the real capacity | None | Capacity is the true limit |

Wording: "Move your pipelines to Vesper with our engineers. We migrate up to 10 pipelines and your secrets in three working days. If they are not running within 30 days, we finish the move at no cost or refund the plan. We take six migrations a month."

## 5. Honesty check

| Element | Claim | True because (source) | Cost or risk if it fails | Banned-vocabulary check |
|---|---|---|---|---|
| Migration bonus | Three working days for up to 10 pipelines | Median of last 9 migrations done for design partners: 2.6 days | 36 engineer-days per month at full take | Pass |
| Guarantee | Finish the move or refund | Refund policy already exists | At 6 accounts per month, refund exposure is under $900 per month | Pass |
| Six per month | Capacity | Two engineers on a rotation, per Mara Lindqvist | None | Pass; no timer |

## 6. Projected lift and test

| Step | Relative lift | Rate after | Percentage points |
|---|---|---|---|
| Migration bonus | 15 percent | 9.2 percent | 1.2 |
| Guarantee on the move | 25 percent on that | 11.5 percent | 2.3 more |
| Combined | 1.15 times 1.25 = 1.4375 | 11.5 percent | 3.5 |

This is a scenario. The measured combined effect decides. Metric: trial to paid. Test the migration offer against the current page for the full trial cycle, designed with `ab-testing`.

## Open decisions

1. Approve the Team plan with migration, guarantee and six places per month as drafted for page copy and testing? Recommend: yes.
2. Cap migrations at six per month, or hire a third engineer for the rotation? Recommend: cap at six during the test.
