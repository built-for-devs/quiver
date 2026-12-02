# Example: Experiment record for Quartzline

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Quartzline is an invented feature-flag SDK for mobile teams.

## Title block

# Experiment: pricing page leads with the SDK install command

Audience: mobile-leads · status: read out · owner: Imani Reyes · 2026-10-05 to 2026-11-16 · Quiver: artifact "Experiment: install command first 2026-10-05"

## 1. Hypothesis

Changing the pricing page hero from the plan table to the one-line install command for mobile leads will move free-plan signups per pricing-page visitor from 4.0% by at least 1.0 point, because 4 of 6 interviews in research entries r_31 to r_36 say they "install first and look at pricing second", and the 3 sales calls in r_40 asked for the install step before price.

## 2. Variants and set-up

| Variant | What it is | Traffic share | Where recorded | Builder |
|---|---|---|---|---|
| Control | Plan table in the hero, install command below the fold | 50% | PostHog event `signup_free_started`, property `page=/pricing` | Imani Reyes |
| B | `npm install @quartzline/sdk` in a code block as the hero, plan table directly under it | 50% | same event | Imani Reyes |

## 3. Measures

| Role | Measure | Slug | Baseline | Usual range | Minimum effect |
|---|---|---|---|---|---|
| Primary | Free-plan signups per pricing-page visitor | `pricing_signup_rate` | 4.0% | 3.6% to 4.4% | +1.0 point |
| Guardrail | Paid-plan checkout starts per visitor | `pricing_checkout_rate` | 1.2% | 1.0% to 1.4% | must not fall below 1.0% |

Exploratory: scroll depth, docs clicks from the page.

## 4. Sample and duration

n = 16 * 0.04 * 0.96 / 0.01^2 = 6,144 per variant. About 2,200 pricing-page visitors a week, 1,100 per variant, gives 5.6 weeks; rounded to 6 weeks.

| Per-variant sample | Weekly eligible traffic | Weeks | Planned start | Planned end |
|---|---|---|---|---|
| 6,144 | 2,200 | 6 | 2026-10-05 | 2026-11-15 |

## 5. Decision rule

- Ship B if the 95% interval on the lift in `pricing_signup_rate` is above zero and `pricing_checkout_rate` stays at or above 1.0%.
- Keep control if the interval is below +1.0 point and contains zero, or the guardrail falls below 1.0%.
- Inconclusive otherwise.

## 6. Result

| Variant | Sample | Events | Rate | Lift vs control | 95% interval | p-value |
|---|---|---|---|---|---|---|
| Control | 6,200 | 250 | 4.03% | n/a | n/a | n/a |
| B | 6,190 | 301 | 4.86% | +0.83 points | +0.10 to +1.56 points | 0.025 |

Guardrail: checkout starts 1.18% control, 1.21% B, above the 1.0% limit. Sample ratio 50.04%, within 1 point. Run reached the planned sample.

Exploratory: B visitors clicked through to docs 31% more often; labelled exploratory, no call made.

## 7. Call and next step

Call: ship. The interval is above zero and the guardrail held. The lower end of the interval (+0.10 points) is under the +1.0 point minimum effect, so the lift is real but may be smaller than planned.

Proposed to context: `learnings` add "Pricing page with install command first lifted free signups by 0.83 points (95% interval 0.10 to 1.56), experiment link". Task for Imani Reyes: ship B to all traffic and watch `pricing_signup_rate` for four weeks against its usual range.

## Open decisions

1. Roll out B to all mobile-lead traffic? Recommend: yes.
2. Run a follow-up with a larger change, since the lower bound is under the minimum effect? Recommend: no; the first measure to watch is the post-rollout rate.
