# Example: Product marketing context for Kilnworks

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

One finished deliverable, filled to the template, for a fully invented company. Kilnworks sells a build cache service that cuts continuous integration time for engineering teams.

## Title block

# Product marketing context: Kilnworks

2026-11-27 · Owner: Ines Varga (founder) · Quiver: artifact link on save · Base context version 3 · Score 8.4/10 · 9 proposals

## 1. Product overview

| Field | Proposed value | Current value | Evidence |
|---|---|---|---|
| `positioningStatement` | For staff engineers who own CI, Kilnworks is a shared build cache that stops teams rebuilding what has not changed. Unlike running your own cache server, it needs no tuning. | "A faster CI platform" | Interview 7, 9, 12 |
| `productCategory` | Build cache | CI tooling | Search queries in Search Console |
| `businessModel` | Usage-based, per cached gigabyte | Subscription | Pricing page, 2026-11-20 |

## 2. Audience and personas

| Audience slug | Who they are | Measured on | Fears | Their words | Buying role |
|---|---|---|---|---|---|
| ci-owner | Staff engineer who owns CI for 20 to 200 developers | Median pipeline minutes | A cache that serves stale artifacts | "our pipeline is the slowest part of the day" | Champion |
| eng-director | Director of engineering | Cloud spend per developer | A tool that adds an on-call burden | "we pay for the same compute twice" | Decision maker |

## 3. Problem and pain

Teams rebuild unchanged code on every push because the cache they run is flaky or absent. Owners spend a few hours a week keeping it alive.

| What it costs them | Measure | Source |
|---|---|---|
| Developer waiting time | 14 minutes median per pipeline | Customer interviews, stated |
| Cache upkeep | 3 hours per week | Interview 9, stated |

## 4. Competitive landscape and differentiation

| Alternative | Type | How it falls short | Why customers still pick it |
|---|---|---|---|
| Self-hosted cache server | Direct | Needs tuning and has no access control | It is free and already running |
| CI vendor's built-in cache | Secondary | Per-repository, no sharing across repos | It is one fewer vendor |
| Doing nothing | Indirect | Pipelines stay slow | No switching cost |

Differentiators: cross-repository sharing (proof: case study with Brindle Labs, median pipeline 14 to 6 minutes); content-addressed integrity checks (claim, unproven: no audited result yet).

## 5. Objections and switching dynamics

| Objection | Anti-persona it comes from | Answer | Evidence |
|---|---|---|---|
| "What if it serves a stale artifact?" | Staff engineer burned by a past cache | Entries are keyed by input hash; a mismatch is a miss | Design doc, interview 12 |

| Force | What it is | Evidence |
|---|---|---|
| Push | Pipelines over 12 minutes | Interviews 7, 9 |
| Pull | Cross-repository sharing | Brindle Labs case study |
| Habit | The existing cache server works most days | Interview 9 |
| Anxiety | Sending source-derived artifacts to a vendor | Interview 12 |

Not a fit: teams under 10 developers with pipelines under 5 minutes.

## 6. Customer language and voice

| Voice attribute | Means | Does not mean | Example line from real copy |
|---|---|---|---|
| Plain | Short sentences, numbers | Casual or jokey | "Your pipeline rebuilt 41 files that did not change." |
| Exact | Names the thing | Hedged | "The cache key is a hash of the inputs." |

Verbatim: "our pipeline is the slowest part of the day" (interview 7). Words to use: pipeline, cache hit. Words to avoid: "blazing fast" (no one can verify it).

## 7. Proof points

| Claim | Evidence | Source and date | Where it may be used |
|---|---|---|---|
| Median pipeline fell from 14 to 6 minutes | Customer-reported | Brindle Labs case study, 2026-10-02 | Site, sales, email |

## 8. Goals

Business goal: 40 paying teams. Conversion action: connect a repository. Current metric: 11 teams connected, from the analytics adapter on 2026-11-24.

## 9. Learnings

| Learning | Evidence | Applies to | Status |
|---|---|---|---|
| Showing the cache hit count in the first run beats a feature tour | Test B, 1,900 visitors per arm, +18% connects | Onboarding, site | active |

## 10. Proposals

| Field group | Change | Rationale | Evidence link | Decision |
|---|---|---|---|---|
| Positioning | Replace | Interviews 7, 9, 12 describe the cache, not a CI platform | research entries | D1 |
| Objections | Add one | Stale artifacts raised in 2 of 3 interviews | interview 12 | D2 |
| Proof | Add one | Case study approved for use 2026-10-02 | case study | D3 |

## Open decisions

1. Keep "build cache" as the category or test "CI accelerator"? Recommend keep; 41 of the last 60 search queries say "cache".
2. Publish the Brindle Labs number on the pricing page? Recommend yes; permission is recorded.
