# Example: Trust page for Wicket

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Wicket is an invented company: a hosted rate-limiting API for application backends.

## Title block

# Trust page: Wicket

Security owner: Ines Duarte · Legal owner: Callum Frey · 2026-11-27 · 8 sections included, 4 gaps · Quiver: artifact tp-0019

## 1. Page copy

### At a glance

| Topic | Fact | Scope or date |
|---|---|---|
| Audit | SOC 2 Type II attestation | Hollis & Lund, 1 July 2025 to 30 June 2026, hosted API in scope, dashboard out of scope |
| Data location | eu-west-1 and us-east-1 | customer chooses at signup |
| Encryption | AES-256 at rest; TLS 1.2 or higher in transit | all production datastores |
| Incident notice | affected customers emailed within 72 hours of confirmation | since policy v4, 2026-03-01 |
| Subprocessors | 6 | listed below |

### Certifications and audits

Wicket holds a SOC 2 Type II attestation by Hollis & Lund for 1 July 2025 to 30 June 2026. The hosted API is in scope. The dashboard is not. The report is available under NDA (see Request documents).

### Where data lives

Rate-limit counters and request metadata are stored in eu-west-1 or us-east-1, selected by the customer at signup.

### How data is protected

Production datastores use AES-256 with keys in the cloud provider's managed key service. All traffic uses TLS 1.2 or higher.

### Access control

Staff access to production requires hardware-key multi-factor authentication. The security lead reviews production access every quarter. Customer dashboards support single sign-on through SAML.

### Incident response

Wicket emails affected customers within 72 hours of confirming an incident that affects their data. A written post-incident report follows within 10 business days.

### Subprocessors

Cloud hosting (AWS), error tracking, email delivery, support desk, billing, status page. The full list with locations is in the DPA annex.

### Reporting a vulnerability

Email security@wicket.example. The disclosure policy is at wicket.example/security#disclosure.

## 2. Request documents

| Document | Available | Terms | Contact |
|---|---|---|---|
| SOC 2 Type II report | yes | NDA | security@wicket.example |
| Penetration-test summary (May 2026) | yes | NDA | security@wicket.example |
| DPA | yes | public template | legal@wicket.example |

Responses within 2 business days, as confirmed by Ines Duarte.

## 3. Facts register

| Fact | Status | Source | Owner | Confirmed on | Review by | Used in section |
|---|---|---|---|---|---|---|
| SOC 2 Type II, dates, scope | confirmed | AB-03, report cover page | Ines Duarte | 2026-11-24 | 2027-05-23 | 1 |
| Regions and customer choice | confirmed | AB-14 | Ines Duarte | 2026-11-24 | 2027-05-23 | 1 |
| 72-hour notice, 10-day report | confirmed | AB-52, policy v4 | Callum Frey | 2026-11-25 | 2027-05-24 | 1 |
| Encryption: AES-256 at rest, TLS 1.2 or higher | confirmed | AB-12 | Ines Duarte | 2026-11-24 | 2027-05-23 | 1 |
| Access: hardware-key MFA, quarterly review, SAML SSO | confirmed | AB-44 | Ines Duarte | 2026-11-24 | 2027-05-23 | 1 |
| Subprocessor count (6) and categories | confirmed | DPA annex v5 | Callum Frey | 2026-11-25 | 2027-05-24 | 1 |
| Customer-held keys | absent | owner statement | Ines Duarte | 2026-11-24 | 2027-05-23 | not shown |
| Backup retention | unconfirmed | old page says 30 days; bank AB-31 says 35 | Ines Duarte | none | none | not shown |

## 4. Gaps

| Section or fact | What a reviewer would expect | Owner | Due | Task link |
|---|---|---|---|---|
| Continuity | backup retention and recovery targets | Ines Duarte | 2026-12-02 | task wk-61 |
| Privacy | data-subject request process | Callum Frey | 2026-12-02 | task wk-62 |
| Product security | vulnerability fix targets | Marcus Webb | 2026-12-02 | task wk-63 |
| Subprocessors | named list with locations on the page | Callum Frey | 2026-12-02 | task wk-62 |

## 5. Consistency with the answer bank

| Item | Page says | Bank says | Owner to decide |
|---|---|---|---|
| Backup retention | omitted | AB-31: 35 days; old page: 30 days | Ines Duarte |

## Open decisions

1. Publish with the Continuity section omitted? Recommend: yes, omit it; adding either retention figure before Ines Duarte decides would put an unconfirmed number on the page.
2. State "customer-held keys: not offered" on the page? Recommend: yes; reviewers ask, and the owner confirmed it is absent.
