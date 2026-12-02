# Example: Sales asset for Fernwick

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Fernwick is an invented company: a service that creates a copy-on-write Postgres branch for every pull request, so CI runs against real data shapes. The competitor, Stackhaven, is also invented.

## Title block

# Battle card: Stackhaven

Audience: platform-lead · battle card · discovery to negotiation · 2026-11-20 · Owner: Imani Reyes (product marketing) · Quiver: artifact `Battle card: Stackhaven 2026-11-20`
Last verified: 2026-11-20. Changed since the previous version: Stackhaven moved branching from its Team plan to its Scale plan on their pricing page.

## 1. Brief

Reps hit Stackhaven in mid-market deals where the buyer already runs its production database on Stackhaven and asks why a second vendor is needed for CI. The card is for AEs in discovery and negotiation.

| Field | Value |
|---|---|
| Asset | Battle card |
| User | AE |
| Stage | Discovery to negotiation |
| Buyer | Platform engineering lead (technical buyer); VP Engineering signs |
| Motion | Inside sales; deals 18k to 60k a year; 5 to 7 week cycle |
| Source of the request | Imani, after three Q3 losses to Stackhaven |

## 2. The asset

**When you'll see them.** Teams of 40 to 200 engineers already on Stackhaven for production. Trigger: the platform lead was told by their Stackhaven rep that "branching is included".

**Why buyers consider them.** One vendor, one invoice, one login. In the buyer's words from research entry "Platform leads, Oct interviews": "I don't want another database vendor in the blast radius."

**Where they're strong.** Their branches are created from the production primary with no extra setup. Their support response is quick in the three transcripts we have.

**Where we win, and for whom.** Teams running more than 20 concurrent pull requests, where a Stackhaven branch bills as a full instance. Evidence: 6 of 9 closed-won deals against Stackhaven in the CRM export had 20 or more open pull requests at signup (source: CRM export, 2026-10-30, n = 9).

**Discovery questions.**
1. How many pull requests are open on a normal Tuesday?
2. What does a branch cost you per day on your current plan?
3. How long does CI wait for a database on a normal day?

**Top objections.**

| Objection | One-line response | Proof |
|---|---|---|
| "Branching is already in our Stackhaven plan." | "On their Scale plan, yes. Which plan are you on?" | Stackhaven pricing page, checked 2026-11-20 |
| "Another vendor means another security review." | "We have a completed SOC 2 report you can send to your reviewer this week." | `proofPoints`: SOC 2 Type II, report dated 2026-08-14 |
| "Our data can't leave our account." | "Fernwick runs in your cloud account; ask what their branches run on." | Fernwick docs, deployment page |

**When to walk away.** Fewer than 8 concurrent pull requests and no second database engine: Stackhaven's included branching is enough.

**Last verified.** 2026-11-20 by Imani Reyes.

## 3. Proof and sources

| Claim | Source | Date | Where a rep may use it |
|---|---|---|---|
| 6 of 9 wins had 20+ open PRs | CRM export, closed-won vs Stackhaven | 2026-10-30 | Calls and email; say "in our deals" |
| SOC 2 Type II | `proofPoints` | 2026-08-14 | Anywhere |
| Branching moved to Scale plan | Stackhaven pricing page | 2026-11-20 | Calls; offer to share the link |

Hypothesis with no evidence: "Teams switch because of CI wait time." Would be confirmed by three win interviews that name wait time as the first reason.

## 4. Where we lose

- Fewer than 8 concurrent pull requests, Stackhaven already the production database: the included plan covers it. Qualify out, and keep the contact.
- A requirement for a managed database in a region Fernwick does not support: Stackhaven, or the buyer's cloud provider's own service.

## 5. How to use it

1. Open with discovery question 1 before saying anything about Stackhaven.
2. If the buyer raises "already included", ask which plan, then show the pricing page.
3. Send the SOC 2 report only after the buyer names a security reviewer.
4. Log the objection and the outcome in the CRM loss or win reason.

## 6. Follow-ups

| Task | Owner | Due | Becomes |
|---|---|---|---|
| Interview three recent winners about first reasons for switching | Imani Reyes | 2026-12-04 | `save_research_entry` |
| Add "plan-dependent branching" to the objections field | Imani Reyes | 2026-12-01 | `propose_context_update` |

## Open decisions

1. Publish the Stackhaven pricing page link inside the card, or keep it as a rep-only reference. Recommend: rep-only, because the page changes without notice.
2. Skip a price comparison table. Recommend: skip, because the plans do not map one to one.
