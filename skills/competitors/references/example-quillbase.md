# Example: Comparison page for Quillbase

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Fictional workspace: Quillbase, a feature flag service for backend teams at Series A and B companies. Competitor: Flagpost, a hosted flag service.

## Title block

# You vs competitor: Quillbase vs Flagpost

Format: you vs competitor · Keyword: flagpost alternative · Path: /compare/flagpost · Audience: backend-leads · 2026-11-24 · Owner: Marisol Webb · Quiver: "Comparison page: Quillbase vs Flagpost 2026-11-24"

Meta title: Quillbase vs Flagpost: flags for backend teams
Meta description: How Quillbase and Flagpost differ on SDK support, pricing and migration, with sources and dates.

## 1. TL;DR

Flagpost has the larger SDK list and a mature dashboard for non-engineers. Its pricing page lists no audit log below Enterprise and charges per seat. Quillbase is built for backend teams that want flags evaluated locally, with an audit log on every plan and pricing by flag evaluations. Choose Flagpost if product managers toggle flags daily. Choose Quillbase if engineers own flags.

## 2. Who it's for

| Choose | If | Because | Source |
|---|---|---|---|
| Flagpost | non-engineers manage rollouts | its dashboard has approval flows | Flagpost docs, 2026-11-22 |
| Quillbase | engineers own flags and need local evaluation | SDKs evaluate in process; no network call per check | Quillbase docs |

## 2b. Why Quillbase

| Differentiator | What it means for this audience | Proof | Source |
|---|---|---|---|
| Local evaluation in every SDK | no network call on a hot path | p99 evaluation under 1 ms in the Go SDK benchmark | proofPoints, benchmark repo README |
| Audit log on every plan | change history without an Enterprise contract | listed on the Free and Team plans | Quillbase pricing page |

Flagpost is the better choice when a release manager approves every flag change.

## 3. Paragraph comparisons

**Evaluation.** Flagpost's docs describe a server round trip per evaluation with an optional cache. Quillbase SDKs hold rules in memory. For a service with strict latency limits this removes a network dependency. Bottom line: local evaluation matters when flags sit on a hot path.

**Rollout controls.** Flagpost has approval flows and scheduled changes. Quillbase has neither. Bottom line: teams with a release manager should weigh this first.

## 4. Feature comparison

| Capability | Flagpost | Quillbase | How we know |
|---|---|---|---|
| Approval flows | yes | no | Flagpost docs; Quillbase product |
| Audit log | not listed on pricing below Enterprise (as of 2026-11-22) | all plans | Flagpost pricing page |
| Go SDK | yes | yes | both docs |

The audit log row stays "not listed" unless the Flagpost docs or a trial confirm it.

## 5. Pricing comparison

| Tier | Flagpost price | Quillbase price | Included | Sample cost (12 engineers) | As of |
|---|---|---|---|---|---|
| Team | $30 per seat | $99 flat | Flagpost: 5 environments; Quillbase: 10 million evaluations | Flagpost $360 per month; Quillbase $99 | 2026-11-22 |
| Enterprise | no public price | no public price | contact sales | not stated | 2026-11-22 |

## 6. Migration

| Step | What happens | Time or effort | Source |
|---|---|---|---|
| Export flags | Flagpost JSON export imports with the Quillbase CLI | one command | Quillbase docs |
| Rebuild approvals | no equivalent; recreate in the team's PR process | team decision | Quillbase docs |

No switcher quote is in Quiver for this page; the section carries none.

## 7. Evidence table

| Claim | Page section | Source URL | Checked on | Status |
|---|---|---|---|---|
| $30 per seat on Team | 5 | flagpost.example/pricing | 2026-11-22 | observed |
| Server round trip per evaluation | 3 | flagpost.example/docs/evaluation | 2026-11-22 | observed |
| Audit log below Enterprise | 4 | flagpost.example/pricing | 2026-11-22 | not observed; hypothesis |

## 8. Competitor data

Flagpost: positioning "flags for every team"; audience product and engineering; tiers Free, Team, Enterprise; strengths dashboard, approvals; weaknesses per-seat pricing, evaluation latency per docs; best for mixed teams; not ideal for latency-bound services. Each line carries source and date in the saved data artifact.

## 9. Page set plan

| Page | Format | Target keyword | Search volume | Priority | Internal links to |
|---|---|---|---|---|---|
| /compare/flagpost | you vs | flagpost alternative | not collected (`treg` not connected) | 1 | /pricing, /docs/migrate |
| /compare/flagpost-alternatives | plural | flagpost alternatives | not collected | 2 | /compare/flagpost |

## 10. FAQ and CTA

Does Quillbase import Flagpost flags? Yes, through the CLI export import described in section 6. Does Quillbase have approval flows? No. CTA: "Import your Flagpost flags".

## 10b. Monetization

Not applicable: Quillbase publishes this page about its own product, so it carries no affiliate links.

## Open decisions

1. Confirm in a trial that Flagpost lacks an audit log below Enterprise before the row changes from "not listed". Recommend: yes, task opened for Marisol Webb.
2. Hand this page to `content-publish` as drafted? Recommend: yes once decision 1 is answered; skipped option: publishing with a cross in the audit log row, because only the pricing page was checked.
