# Example: Ad creative set for Harrowgate

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Harrowgate is an invented company that sells log search for Kubernetes clusters.

## Title block

# Ad creative: Google responsive search ad, "kubernetes log search"

Audience: on-call-sre · 2026-04-02 · Owner: Priya Anand (demand gen) · Round: 1 (no ads running) · Quiver: artifact link added on save

## 1. Brief

| Item | Value | Source |
|---|---|---|
| Platform and format | Google Ads, responsive search ad, one ad group | Request |
| Offer | 14-day free trial, one-command Helm install | `positioningStatement`, pricing page |
| Audience and awareness | On-call SREs and platform engineers; solution-aware (already searching for log tooling) | `audiences.on-call-sre` |
| Proof available | Median query 1.8 seconds on 30 days of logs (internal benchmark, March 2026) | `proofPoints` |
| Words to avoid | seamless, supercharge | `wordsToAvoid` |
| Already tested | None. `learnings` is empty for this platform | `learnings` |

Grounding: 14 interview quotes and 6 G2 reviews were pulled from Quiver research. The quote "I grep pod by pod and lose the thread at 3am" (research entry on-call-interviews, quote 4) leads angle A.

## 2. Angles

| Angle | Motivation | Grounding source | Awareness | Test hypothesis |
|---|---|---|---|---|
| A. Pain point: on-call triage | Wants the failing pod found without opening each one | Interview quote 4 | Solution-aware | Angle A beats angle B on CTR in the "kubernetes log search" ad group by 15% or more |
| B. Retention fact | Wants last week's logs when a bug resurfaces | G2 review, "kept 30 days without extra cost" | Solution-aware | Angle B beats angle C on trial-start rate per click |
| C. Identity | Responds to being named as the user | Interview quotes 2 and 9 | Product-aware | Angle C trails A and B on CTR; kept as a control for tone |

Skipped: a price angle, because the pricing page numbers are under revision. A comparison angle against a named competitor, because no verified claim is in `proofPoints`.

## 3. Creative

**Angle: Pain point: on-call triage**

| # | Headline | Chars |
|---|---|---|
| 1 | Find the Failing Pod Fast | 25 |
| 2 | Search Every Pod at Once | 24 |
| 3 | Kubernetes Logs, One Query | 26 |
| 4 | Stop Grepping Pod by Pod | 24 |
| 5 | Query Cluster Logs in 2 Sec | 27 |

**Angle: Retention fact**

| # | Headline | Chars |
|---|---|---|
| 1 | 30 Days of Logs, Searchable | 27 |
| 2 | Median Query: 1.8 Seconds | 25 |
| 3 | Keep a Month of Pod Logs | 24 |
| 4 | Logs You Can Still Search | 25 |
| 5 | Search Logs From Last Week | 26 |

**Angle: Identity: on-call engineers**

| # | Headline | Chars |
|---|---|---|
| 1 | Built for On-Call Engineers | 27 |
| 2 | Logs for Platform Teams | 23 |
| 3 | For SREs Paged at 3am | 21 |
| 4 | Start a 14-Day Free Trial | 25 |
| 5 | Connect a Cluster in 1 Command | 30 |

Descriptions (90 characters maximum):

| # | Description | Chars |
|---|---|---|
| 1 | Query logs across every pod and namespace. Median result in 1.8 seconds. Free for 14 days. | 90 |
| 2 | Install with one Helm command. Search 30 days of pod logs from the first minute. | 80 |
| 3 | Filter by label, namespace or trace ID, then share the exact query with your team. | 82 |
| 4 | Start the 14-day trial. No sales call. Connect a cluster and search in minutes. | 79 |

Each headline reads on its own and in any pairing. Keyword headline: "Kubernetes Logs, One Query". Benefit headline: "Find the Failing Pod Fast". Call-to-action headlines: "Start a 14-Day Free Trial", "Connect a Cluster in 1 Command".

## 4. Spec check

| Check | Result |
|---|---|
| Headlines at or under 30 characters | 15 of 15 |
| Descriptions at or under 90 characters | 4 of 4 |
| Trimmed in this round | "Stop Grepping Each Pod by Hand Now" (34) became "Stop Grepping Pod by Pod" (24) |
| Em dashes, contrast reveals, negation lists | None found across the batch |
| Words to avoid | None found |

## 5. Test plan

| Test | Metric | Comparison | Expected direction | Read after |
|---|---|---|---|---|
| A against B | CTR | Same ad group, same week | A higher by 15% or more | 1,000 impressions per asset, then weekly |
| B against C | Trial starts per click | Landing-page conversion by UTM | B higher | 30 conversions per arm |

Retire a headline only after 1,000 impressions. Owner: Priya Anand.

## 6. Iteration log

Round 1, no prior data. The account has no running ads, so there are no top performers, winning patterns or retired angles to record.

## Open decisions

1. Pin "Start a 14-Day Free Trial" to position 3? Recommend: no, pinning reduces optimization and the call-to-action headlines already appear often.
2. Add the price angle once the pricing page numbers are final? Recommend: yes, as round 2.
