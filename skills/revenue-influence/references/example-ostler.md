# Example: Revenue influence for Ostler

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Ostler is an invented secrets manager for platform teams. Competitor Vaultline is invented.

## Title block

# Revenue influence: 2026-08-26 to 2026-11-23

Models: first touch, last touch, any touch · coverage threshold 50% · currency USD · 2026-11-24 · Quiver: artifact "Revenue influence: 2026-08-26 to 2026-11-23"

## 1. Scope and coverage

| Measure | Count | Share |
|---|---|---|
| Opportunities created | 58 | 100% |
| With a recorded source | 41 | 70.7% |
| With a contact matched by email | 44 | 75.9% |
| Matched by domain only | 6 | 10.3% |

Matched coverage is 75.9%, above the 50% threshold.

## 2. Content to pipeline

| Content | Type | Contacts | Opportunities, any touch | Pipeline, any touch | Won, any touch | First-touch opportunities | Last-touch opportunities |
|---|---|---|---|---|---|---|---|
| Ostler vs Vaultline | comparison | 61 | 14 | $412,000 | $96,000 | 5 | 7 |
| Rotating secrets without downtime | blog_post | 47 | 11 | $301,000 | $54,000 | 6 | 2 |
| Quickstart: CI integration | doc | 88 | 17 | $505,000 | $120,000 | 3 | 4 |
| Security overview | doc | 33 | 9 | $268,000 | $72,000 | 0 | 3 |

Rows overlap; do not add them. Pages with no content record: 12 pages in `/docs/reference`, grouped as "docs reference", touching 9 opportunities.

## 3. Channels

| Source and medium | Opportunities | Pipeline | Won |
|---|---|---|---|
| organic search | 15 | $410,000 | $88,000 |
| community | 9 | $222,000 | $41,000 |
| referral | 6 | $190,000 | $63,000 |
| direct | 7 | $150,000 | $29,000 |
| email | 4 | $96,000 | $0 |
| no source recorded | 17 | $316,000 | $55,000 |

Rows sum to 58 opportunities.

## 4. Feedback to revenue

| Shipped item | Ship date | Records | Accounts asked | Matched in CRM | Open opportunities at ship | Pipeline at ship | Won since | Lost since |
|---|---|---|---|---|---|---|---|---|
| SCIM provisioning | 2026-09-30 | 6 | 5 | 5 | 2 | $180,000 | 1 ($64,000) | 1 |
| Audit log export | 2026-10-21 | 4 | 4 | 3 | 1 | $72,000 | 0 | 0 |

Lost deals in `Win-loss: lost` research entries that name SCIM: 2 (research entries 31 and 38). Figures show association with the accounts that asked, not cause.

## 5. Gaps and limits

- 17 opportunities (29.3%) have no recorded source. Setting the CRM source field as required closes it; `revops` can define the rule.
- 6 opportunities matched by domain only; email capture on the docs signup would match them.
- Median creation-to-close for won deals is 61 days, so opportunities created in the last 61 days are mostly open.
- 12 docs reference pages have no content record; `content-strategy` can register them.

## Open decisions

1. Make the CRM source field required. Recommend: yes; owner Lena Haldorsen.
2. Register the 12 reference pages as content records. Recommend: yes.
