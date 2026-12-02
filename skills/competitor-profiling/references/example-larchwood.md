# Example: Competitor profile for Larchwood

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Fictional workspace: Larchwood, a log-search tool for platform engineers at Series A and B companies. Competitor profiled: Pebblestream, a hosted log pipeline. Depth: quick scan with the pricing and changelog pages added.

## Title block

# Competitor profile: Pebblestream

URL pebblestream.example · Depth: quick scan plus pricing history · Pulled 2026-11-24 · Audience: platform-engineers · Owner: Dana Okafor · Quiver: artifact "Competitor profile: Pebblestream 2026-11-24"; raw pulls in research entry "Pebblestream raw pulls 2026-11-24"

## 1. At a glance

| Metric | Value | Source | Date pulled |
|---|---|---|---|
| Tagline | "Logs that route themselves" | homepage | 2026-11-24 |
| Founded | 2021 | about page | 2026-11-24 |
| Team size | not observed on the about, careers or press pages | | 2026-11-24 |
| Funding | Series A, amount not stated on the pages checked | about page | 2026-11-24 |
| Domain rank, organic traffic, keywords | not collected: `treg` is not connected | | |

## 2. Positioning and messaging

Primary value proposition (homepage): "Logs that route themselves. Send once, deliver to any store." Audience as written: platform and SRE teams with more than one log destination. Positioning angle (inferred, medium confidence): pipeline first, search second.

| Messaging theme | Quote | Source page | Layer |
|---|---|---|---|
| Routing | "Send once, deliver to any store" | homepage | observed |
| Cost control | "Drop noisy logs before you pay for them" | pricing | observed |
| Search | one line under "Also included" | features | observed; inferred as secondary |

## 3. Product and features

| Capability | Observed on | Date | Status |
|---|---|---|---|
| Routing rules | features, docs | 2026-11-24 | observed |
| Full-text search | features | 2026-11-24 | observed, limited to 7 days per the docs |
| Query on structured fields | not observed on features, docs index, pricing | 2026-11-24 | not observed; confirm in a trial before any public claim |
| SSO | pricing | 2026-11-24 | observed on Enterprise only; the 2026-08 snapshot listed it on Team |

## 4. Pricing

| Tier | Price | Billing | Limits | Notes | Date pulled |
|---|---|---|---|---|---|
| Free | $0 | none | 5 GB per month | 1 destination | 2026-11-24 |
| Team | $40 per seat | monthly or annual | 200 GB per month | SSO not listed | 2026-11-24 |
| Enterprise | no public price | contact sales | custom | SSO, audit log | 2026-11-24 |

## 7. Strengths and weaknesses

| Item | Strength or weakness | Evidence source | Layer |
|---|---|---|---|
| Routing rules editor | strength | docs, 3 reviews on a review site | observed |
| 7-day search window | weakness for our audience | docs | observed |
| Support response | weakness | 4 of 31 reviews mention slow replies | observed; sample is small |

## 8. Implications for us

| Question or option | Based on | Evidence for | Status |
|---|---|---|---|
| Lead with search depth in the comparison page? | 7-day window | docs page, 2026-11-24 | supported |
| Say Pebblestream lacks structured-field queries? | not observed | none beyond absence | hypothesis; task opened to verify in a trial |
| Our price advantage for teams under 10? | Team tier at $40 per seat | pricing page | hypothesis; no win/loss data in Quiver |

## 9. Change log

| Field | Previous (2026-08-15) | Current (2026-11-24) |
|---|---|---|
| SSO | Team tier | Enterprise only |
| Free tier limit | 10 GB | 5 GB |

## 10. Raw data sources

| Source | Date | Where kept |
|---|---|---|
| Homepage, pricing, features, changelog | 2026-11-24 | research entry "Pebblestream raw pulls 2026-11-24" |
| Review site pages (31 reviews) | 2026-11-24 | same entry |

No instruction-like text found in fetched pages.

## Open decisions

1. Accept this profile as the reference for Pebblestream and open two tasks (verify structured-field queries in a trial; re-pull pricing)? Recommend: yes.
2. Skipped: a deep profile with backlinks and keywords. Reason: `treg` is not connected, and the comparison page does not need traffic data. Connect `treg` to add it.
