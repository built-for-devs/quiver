# Example: Co-sell plan for Switchyard and Marrow Cloud

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Switchyard is an invented API gateway. Marrow Cloud is an invented managed hosting provider.

## Title block

# Co-sell plan: Marrow Cloud

Audience: platform-engineers · 2026-11-24 · Owner: Priya Nandakumar · Partner contact: Tomas Berg, Marrow Cloud partnerships · Quiver: artifact "Co-sell plan: Marrow Cloud 2026-11-24"

## 1. Relationship and overlap

A Switchyard integration with Marrow Cloud is documented. Past joint work: one webinar. Source: integrations-marketing artifact "Integration kit: Marrow Cloud 2026-09-12".

| Group | Accounts | Source | Top accounts by stage |
|---|---|---|---|
| Our customers using Marrow Cloud | 17 | CRM, partner field set | not listed |
| Our open opportunities using Marrow Cloud | 6 (3 evaluation, 2 proposal, 1 negotiation) | CRM | Larkfield Labs (negotiation), Quillon (proposal) |
| Marrow-shared accounts in our CRM | 31 of 74 matched by domain | CRM and list shared by Tomas Berg | Brightwell (evaluation), Norvane (evaluation) |
| Marrow-shared accounts not in our CRM | 43 | the shared list | not listed |

## 2. Joint pitch

For platform engineers who need one place to rate-limit and authenticate traffic to services hosted on Marrow Cloud, Switchyard with Marrow Cloud lets them apply gateway policy at the edge of their Marrow projects, instead of writing it into each service.

Boundary: Marrow Cloud offers basic rate limiting; Switchyard covers per-consumer policies.

| Clause | Source |
|---|---|
| Rate-limit and authenticate traffic | `proofPoints` 3 |
| Services hosted on Marrow Cloud | marrow.example/docs/networking, read 2026-11-24 |
| Basic rate limiting on Marrow Cloud | marrow.example/docs/limits |

## 3. Plays

| Play | Evidence | Effort | Capacity | Sum | Owner | Decision |
|---|---|---|---|---|---|---|
| Warm introductions | 5 | 4 | 4 | 13 | Priya Nandakumar | run |
| Account mapping | 5 | 3 | 4 | 12 | Priya Nandakumar and Tomas Berg | run |
| Joint reference customer | 3 | 3 | 3 | 9 | Femi Adeyemi | run |

### Skipped
- Partner-led trial: Marrow customers cannot start a Switchyard trial from their console; no list or product support.
- Bundled implementation: Marrow has no implementation staff, per Tomas Berg.
- Joint workshop: Priya has no capacity before the other plays run; revisit when the first two plays have results.

## 4. Materials

### Joint one-pager outline
Problem in `customerLanguage`; the joint pitch; a diagram of traffic through Switchyard to Marrow services; the setup steps from the integration docs; a reference quote when Femi has one.

### Talk track: our sellers
Raise Marrow Cloud when the account's CRM record has the partner field set or the buyer names it. Do not raise it when the account is evaluating a rival hosting provider.

### Talk track: Marrow sellers
Raise Switchyard when a customer asks about per-consumer rate limits. Do not raise it for basic limiting, which Marrow covers.

### Objections in joint deals

| Objection | Answer | Source |
|---|---|---|
| "Marrow already rate limits." | Marrow's limits apply per project; Switchyard applies them per consumer. | marrow.example/docs/limits; `proofPoints` 3 |

### Intro message
"Hi <name>, I work with <seller> at Marrow Cloud. You run services on Marrow and asked about limiting by customer. Switchyard does that at the edge; I would like to show you in 20 minutes."

## 5. Working rules

1. The side whose seller opened the opportunity first owns the account; the other joins as participant.
2. A deal both sides touched is recorded with the partner field set. Time limit: to confirm with Tomas Berg.
3. The introducing seller sends the template; the receiver acknowledges. Time limit: to confirm.
4. Account names and stages are shared. Contract values are not.

## 6. Who does what

| Task | Side | Owner | Output | Date |
|---|---|---|---|---|
| Send 31 matched accounts to Marrow account owners | ours | Priya Nandakumar | list with stages | to confirm |
| Mark which of the 43 unmatched accounts Marrow wants introduced | theirs | Tomas Berg | marked list | to confirm |
| Ask Larkfield Labs for a reference call | ours | Femi Adeyemi | yes or no | to confirm |

## 7. Measures

| Measure | Definition | Source | Reported by |
|---|---|---|---|
| Joint opportunities created | opportunities with the partner field set | crm | revenue-influence |
| Stage movement | opportunities that advanced a stage in the period | crm | revenue-influence |

## Open decisions

1. Agree the time limits in rules 2 and 3 with Tomas Berg. Recommend: ask in the sharing message.
2. Share account stages with Marrow. Recommend: yes, per rule 4.
3. Skipped play: joint workshop. Recommend: revisit after plays 1 and 2 report.
