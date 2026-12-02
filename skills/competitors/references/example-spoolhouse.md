# Example: Competitive asset audit for Spoolhouse

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Spoolhouse is an invented company: a log pipeline for platform teams. Competitor: Trellisline, an invented hosted log service. Every section of the template is present, in order.

## Title block

# Competitive asset audit: Spoolhouse vs Trellisline claims

Assets audited: 4 · Claims checked: 9 · Checked 2026-11-27 · Owner: Ines Falk, product marketing · Quiver: artifact link

## 1. Status counts

Seven of nine claims need an edit before the pages stay up. The two current claims have a check date written next to them.

| Status | Count |
|---|---|
| Current | 2 |
| Changed | 2 |
| Unverifiable | 2 |
| Overclaimed | 2 |
| Unchecked | 1 |

## 2. Claim register

| Asset | Line | Claim | Source checked | Checked on | Status |
|---|---|---|---|---|---|
| /compare/trellisline | Pricing table | Trellisline charges per GB ingested | Trellisline pricing page | 2026-11-27 | Changed: now per event, with a 5 GB free tier |
| /compare/trellisline | Feature table | Trellisline has no sampling | Trellisline docs, "Ingest" | 2026-11-27 | Changed: head sampling added in its changelog of 2026-10-14 |
| /compare/trellisline | Feature table | Trellisline supports OpenTelemetry | Trellisline docs | 2026-11-27 | Current |
| /compare/trellisline | TL;DR | Trellisline is "slow to query at scale" | None | Not checked | Overclaimed: no source |
| Sales deck, slide 9 | Table row 3 | Trellisline has no audit log | Pricing page lists none; docs not read | 2026-11-27 | Unverifiable |
| Sales deck, slide 9 | Table row 5 | Trellisline retention is 7 days | Trellisline pricing page | 2026-11-27 | Current |
| Call script v3 | Objection 4 | "They are cutting their free tier" | None | Not checked | Overclaimed: a guessed motive |
| Battlecard | Landmines | Trellisline SSO costs extra | Pricing page lists SSO under Enterprise only | 2026-11-27 | Unverifiable: price not published |
| Battlecard | Win themes | Trellisline has no on-prem option | Not browsed | Not checked | Unchecked: list the page to verify |

## 3. Fix list

| Priority | Asset | Current wording | Replacement wording | Fix in competitor data first? |
|---|---|---|---|---|
| 1 | /compare/trellisline | "Trellisline charges per GB ingested" | "Trellisline charges per event after a 5 GB free tier (pricing page, 2026-11-27)" | Yes |
| 2 | /compare/trellisline | "Trellisline has no sampling" | "Trellisline added head sampling on 2026-10-14 (its changelog)" | Yes |
| 3 | /compare/trellisline | "slow to query at scale" | Remove; no source | No |
| 4 | Sales deck, slide 9 | "No audit log" | "Audit log not listed on the pricing page (as of 2026-11-27)" | Yes |
| 5 | Call script v3 | "They are cutting their free tier" | Remove; a motive with no evidence | No |
| 6 | Battlecard | "SSO costs extra" | "SSO is listed under Enterprise; no price is published (as of 2026-11-27)" | Yes |

## Open decisions

1. Apply fixes 1 to 3 to the live comparison page as drafted? Recommend: yes, they correct two stale facts and remove one unsupported line.
2. Remove the call-script line about the free tier now, before the next sales call? Recommend: yes.
3. Verify the on-prem claim by reading Trellisline's deployment docs? Recommend: yes; Ines Falk owns it.
