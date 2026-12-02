# Example: Research brief for Quarry Ledger

> Match its specificity (a source per claim, contradictions with both sides, gaps naming the source that would close them, next steps naming who acts), not its topic, sources or lengths.

One finished brief, filled to `research-brief-template.md`, for an invented company: Quarry Ledger, a hosted Postgres audit-log service for fintech engineering teams. All sources, numbers and names are invented.

# Research: Is Ferrule Audit moving into Postgres audit logging?

**Date:** 2026-11-20
**Decision this informs:** whether to rewrite the Ferrule battlecard before the Brightline Bank sales call.
**Confidence overall:** medium

## TL;DR

Yes, partly. Ferrule shipped a Postgres connector in beta on 2026-11-04 and its pricing page now lists "database audit" in the Team plan. Forum talk says the connector covers DDL only, not row-level changes, which is Quarry Ledger's core. The battlecard needs a new "where they don't" line, not a rewrite.

## Key findings

### 1. Ferrule shipped a Postgres connector in beta
Ferrule's changelog entry of 2026-11-04 announces "Postgres audit (beta)" for Team and Enterprise plans. Sources: [1], [2]

### 2. The connector logs schema changes, not row changes
The connector docs describe DDL capture through event triggers; two forum threads from users ask for row-level history and get "on the roadmap". Sources: [3], [4], [5]

### 3. Brightline Bank's stack matches our proof point
Quarry Ledger's research entry from the Brightline discovery call names row-level change history for SOX evidence as the requirement. Sources: [6]

## Contradictions / uncertainty

- Ferrule's sales deck [7] says "full database audit trail"; its own docs [3] describe DDL only. Both cited; the docs (2026-11-06) postdate the deck (2026-10).

## Gaps

- No hands-on test of the connector. `artemis:competitor-teardown` with the browser adapter would close it.
- No recent X or Hacker News talk checked: the listening adapter was not connected.

## Recommended next steps

1. Add a "row-level history" line to the Ferrule battlecard (`artemis:battlecards`).
2. Run a teardown of the Ferrule connector before the Brightline call (`artemis:competitor-teardown`).

## Sources

[1] Ferrule changelog: ferrule.example/changelog (2026-11-04), high
[2] Ferrule pricing page: ferrule.example/pricing (read 2026-11-20), high
[3] Ferrule Postgres connector docs: docs.ferrule.example/postgres (2026-11-06), high
[4] Ferrule community thread "row history?": community.ferrule.example/t/412 (2026-11-12), medium
[5] Ferrule community thread "audit inserts": community.ferrule.example/t/431 (2026-11-15), medium
[6] Quiver research entry "Brightline Bank discovery call" (2026-11-10), high
[7] Ferrule sales deck, shared by a prospect (2026-10), low

Saved as "Research: ferrule postgres audit 2026-11-20", tagged deep-research and ferrule. Context proposal raised: add "Ferrule Audit (Postgres DDL only, beta)" to `competitiveLandscape`, evidence [1] and [3]. Score 8.2/10, no decision.
