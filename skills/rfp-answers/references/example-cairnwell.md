# Example: RFP answers for Cairnwell

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Cairnwell is an invented company: a secrets manager for application teams. The buyer is Dunmore Health Systems, an invented hospital software group.

## Title block

# RFP answers: Dunmore Health Systems

Document: Vendor security assessment v3, 64 questions · Due 2026-12-04 · Submitter: Ines Duarte · 2026-11-27 · Quiver: artifact ra-0058

## 1. Status summary

| Status | Count | Questions |
|---|---|---|
| ready | 47 | Q1 to Q13, Q16 to Q21, Q23 to Q40, Q42 to Q46 (abridged) |
| draft | 6 | Q9, Q24, Q33, Q50, Q51, Q60 |
| stale | 3 | Q22, Q35, Q49 |
| gap | 6 | Q14, Q15, Q41, Q47, Q58, Q62 |
| not applicable | 2 | Q55, Q56 |

Recommendation: no. Q14, Q15 and Q41 ask about data residency and key custody, which are control questions with no confirmed answer.

## 2. Answers

| Q | Section | Question | Answer | Status | Source | Owner |
|---|---|---|---|---|---|---|
| 12 | Encryption | Is customer data encrypted at rest? | Yes. All production datastores use AES-256 with keys held in a managed key service. | ready | AB-12 | Ines Duarte |
| 14 | Residency | Can data be pinned to a region? | [owner to supply] | gap | none | Marcus Webb |
| 22 | Backups | How long are backups retained? | 35 days. | stale | AB-31 | Ines Duarte |
| 29 | Access | Is access reviewed? | Yes. Production access is reviewed every quarter by the security lead. | ready | AB-44 | Ines Duarte |
| 33 | Incidents | Describe your incident notification process. | Customers are notified by email within 72 hours of confirming an incident affecting their data. The incident runbook names the owner for each step. | draft | AB-52 (partial) | Ines Duarte |
| 41 | Keys | Can the customer hold their own keys? | [owner to supply] | gap | none | Marcus Webb |
| 55 | Hardware | List on-premises hardware certifications. | Not applicable. Cairnwell is delivered as a hosted service. | not applicable | none | none |

Remaining rows follow in the saved artifact in the buyer's order.

## 3. Evidence and attachments

| Q | Document asked for | Bank entry | Date | NDA first | Provided by |
|---|---|---|---|---|---|
| 8 | SOC 2 Type II report | AB-03 | period ending 2026-06-30 | yes | Ines Duarte |
| 19 | Penetration-test summary | AB-07 | 2026-05-14 | yes | Marcus Webb |
| 26 | Business-continuity policy | none | none | not known | gap: task cw-318 |

## 4. Gaps and tasks

| Owner | Category | Questions | Due | Task link |
|---|---|---|---|---|
| Marcus Webb | engineering | Q14, Q15, Q41, Q47 | 2026-12-01 | task cw-318 |
| Ines Duarte | security | Q22, Q35, Q49 (re-confirm), Q58, Q62 | 2026-12-01 | task cw-319 |

## 5. Consistency notes

| Item | Answer A | Answer B or trust-page line | Owner to decide |
|---|---|---|---|
| Backup retention | Q22: 35 days | trust page: 30 days | Ines Duarte |
| Subprocessors | Q37: 7 | trust page lists 6 | Ines Duarte |

## 6. Answer bank updates

| Proposed id | Question | Answer | Category | Owner to confirm |
|---|---|---|---|---|
| AB-88 | Incident notification time | Customers are notified within 72 hours of confirming an incident affecting their data. | security | Ines Duarte |
| AB-89 | Customer-held keys | to be supplied with Q41 | engineering | Marcus Webb |

## Open decisions

1. Send the answers with six gaps and three stale control answers? Recommend: no; hold the answers and send them after Marcus Webb and Ines Duarte close tasks cw-318 and cw-319 on 2026-12-01.
2. Which backup retention is right, 35 or 30 days? Recommend: Ines Duarte decides, then the bank and the trust page are updated together.
