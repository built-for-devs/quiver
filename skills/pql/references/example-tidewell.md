> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

# Example: PQL brief for Tidewell

Tidewell is an invented company: serverless GPU inference for machine-learning teams. The brief is a flag run with an existing rule.

## Title block

# PQL brief: ml-engineers-at-startups

2026-11-27 · Sales owner: Dana Whitlock · Rule pql-1 (validated) · Quiver: art_pql_0310

## 1. The rule

Window: 14 days. A PQL meets fit and at least two of the three usage signals.

| Signal | Family | Test | Threshold | Source of the threshold |
|---|---|---|---|---|
| Audience match | Fit | Company size band 10 to 200 engineers | In band | `audiences.ml-engineers-at-startups` |
| First deployment | Value | Milestone `endpoint_deployed` present | Present | Tracking plan art_trk_0201 |
| Three active users | Breadth | Distinct users active in the window | 3 or more | Test below |
| Quota pressure | Depth | Share of free GPU-hours used | 80 percent or more | Test below |

## 2. Evidence for the rule

Period: the 90 days to 2026-11-20. Accounts that reached First Value.

| Group | Accounts | Converted | Rate |
|---|---|---|---|
| Meet the rule | 38 | 17 | 44.7 percent |
| Do not meet the rule | 174 | 14 | 8.0 percent |

Lift is 5.6. Both groups exceed the minimum of 10 converted accounts Dana set.

## 3. This run

| Item | Count |
|---|---|
| Accounts read | 164 |
| Meet the rule | 2 |
| Near | 2 |
| Excluded: paying | 31 |
| Excluded: open deal | 3 |
| Excluded: recent contact | 4 |
| Excluded: declined | 1 |
| Excluded: single free-mail user | 22 |

61 accounts are excluded before the rule applies. Of the other 103, 2 meet the rule, 2 are near and 99 do not. Both that meet it are proposed.

## 4. Account briefs

**Orchard Freight**

| Field | Content |
|---|---|
| Account | Orchard Freight, CRM record acct_9021, 50 to 100 engineers |
| Roles active | 2 ML engineers, 1 platform engineer, 1 engineering manager |
| What they did | 12 deployments in 9 days from 4 users; 86 percent of the free GPU-hours used |
| Probably trying to do (inferred) | Move a batch scoring job to an always-on endpoint (inferred from repeated deployments of one model with rising request counts) |
| Why now | Usage tripled against the previous 14 days; the free quota runs out inside the window if the rate holds |
| Avoid | An open support ticket about cold-start latency, resolved 2026-11-18 |
| First conversation angle | "What would make you comfortable running this endpoint for paying traffic?" tied to the objection on cold starts |
| Evidence | https://crm.example.com/accounts/orchard-freight |
| Decision | D1 |

**Kiln Analytics**

| Field | Content |
|---|---|
| Account | Kiln Analytics, CRM record acct_9187, 10 to 50 engineers |
| Roles active | 3 ML engineers |
| What they did | 7 deployments in 12 days from 3 users; 61 percent of the free GPU-hours used |
| Probably trying to do (inferred) | Compare two model versions behind separate endpoints (inferred from paired deployments with the same prefix) |
| Why now | New third user joined in the last 6 days |
| Avoid | Credits grant active through 2026-12-31 |
| First conversation angle | "How are you deciding between the two versions?" |
| Evidence | https://crm.example.com/accounts/kiln-analytics |
| Decision | D2 |

## 5. Near misses

| Account | Missing signal | Current value | Threshold |
|---|---|---|---|
| acct_8830 | Breadth | 2 active users | 3 |
| acct_9040 | Depth | 71 percent of quota | 80 percent |

## 6. Rule record

| Outcome | Accounts |
|---|---|
| Handed over | 14 |
| Reached an opportunity | 8 |
| No response | 4 |
| Declined by sales | 2 |

Precision is 8 of 14 (57 percent), above the 40 percent level Dana set.

## 7. Coverage

- Adapters: analytics and crm, connected.
- Tracking plan art_trk_0201 read for the milestone definitions.
- Fit signal read from CRM size band; `artemis:enrich` profiles exist for 120 of 164 accounts.

## Open decisions

1. Raise the quota-pressure threshold from 80 to 70 percent? Recommend: no, acct_9040 is the only account it would add and has two users.
2. Does a credits grant count as an exclusion? Recommend: no, but the brief says it under "Avoid".
