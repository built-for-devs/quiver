# Example: Competitor data for Flagpost

> The competitor data artifact, output type `competitor-data`, saved in the same run as the page in `example-quillbase.md`. Match its specificity (a source and date on every fact, absences held as "not listed"), not its tiers, ratings or numbers.

Fictional workspace: Quillbase, a feature flag service for backend teams at Series A and B companies. Competitor: Flagpost, a hosted flag service.

## Title block

# Competitor data: Flagpost

Website: flagpost.example · Last verified 2026-11-22 · Owner: Marisol Webb · Read by: /compare/flagpost, /compare/flagpost-alternatives

## 1. Positioning

Tagline: "Flags for every team" (flagpost.example, 2026-11-22). Primary use case: feature rollouts managed by product and engineering together. Audience: product managers and engineers at mid-size SaaS companies (flagpost.example/customers, 2026-11-22). Market position: hosted, dashboard-led, per-seat pricing.

## 2. Pricing

| Tier | Price | Model | Limits | Source | As of |
|---|---|---|---|---|---|
| Free | $0 | per seat | 2 seats, 1 environment | flagpost.example/pricing | 2026-11-22 |
| Team | $30 per seat per month | per seat | 5 environments | flagpost.example/pricing | 2026-11-22 |
| Enterprise | no public price | contract | contact sales | flagpost.example/pricing | 2026-11-22 |

## 3. Features

| Capability | Rating or status | How we know | Checked on |
|---|---|---|---|
| Approval flows | yes | flagpost.example/docs/approvals | 2026-11-22 |
| Scheduled changes | yes | flagpost.example/docs/schedules | 2026-11-22 |
| Local evaluation | no; server round trip per evaluation with an optional cache | flagpost.example/docs/evaluation | 2026-11-22 |
| Audit log below Enterprise | not listed (as of 2026-11-22) | pricing page only; task open to confirm in a trial | 2026-11-22 |
| Go SDK | yes | flagpost.example/docs/sdks | 2026-11-22 |

## 4. Strengths and weaknesses

Strengths:
- Dashboard non-engineers use daily, with approval flows (docs, 2026-11-22).
- Larger SDK list: 14 languages (flagpost.example/docs/sdks, 2026-11-22).
- Scheduled flag changes (docs, 2026-11-22).

Weaknesses:
- Per-seat pricing grows with team size (pricing page, 2026-11-22).
- A network call per evaluation unless the cache is on (docs, 2026-11-22).
- Audit log not listed below Enterprise (pricing page only, 2026-11-22).

## 5. Fit

Best for: mixed teams where product managers toggle flags and a release manager approves changes. Not ideal for: latency-bound services that evaluate flags on a hot path. Common complaints: seat costs as engineering grows (review site thread reviews.example/flagpost/412, 2026-10-30).

## 6. Migration notes

Flagpost exports flags and segments as JSON (flagpost.example/docs/export, 2026-11-22). The Quillbase CLI imports that file in one command (Quillbase docs). Approval flows do not carry over: there is no equivalent, so teams move approvals into their PR process.
