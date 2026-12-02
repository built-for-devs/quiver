# Method detail

Loaded when a step in `SKILL.md` needs the working rules.

## The fact checklist

Ask for these as one grouped request. For each, the owner answers with the fact, the scope and the date, or says `absent`.

| Area | Facts |
|---|---|
| Certifications and audits | each audit or certification held, standard, scope, period or date, who audited, how a customer gets the report |
| Hosting and data location | cloud provider, regions for production data, whether a customer can choose a region |
| Encryption | at rest (algorithm, key management), in transit (protocol versions) |
| Access control | single sign-on support, multi-factor, roles, how staff access to production is granted and reviewed, review frequency |
| Product security | secure development practices, dependency scanning, penetration testing (who, how often, summary available), vulnerability handling time targets |
| Incident response | process owner, customer notice commitment (hours), post-incident report |
| Privacy | data categories processed, retention and deletion on request, DPA available, data-subject request process, transfer mechanism |
| Subprocessors | each name, purpose, location, how customers are told of changes |
| Continuity | backup frequency and retention, recovery targets, status page address |
| Vulnerability reporting | contact address, disclosure policy, safe-harbour statement if any |
| Product-specific | whether customer data trains models, logging contents, customer-held keys, audit logs available to customers |

## Wording rules

| Say | Not |
|---|---|
| "SOC 2 Type II, period ending 30 June 2026, hosted service in scope" | "SOC 2 compliant" |
| "Penetration test by an external firm in May 2026; summary available under NDA" | "regularly tested by experts" |
| "Customer data is stored in eu-west-1 and us-east-1; customers choose at signup" | "global infrastructure" |
| "We notify affected customers by email within 72 hours of confirming an incident" | "we respond quickly" |
| "Not offered: customer-held encryption keys" (when the owner confirmed `absent`) | silence |

A claim that depends on a date has the date. A claim that has a scope has the scope. A frequency has a number.

## Status of a fact

| Status | Meaning | On the page |
|---|---|---|
| confirmed | the owner stated it in this run or a dated bank entry in date | stated with scope and date |
| unconfirmed | stated by someone other than the owner, or from the old page | not on the page; a task |
| absent | the owner confirmed it does not exist | stated plainly when a reviewer would ask |
| unknown | nobody has said | not on the page; a task |

## security.txt

A reviewer and researchers look for a vulnerability contact at `/.well-known/security.txt` (RFC 9116). When the page names a vulnerability contact, the artifact includes this file for the site team, with the owner's address and an expiry date within a year:

```
Contact: mailto:security@wicket.example
Expires: 2027-11-27T00:00:00.000Z
Policy: https://wicket.example/security#disclosure
Preferred-Languages: en
```

## Section order and the reviewer

A security reviewer reads the page to decide whether to open the questionnaire. Put the facts that end the evaluation first: certifications, data location, subprocessors, incident notice. Put explanation after.

## Public versus on request

| Public | On request or under NDA |
|---|---|
| certification names, scopes, dates | the full audit report |
| regions, encryption summary | detailed architecture diagrams |
| subprocessor list | pen-test findings |
| DPA template | customer-specific security addendum |
| incident notice commitment | past incident reports |

The page states how to ask: an address, the information needed, the usual response time the owner confirms.

## Worked example, one claim

Raw statement from the team: "We're SOC 2 certified."

- SOC 2 is an attestation, not a certification. The owner confirms: Type II report, auditor Hollis & Lund, period 1 July 2025 to 30 June 2026, the hosted API in scope, the dashboard out of scope.
- Page text: "SOC 2 Type II attestation by Hollis & Lund for the period 1 July 2025 to 30 June 2026. Scope: the hosted API. The dashboard is not in scope. The report is available under NDA at security@wicket.example."
- Bank check: AB-03 says the same period. Consistent.
