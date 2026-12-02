# Example: Psychology recommendations for Sidecar Auth

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

One finished set, filled to `psychology-recommendations-template.md`, for an invented company: Sidecar Auth, an authentication library with a hosted tier for web app teams.

## Title block

# Psychology recommendations: choose the Team plan on the pricing page

Audience: web-leads · 2026-11-17 · Owner: Joon Park, growth · Quiver: artifact "Psychology recommendations: Team plan 2026-11-17"

## 1. Behavior and barrier

| Question | Answer | Source |
|---|---|---|
| Behavior to influence | Visitors on the pricing page choosing the Team plan at $79 per month | Supplied by the person |
| What the customer believes before meeting the marketing | "Auth is a library, I can self-host it for free" | Research entry "Developer interviews, 9 calls", quote 4 |
| Journey stage | Decision | Supplied by the person |
| What prevents the action | 71 percent of pricing visitors who reach checkout choose Starter at $29; Team shows as an add-on cost, not a replacement for work | Analytics, 28 days |
| Tested with real customers? Result | A renamed plan label in July moved nothing | Performance log, 2026-07 |

## 2. Models that apply

| Model | Category | Why it applies here | Evidence | What it predicts |
|---|---|---|---|---|
| Price Relativity / Good-Better-Best | Pricing | Three plans are shown side by side with no reference | Analytics, plan clicks | Buyers compare plans, not the product against self-hosting |
| Anchoring Effect | Influencing behavior | The first number seen is $29 | Page layout | A higher first number lifts the middle choice |
| Mental Accounting (Pricing) | Pricing | $79 reads as a new line item | Quote 4 | Reframing against the cost of maintaining the library lowers resistance |
| Loss Aversion | Influencing behavior | Starter lacks single sign-on and audit logs, which buyers need at their first enterprise deal | Research entry, deal notes | Naming what Starter lacks moves some buyers up |

## 3. Applications

### Anchoring Effect: plan order

| Where | Current | Change | Copy or design detail |
|---|---|---|---|
| Pricing page plan row | Starter, Team, Business left to right | Business first, at $249 | "Business $249 per month" in the first card; Team labeled "Most teams start here" only if the plan data supports it |

Metric: share of checkout starts on Team.

### Mental Accounting: the cost of self-hosting

| Where | Current | Change | Copy or design detail |
|---|---|---|---|
| Team card subline | "$79 per month" | Add a line beneath | "Compare: the hours your team spends patching and rotating keys" with a link to the maintenance checklist |

Metric: Team plan click-through.

### Loss Aversion: what Starter leaves out

| Where | Current | Change | Copy or design detail |
|---|---|---|---|
| Starter card | Feature list of what is included | Add "Not included: single sign-on, audit logs" | Plain text, no warning color |

Metric: Team plan click-through from the Starter card.

## 4. Ethics check

| Application | Claim is true (source) | Customer can say no easily | Could it mislead? | Verdict (keep, change, drop) |
|---|---|---|---|---|
| Plan order | Prices are the real list prices | Yes | No | Keep |
| "Most teams start here" label | Only true if 50 percent or more of new accounts pick Team; 29 percent do | Yes | Yes, as written | Drop |
| Self-hosting cost line | Hours are customer-reported in interviews; wording says "the hours your team spends", with no number | Yes | No | Keep |
| Not-included line | Matches the plan feature table | Yes | No | Keep |

## 5. Test plan

| Application | Hypothesis | Primary metric | Where it runs | Owner |
|---|---|---|---|---|
| Plan order | Showing Business first raises the share choosing Team through anchoring | Team share of checkout starts | Pricing page | Joon Park |
| Self-hosting cost line | Reframing $79 against maintenance work lowers resistance through mental accounting | Team click-through | Team card | Joon Park |
| Not-included line | Naming gaps in Starter moves buyers up through loss aversion | Team click-through from Starter | Starter card | Joon Park |

Design and run each test with `ab-testing`.

## Open decisions

1. Which application should Sidecar Auth test first for the Team plan? Options: plan order, self-hosting cost line, not-included line. Recommend: the self-hosting cost line, because it rests on a customer quote and changes one line.
2. Drop the "Most teams start here" label? Recommend: yes, because the data does not support it.
