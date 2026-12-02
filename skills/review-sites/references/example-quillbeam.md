# Example: Review sites plan for Quillbeam

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Quillbeam is a fully invented company: a schema registry for event streaming.

## Title block

# Review sites plan: Data platform engineers

Audience: data-platform-engineers · 2026-11-27 · Owner: Ines Varga · 2 sites chosen · Quiver: https://app.quiver.example/artifacts/a_c2d771

## 1. Sites that matter

Category terms used: schema registry, event schema management.

| Site | Score | Evidence the audience uses it | Competitor review count | Cost to list | Review policy source | Owner |
|---|---|---|---|---|---|---|
| G2 | 4.0 | research entries 14 and 22: "I check G2 for the security questions before I ask my lead" | Streamline Schema 214 (competitor intel, recorded 2026-11-02) | free, vendor profile | vendor guidelines page pasted by Ines | Ines Varga |
| AlternativeTo | 3.8 | research entry 31: engineer names it when searching for a replacement | Streamline Schema listed, no review count | free | not stated | Tomas Reyes |

## 2. Considered and skipped

| Site | Score | Reason skipped |
|---|---|---|
| TrustRadius | 2.8 | I2: no research entry says evaluators cite it; competitor intel shows no listing |
| Gartner Peer Insights | 2.4 | R1 and E2: no audience evidence, and the person says procurement is outside the audience |
| Product Hunt | 2.2 | R1 and G1: no evidence the audience uses it for infrastructure choices; no competitor present |

## 3. Listing copy

### G2

| Field | Limit as the site states it | Copy |
|---|---|---|
| Tagline | 80 characters | One place for every event schema, with compatibility checked before deploy |
| Short description | 500 characters | Quillbeam stores and versions the schemas your streaming pipelines depend on, and blocks a breaking change before it reaches production. Teams use it to stop consumer outages caused by schema drift. |
| Categories | up to 3 | Schema Registry; Data Governance; Streaming Data Tools |

Proof points: "blocks a breaking change before it reaches production" is PP-2 (compatibility check on every publish, product docs); "stop consumer outages" is PP-5 (customer-stated, 6 incidents to 0 over two quarters, consent recorded in the quote).

### AlternativeTo

| Field | Limit as the site states it | Copy |
|---|---|---|
| Description | 300 characters | A schema registry for event streaming with compatibility checks on every publish, versioned schemas and a console for consumer owners. Hosted or self-run. |
| Tags | up to 5 | schema registry; kafka; avro; data governance; event streaming |

Proof points: "hosted or self-run" is from the pricing page; no other claim made.

## 4. Review collection plan

| Segment | Defined by (product event) | Moment to ask | Channel | Asks per week | Owner |
|---|---|---|---|---|---|
| Production teams | published a schema to the production registry in the last 60 days | 3 days after the first successful production publish | email from Ines | 10 | Ines Varga |
| Self-hosted users | opened a support thread that closed as resolved | the day the thread closes | support reply | 5 | Tomas Reyes |

Rules: every customer in a segment is asked the same way. No satisfaction screen. Incentives: none. Replies within 3 working days.

## 5. Ask drafts

### Email

Subject: Would you review Quillbeam for other engineers?

Your team published its first schema to production this week. Other data platform engineers read G2 reviews when they compare registries, and the ones that help most come from people who run it. If you are willing, a review takes about five minutes: https://www.g2.example/products/quillbeam/reviews. Write whatever is true for your team, good or bad. Thank you, Ines

### Support reply

Glad that is resolved. If you have five minutes, a review on G2 helps other engineers who are choosing a registry: https://www.g2.example/products/quillbeam/reviews. Say whatever is true for your team.

## 6. Handling reviews

| Review type | Reply within | Reply owner | Draft reply | Routed to |
|---|---|---|---|---|
| Positive | 3 working days | Ines Varga | Thanks for naming the compatibility check. If your team wants the same check on consumer-side schemas, the guide is at quillbeam.example/docs/consumers. | none |
| Negative about a product issue | 3 working days | Ines Varga | You are right that the console shows no diff for renamed fields. We filed it and the engineer owner is Amira Haddad. We will post on this review when it ships. | `artemis:feedback-capture` |
| Negative about a misunderstanding | 3 working days | Tomas Reyes | Compatibility mode is set per subject, not per registry. The setting is described at quillbeam.example/docs/compatibility. | none |
| Neutral | 3 working days | Tomas Reyes | Thanks. The answer to the question you raised is at quillbeam.example/docs/limits. | none |

## 7. Targets

| Site | Competitor count | Workspace count | Target | Gap | Source of counts |
|---|---|---|---|---|---|
| G2 | 214 | 9 | 40 (Ines's target) | 205 against the competitor; 31 against the target | competitor intel 2026-11-02; count from Ines |
| AlternativeTo | not stated | 2 | 10 (Ines's target) | 8 against the target | count from Ines |

## Open decisions

1. The AlternativeTo review policy page was not supplied. Provide it before the first ask is sent. Recommend: Tomas pastes it.
2. Target of 40 on G2 assumes about 1 in 4 asked customers writes a review at 10 asks per week. Confirm the response share. Recommend: confirm with last quarter's survey rate.
