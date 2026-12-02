> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

# Example: Prospect scan for Wrenfield

Wrenfield is an invented company: a managed feature store for machine-learning teams. All companies named below are invented.

## Title block

# Prospect scan: ml-platform-engineers

2026-11-27 · Owner: Gideon Aldous (sales) · Score 25/30 · Quiver: art_psc_0455

## 1. Fit rules

| Rule type | Rule | Source field |
|---|---|---|
| Must have | Runs models in production | `audiences.ml-platform-engineers` |
| Must have | Engineering team of 20 to 500 | `audiences.ml-platform-engineers` |
| Must have | Python or Java serving stack | `icpDefinition` |
| Raises fit | Uses a competing feature store or builds its own | `competitiveLandscape` |
| Raises fit | Recent incident or hiring tied to training-serving mismatch | `switchingDynamics` |
| Disqualifier | Customer, partner, competitor, or on Gideon's do-not-contact list | The person's list |
| Disqualifier | Model serving is not in production | `audiences.ml-platform-engineers` |

## 2. Scan coverage

Recency window: 120 days, set by Gideon.

| Source | Queried | Candidates | Removed (excluded or in CRM) | Rejected (evidence rule) | Kept |
|---|---|---|---|---|---|
| Company careers pages | 64 | 22 | 5 | 15 | 2 |
| Company engineering blogs | 40 | 11 | 2 | 8 | 1 |
| Public GitHub, competitor SDK use | 1 query | 17 | 6 | 10 | 1 |

Treg is not connected. It would add job-post monitoring across all companies and funding news.

Four prospects are proposed. Each has signals from more than one source, so the Kept column counts the source that first surfaced it.

## 3. Prospects

| Rank | Company | Domain | Why it fits | Signal 1 (URL, date) | Signal 2 (URL, date) | Other signals | Public role to contact | Score | Decision |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Northfield Freight Systems | northfield-freight.example | Postmortem names training-serving skew in its pricing model | https://northfield-freight.example/engineering/skew-postmortem, 2026-10-14 | https://northfield-freight.example/careers/ml-platform, 2026-11-02 | None | Head of ML platform | 7/7 | D1 |
| 2 | Bellwether Data | bellwether-data.example | Talk describes rebuilding features by hand for each model | https://bellwether-data.example/talks/feature-rebuilds, 2026-09-30 | https://bellwether-data.example/careers/data-eng, 2026-10-21 | Uses a competitor SDK in a public repository | Director of data engineering | 6/7 | D2 |
| 3 | Pinecroft Lending | pinecroft-lending.example | Job post asks for ownership of "feature pipelines and online serving" | https://pinecroft-lending.example/careers/ml-eng, 2026-11-10 | https://pinecroft-lending.example/blog/credit-model-ops, 2026-08-29 | None | Not stated on site | 5/7 | D3 |
| 4 | Aldermoor Insurance Tech | aldermoor.example | Blog post on online features lagging batch features | https://aldermoor.example/engineering/online-lag, 2026-10-02 | https://aldermoor.example/careers/platform, 2026-11-19 | Funding announcement 2026-09-15 | Staff ML engineer | 5/7 | D4 |

## 4. Already in the CRM

| Domain | CRM stage | New signal | Suggested action |
|---|---|---|---|
| tessellate-labs.example | Prospect | Job post for feature store lead, 2026-11-15 | Task for Gideon: review the record |

## 5. Rejected

| Reason | Count | Example domain |
|---|---|---|
| One signal only | 15 | marshgate.example |
| Stack signal only, no problem signal | 11 | copperline.example |
| Newest signal older than 120 days | 7 | halvorsen-tech.example |
| Removed before the evidence check (customer, partner, competitor, do-not-contact) | 13 | featurekit.example |

## 6. Handling and coverage

- Kept: company name, domain, signal links with dates, one-sentence fit note, a public role when the company's site states it.
- Never kept: personal names, emails, social accounts.
- Regional rules on business contact data: flagged for counsel before any outreach.
- Adapters: crm and enrichment connected; Treg not connected.

## Open decisions

1. Extend the recency window to 180 days? Recommend: no, 6 rejects were stale and none had a second signal.
2. Add the competitor's published customer list as a source? Recommend: yes, one source with strength 1.
