# Example: Marketplace listings for Kestrel CI

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Kestrel CI is an invented hosted build runner for monorepos. All marketplaces below are invented.

## Title block

# Marketplace listings: Kestrel CI

Audience: platform-engineers · 2026-11-24 · Owner: Ines Varga · Quiver: artifact "Marketplace listings: Kestrel CI 2026-11-24"

## 1. Where to be listed

Evidence: six research entries mention finding runners through the Runbook Exchange; two mention Orbit Extensions; one mentions the Cloudhaven marketplace. Competitor records show Bolt Runner on the Runbook Exchange and Orbit Extensions.

| Marketplace | Presence | Fit | Effort | Discovery | Sum | Evidence | Recommendation |
|---|---|---|---|---|---|---|---|
| Runbook Exchange | 5 | 5 | 3 | 4 | 17 | research entries 14, 19, 22, 27, 31, 33; Bolt Runner listed | list |
| Orbit Extensions | 3 | 4 | 4 | 3 | 14 | entries 19, 31; Bolt Runner listed | list |
| Cloudhaven marketplace | 1 | 4 | 1 | 4 | 10 | entry 27 only; Ines reports a security questionnaire and revenue share | skip |

### Skipped
- Cloudhaven marketplace: one mention in research and the highest effort. Recommend revisiting only if a customer asks for it by name.

## 2. Facts sheet

| Field | Value | Source |
|---|---|---|
| Name | Kestrel CI | context |
| One-line description | Run monorepo builds only for the packages a commit touches. | `positioningStatement` |
| Category | CI runner | `productCategory` |
| Pricing line | Free for public repos; Team from the pricing page | pricing page, checked by Ines |
| Supported platforms | Linux and macOS runners | docs |
| Allowed claims | 1. Builds run per affected package. 2. Median cache restore 4 seconds on the Pinecrest case study. | `proofPoints` 2 and 5 |

## 3. Listings

### Runbook Exchange

| Field | Text | Count and limit | Status |
|---|---|---|---|
| Title | Kestrel CI: builds for the packages you changed | 47/60 | fits |
| Short description | Run monorepo builds only for the packages a commit touches, with cached restores. | 82/140 | fits |
| Long description | Your monorepo rebuilds everything on every commit. Kestrel CI works out which packages a commit touches and runs only those builds. Cache restores take a median of 4 seconds in the Pinecrest case study. Set up takes one config file and works with the monorepo layouts the docs list. | 52 words; limit not given | unconfirmed |
| Tags | monorepo, ci, build-cache | 3 | limit not given |
| Pricing text | Free for public repos. Team plan on the pricing page. | | fits |

| Screen | State shown | Caption |
|---|---|---|
| Run summary | three packages built, two skipped | Only affected packages build |
| Cache panel | restore time per run | Cache restores per run |

### Orbit Extensions
Same facts sheet. Fields not drafted: Ines has not pasted the form requirements. Recommend: paste them and rerun.

## 4. Existing listings

None.

## 5. Submission plan

| Marketplace | Submitter | Needed before submitting | Review path as given | Unknown |
|---|---|---|---|---|
| Runbook Exchange | Ines Varga | verified domain, two screenshots, support URL | review by the Exchange team, per Ines | review length, tag limit |
| Orbit Extensions | Ines Varga | form requirements | not given | everything |

## Open decisions

1. Paste the Orbit Extensions requirements so the listing can be drafted. Recommend: yes.
2. The Pinecrest median is quoted in the long description. Confirm the case study allows use on third-party listings. Recommend: ask Pinecrest's contact.
