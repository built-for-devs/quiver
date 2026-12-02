# Example: Battlecards for Stackgrid

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Stackgrid is an invented company: infrastructure drift detection for Terraform and Pulumi, with pull request checks. Competitors are invented too. One full card is shown; further cards use the same sections.

## Title block

# Battlecards: Driftwatch

Audience: platform-engineers · 2026-06-04 · Owner: Joel Amari (sales lead) · Oldest intel: 2026-03-02 · Quiver: artifacts/156

## 1. Overview

Two of the three competitors get cards. The third has no buyer evidence.

| Competitor | Comes up in | Our stance | Buyer evidence | Intel date | Card |
|---|---|---|---|---|---|
| Driftwatch | 6 of 14 win-loss notes | contest | R-41, R-44, R-47, R-50, R-52, R-53 | 2026-03-02 (stale) | yes |
| Scheduled `plan` job in CI | 5 of 14 | win | R-41, R-45, R-46, R-49, R-51 | not applicable | yes, same sections as Driftwatch; not shown in this example |
| PlanGuard | 0 of 14 | avoid | none | 2026-05-12 | no, no buyer evidence |

## Card: Driftwatch

## 2. Snapshot

Driftwatch is a hosted drift scanner for Terraform state, bought by platform teams that want a dashboard. It does not run checks on pull requests.

| Fact | Value | Source | Date |
|---|---|---|---|
| Category | Drift scanning, hosted | driftwatch.example/product | 2026-03-02 |
| Who buys | Platform and infrastructure leads | R-44, R-47 | 2026-04-11 |
| Pricing as published | Per managed resource, tiers listed | driftwatch.example/pricing | 2026-03-02 |
| Pulumi support | unknown | none | |
| Pull request checks | Not listed on the product page | driftwatch.example/product | 2026-03-02 |

## 3. Where we win

| Buyer situation | Why we win | Proof | How to show it |
|---|---|---|---|
| The buyer wants drift caught before merge | Stackgrid runs on the pull request; Driftwatch scans after apply | P-2 | Demo step 3: open a PR that changes a tagged resource |
| The buyer has more than 5,000 resources | Pricing is per repository, not per resource | pricing page, both vendors | Side by side on the pricing worksheet |
| The buyer uses Pulumi and Terraform | Stackgrid supports both | P-1 | Docs page "Supported providers" |

## 4. Where we don't win

| Buyer situation | Why they win | Response type | What to say or do | Evidence |
|---|---|---|---|---|
| The buyer wants a dashboard for non-engineers | Driftwatch's dashboard is the main product | concede | "Our reports are for engineers. If your auditors need a dashboard, Driftwatch is built for that." | R-47 |
| The buyer has under 200 resources and no pull request process | Per-resource pricing is cheaper at that size | disqualify | Point them to the free scheduled plan guide | R-53 |

## 5. Lines to use

| If they say | You say | Proof |
|---|---|---|
| "Driftwatch already scans our state." | It scans after apply. We flag the change on the pull request, before it merges. | P-2 |
| "Your pricing is unclear." | Per repository, flat. Here is the worksheet with both vendors' public prices. | pricing pages |
| "We only need a dashboard." | Then Driftwatch fits. If you also want checks on pull requests, we cover that. | R-47 |

## 6. Traps and landmines

| Question to ask | What a buyer would answer | The fact behind it | Source |
|---|---|---|---|
| "When do you find out about a change made outside Terraform?" | "At the next scan." | Driftwatch scans on a schedule; Stackgrid checks on every pull request | driftwatch.example/docs, P-2 |
| "How many resources will you manage in a year?" | A number above 5,000 | Per-resource pricing grows with count | pricing pages |

| What they will say about us | Response | Proof |
|---|---|---|
| "Stackgrid is new." | The detection method is published and the benchmark is public; ask for the same from any vendor. | P-1 |

## 7. Qualifying questions and disqualifiers

- "Do pull requests go through review before apply?" Yes signals fit.
- "Who reads the drift report?" Engineers signals fit; auditors only signals Driftwatch.
- Disqualify: no pull request process (anti-persona "ops-only teams", R-53).

## 8. Switching from them

Moving from Driftwatch means pointing Stackgrid at the same state backends, which takes about an afternoon in R-50. The buyer keeps their history in Driftwatch for the contract term. What makes them switch anyway: a drift incident they could have caught at merge (R-44, R-52).

- Leaves: the dashboard.
- Costs: running both for the contract term.
- Migration guide: not written; task assigned.

## 9. Sources and freshness

Intel from 2026-03-02 is more than 90 days old. Pricing and Pulumi support need a refresh.

| Source | Type | Date | Used in |
|---|---|---|---|
| driftwatch.example/pricing | competitor page | 2026-03-02 | 2, 3, 6 |
| R-47 | research entry | 2026-04-11 | 2, 4, 5 |
| P-2 | proof point | 2026-05-20 | 3, 5, 6 |

## Open decisions

1. Release these battlecards for Driftwatch to the sales team as drafted? Recommend: yes, after the stale-intel refresh is decided.
2. Refresh intel on Driftwatch with a competitor scan? Recommend: yes, owner Joel Amari.
