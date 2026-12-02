# Example: Support insights report for Parcelkit

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Parcelkit is an invented transactional email API for developers. Support runs through one tool, with tickets from the dashboard form and from email. Figures are invented.

## Title block

# Support insights: all audiences

Period 30 Oct to 27 Nov 2026 · 212 tickets, all read · Support tool: connected helpdesk · Written 27 Nov 2026 · Owner: Kwame Asante, DevRel · Quiver: quiver.example/artifacts/si-0017

## 1. What the tickets say

1. How-to tickets are the largest category: 74 of 212 (35 percent). Three clusters hold 31 of them. Section 5.
2. Bugs resolve slowest: median resolution 3.4 days across 41 tickets, against 5 hours for how-to. Section 2.
3. 9 of 41 bug tickets describe 4 problems already in feedback records; 5 are new. Section 4.
4. Account tickets resolved at tier 1 in 38 of 38 cases, median first reply 2 hours. The current path works. Section 3.

## 2. Ticket mix

| Category | Tickets | Share | Median first reply | Median resolution | Reopened | Resolved at tier |
|---|---|---|---|---|---|---|
| how-to | 74 | 35% | 3 h | 5 h | 4 | 1 |
| bug | 41 | 19% | 6 h | 3.4 d | 7 | 2 |
| account | 38 | 18% | 2 h | 4 h | 1 | 1 |
| billing | 22 | 10% | 5 h | 1.2 d | 2 | 1 |
| feature request | 17 | 8% | 8 h | not available | not available | 2 |
| outage | 6 | 3% | 20 min | 2 h | 0 | 3 |
| security | 3 | 1% | 40 min | 1.5 d | 0 | 3 |
| other | 11 | 5% | 4 h | 1 d | 1 | 1 |

Resolution time is not available for feature requests: the tool leaves them open after the reply.

## 3. Proposed tiers

| Tier | Scope (categories) | Owner | Entry rule | Handoff rule | Observed median | Proposed target | Existing |
|---|---|---|---|---|---|---|---|
| 0 | Docs, error text, community answers | Docs owner (Esi Quaye) | Search and error links | Developer still asks after reading | n/a | n/a | None |
| 1 | how-to, account, billing, known bugs | Support (2 people) | All tickets | Cause unknown after first investigation | 3 h first reply | 6 h | "Reply in a day" |
| 2 | new bugs, feature requests, behaviour contradicting docs | Engineering rota | Handoff from tier 1 | Security or outage | 6 h first reply | 1 day | None |
| 3 | security, outage | Security owner (Ravi Menon), incident lead | Tags security or incident | n/a | 20 min (outage), 40 min (security), base 6 and 3 | no target proposed: base under 10 | None |

## 4. Feedback found in tickets

| Record | Title | Type | Support voices | Total voices | Created or merged | Ticket ids |
|---|---|---|---|---|---|---|
| RE-840 | Webhook signature check fails on retried deliveries | bug | 4 | 6 | merged | pk-48102, pk-48119, pk-48160, pk-48177 |
| RE-902 | No way to filter the activity log by API key | missing capability | 5 | 5 | created | pk-48121, pk-48133, pk-48150, pk-48188, pk-48201 |
| RE-903 | Bounce webhook has no event for deferred mail | missing capability | 2 | 2 | created | pk-48140, pk-48195 |

Two records meet the routing test (RE-840 and RE-902); `feedback-capture` offers them to engineering.

## 5. Deflection candidates

| # | Cluster | Distinct askers | Tickets | Stable answer | Answer in docs | Kind of fix | Owner | Output and date | Ceiling |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Verify the webhook signature in Node | 14 | 14 | 13 of 14 replies | Page exists; example uses a deprecated function | Correct the page | Esi Quaye | Corrected example, 4 Dec 2026 | 14 of 212 tickets |
| 2 | Domain verification stuck on "pending" | 9 | 9 | 8 of 9 | No page | Write the page | Esi Quaye | New page, 9 Dec 2026 | 9 of 212 |
| 3 | Why mail lands in spam on a new domain | 8 | 8 | 7 of 8 | Page exists; title does not match asks | Make it findable | Kwame Asante | Retitle and link from the dashboard warning, 4 Dec 2026 | 8 of 212 |
| 4 | API key shown only once | 6 | 6 | 6 of 6 | Page exists | Better as error text | Engineering, via feedback record | Record RE-910 | 6 of 212 |

Earlier fixes: the "rotate an API key" page was published on 3 Nov. Tickets on that cluster: 11 in the previous 28 days, 3 in this period.

## 6. Sensitive items

| Ticket id | Kind | Action for the security owner |
|---|---|---|
| pk-48166 | Live API key pasted in a ticket | Rotate the key; the ticket text is not copied |

## 7. Coverage

| Item | Count | Note |
|---|---|---|
| Tickets in period | 212 | |
| Tickets read | 212 | No sampling |
| Tickets with no category | 11 | Reported as other |
| Fields not available | 2 | Resolution time for feature requests; reopened for feature requests |
| Docs checked | 18 pages | Docs live in the docs repo, read through Quiver content |

## Open decisions

1. D1 | yes_no | Create these 4 tasks for docs and community? Recommend: yes, the three clusters with docs owners account for 31 tickets.
2. Should the proposed tier 1 target of 6 hours replace "reply in a day"? Recommend: yes; the observed median is 3 hours and the 75th percentile is 6.
