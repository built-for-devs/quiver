# Example: RFP answer bank for Cairnwell

> The answer bank artifact, output type `rfp-answer-bank`, that the answers in `example-cairnwell.md` were drafted from. Shown abridged; the saved bank holds every row. Match its specificity (an owner and dates on every confirmed row, every change traced to a confirmation), not its answers or numbers.

Cairnwell is an invented company: a secrets manager for application teams.

## Title block

# RFP answer bank: Cairnwell

Owner: Ines Duarte · 84 confirmed answers, 11 past review-by · Last changed 2026-11-28

## 1. Answers

| id | Question | Answer | Category | Confirmed by | Confirmed on | Review by | Evidence |
|---|---|---|---|---|---|---|---|
| AB-03 | Do you have a SOC 2 Type II report? | Yes. SOC 2 Type II, period ending 2026-06-30, shared under NDA. | security | Ines Duarte | 2026-07-20 | 2027-01-16 | SOC 2 Type II report, 2026-06-30 |
| AB-07 | Do you run external penetration tests? | Yes. An external firm tests the production service every year; the summary is shared under NDA. | security | Marcus Webb | 2026-05-20 | 2026-11-16 | Penetration-test summary, 2026-05-14 |
| AB-12 | Is customer data encrypted at rest? | Yes. All production datastores use AES-256 with keys held in a managed key service. | security | Ines Duarte | 2026-09-02 | 2027-03-01 | none |
| AB-31 | How long are backups retained? | 35 days. | engineering | Ines Duarte | 2026-03-10 | 2026-09-06 | none |
| AB-44 | Is production access reviewed? | Yes. Production access is reviewed every quarter by the security lead. | security | Ines Duarte | 2026-10-01 | 2027-03-30 | none |
| AB-52 | How are customers told about incidents? | Customers are notified by email within 72 hours of confirming an incident affecting their data. | security | Ines Duarte | 2026-08-12 | 2027-02-08 | none |
| AB-85 | Can data be pinned to a region? | [owner to supply] | engineering |  |  |  | none |

## 2. Change log

| Date | id | Change | Confirmed by | From |
|---|---|---|---|---|
| 2026-11-28 | AB-85 | added, awaiting confirmation | not yet | RFP answers: Dunmore Health Systems 2026-11-27, Q14 |
| 2026-10-01 | AB-44 | changed: review moved from half-yearly to quarterly | Ines Duarte | the person |
| 2026-09-02 | AB-12 | changed: key service named | Ines Duarte | RFP answers: Halden Labs 2026-08-30 |
| 2026-08-12 | AB-52 | confirmed | Ines Duarte | the person |
| 2026-08-05 | AB-52 | added, awaiting confirmation | not yet | RFP answers: Orrin Bank 2026-08-05, Q31 |
