# Example: Proposal for Granite Ledger

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Granite Ledger is an invented company: a hosted audit-log API for regulated software. The prospect is Orrin Insurance, an invented insurer.

## Title block

# Proposal: Orrin Insurance

Signatory: Dolores Achebe, VP Engineering · Owner: Hamid Rao · Valid to 2026-12-31 · 2026-11-27 · Quiver: artifact pr-0044

## 1. Summary

Orrin's compliance team told us that answering a regulator request for one claim takes about two days because they stitch exports from four systems by hand. This proposal covers a six-week pilot that routes audit events from the claims system into Granite Ledger and gives the compliance team a one-step export per claim. The pilot is priced at 18,000 euros fixed. It starts on 2027-01-11, subject to acceptance by 2026-12-31.

## 2. What we heard

| Fact | Source tag | Used in section |
|---|---|---|
| A regulator request for one claim takes about two days | call 2026-11-19: Jun Okeke | 1, 3 |
| Audit data sits in four systems; exports are stitched by hand | call 2026-11-19: Jun Okeke | 1, 4 |
| The claims system is the first integration | deal deck dd-0071, slide 3 | 4 |
| Dolores Achebe signs; security review by Pavel Hruska | told by Hamid Rao | title, 9 |

## 3. Success criteria

| Criterion | Measure | Baseline | Target | Who measures | Status |
|---|---|---|---|---|---|
| Time to produce an audit trail for one claim | working hours from request to complete export | about 16 (Jun Okeke) | to agree | Orrin compliance | to agree by 2026-12-18 |
| Claims-system events captured | share of audit event types flowing to Granite Ledger | 0 of 23 | 23 of 23 | Granite Ledger event report | agreed |

## 4. Scope

**In scope.** (1) Event ingestion from the claims system for the 23 audit event types Jun Okeke listed; accepted when the event report shows all 23 flowing (milestone 2). (2) One-step export of an audit trail per claim as CSV and PDF; accepted when compliance produces three real claim trails (milestone 3). (3) Access for up to 10 Orrin users with single sign-on (milestone 1).

**Out of scope.** The other three source systems (a second pilot would cover them). Data migration of historical audit records before the start date. Custom report layouts.

**Assumptions.**

| Assumption | What changes if wrong | Owner |
|---|---|---|
| Orrin's claims system can emit events by webhook | the ingestion milestone moves; price is re-quoted | Pavel Hruska |
| Orrin provides a test environment by 2027-01-11 | the start moves day for day | Jun Okeke |

## 5. Plan

| Milestone | Delivered | Owner (ours) | Owner (theirs) | Date | They provide |
|---|---|---|---|---|---|
| 1. Access | tenant, SSO, 10 users | Hamid Rao | Pavel Hruska | 2027-01-15 | SSO metadata |
| 2. Ingestion | 23 event types flowing | Mei Tanaka | Jun Okeke | 2027-02-05 | test environment, event list |
| 3. Export | per-claim export, three real claims | Mei Tanaka | Jun Okeke | 2027-02-19 | three claim ids |
| 4. Review | results against the criteria | Hamid Rao | Dolores Achebe | 2027-02-22 | compliance sign-off |

## 6. Commercials

| Item | Basis | Amount | Terms | Source |
|---|---|---|---|---|
| Six-week pilot, one source system | fixed | 18,000 EUR | invoiced on acceptance, due in 30 days | told by Hamid Rao, 2026-11-26 |
| Pilot-to-contract credit | one-off | 100 percent of the pilot fee against year one | applies if the contract is signed by 2027-03-31 | pricing artifact "Pilot terms" |

Subject to the Master Services Agreement, version 3 (provided by legal). Offer valid to 2026-12-31.

## 7. Risks and assumptions

| Risk | Where it came from | Mitigation | Owner |
|---|---|---|---|
| Legal will not clear data leaving the claims system | objection O-4; Pavel Hruska's review | share the data-flow diagram and DPA before milestone 1 | Hamid Rao |
| Export format does not match what the regulator accepts | call 2026-11-19 | compliance reviews a sample export at milestone 2 | Jun Okeke |

## 8. Proof

"Ledgerly cut audit export from two days to under an hour in the first quarter after adopting Granite Ledger" (proofPoints, allowed in proposals, name usable). Ledgerly is a 90-engineer company; Orrin has 400.

## 9. How to accept

Dolores Achebe signs the order form and returns it to Hamid Rao. Within 3 business days Mei Tanaka sends the SSO setup request. The offer is valid to 2026-12-31.

## Open decisions

1. Confirm the 2027-01-11 start with Mei Tanaka's schedule. Recommend: yes, confirm before sending.
2. Target for the first criterion is open. Recommend: agree by 2026-12-18 on a call with Jun Okeke and keep `to agree` in the proposal.
