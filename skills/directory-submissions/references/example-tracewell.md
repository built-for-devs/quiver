> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

# Example: Directory plan for Tracewell

Tracewell is an invented company: a hosted log-search service with an MCP server, sold to backend engineers at small SaaS companies. Every figure below belongs to the invented workspace.

## Title block

# Directory plan: Tracewell 1.0

Audience: backend-engineers · 2026-11-27 · Launch 2027-01-20 (Wednesday) · Owner: Priya Raman, growth · Quiver: artifact "Directory plan: Tracewell 2026-11-27"

## 1. Readiness

| # | Question | Answer | Block | Fix | Owner | Due |
|---|---|---|---|---|---|---|
| 1 | Product publicly accessible | Yes, tracewell.example/signup | none | none | none | none |
| 2 | Pricing page | Yes, free plan plus two paid | none | none | none | none |
| 3 | Privacy and terms live | Terms missing | hard | Publish terms | Jun Okoye | 2026-12-04 |
| 4 | Logo PNG, SVG, 1024 square, favicon | SVG missing | hard | Export SVG | Priya Raman | 2026-12-02 |
| 5 | 5 to 8 screenshots, demo video | 6 screenshots, no video | hard | Record 75-second demo | Priya Raman | 2026-12-11 |
| 6 | Pages GEO-ready | One H1 on 4 of 9 pages, no FAQ schema | hard | Fix headings, add FAQPage JSON-LD | Jun Okoye | 2026-12-09 |
| 7 | 3 alternative and 3 use-case pages | 1 alternative, 0 use-case | hard | See section 3 | Sam Ito | 2026-12-18 |
| 8 | Template or magnet asset | None | soft | Skip, category has none | none | none |
| 9 | 20 users who could review | 14 | soft | Recruit 6 from the beta list | Priya Raman | 2026-12-16 |

Submission may start after the hard blocks close on 2026-12-18. Batch 1 (registries) needs only rows 1 to 4 and the npm package, so it starts earlier.

## 2. Tier selection

| Tier | Applies | Directories chosen | Reason or skip reason | Lead framing |
|---|---|---|---|---|
| 1 Flagship | Yes | Product Hunt, Show HN | Technical angle exists (index format) | Outcome |
| 2 Startup and SaaS | Yes | AlternativeTo, SaaSHub, G2 | G2 only after 10 reviews are in hand | Alternative |
| 3 AI directories | Yes, 2 only | Two mid-tier lists | Product is not AI-first; skipped 38 others as poor fits | AI-first |
| 4 Agent and MCP | Yes | Official MCP Registry, then two aggregators | Product ships an MCP server | Agent angle |
| 5 No-code | No | none | Not a no-code product | none |
| 7 Marketplaces | No | none | No integrations ship in this release | none |
| 9 Local | No | none | Not a local business | none |

Two indie launch sites showing domain rating above 60 with near-zero traffic are excluded as badge-swap risks. Treg was not connected: the 7 chosen directories are marked unscreened for traffic.

## 3. Destination pages

| Page | URL pattern | Status | Owner | Task link |
|---|---|---|---|---|
| Alternatives to two named log tools | /alternatives/<tool> | 1 live, 2 missing | Sam Ito | Task T-41 |
| Use cases: incident review, on-call handoff, audit trail | /use-cases/<slug> | missing | Sam Ito | Task T-42 |
| Best log search tools for small teams | /blog/best-log-search-tools | missing | Sam Ito | Task T-43 |

Comparison tables use only features listed on each competitor's public pricing page, with the retrieval date.

## 4. Listing copy

| Surface | Lead with | Tagline | Short (60 characters) | Long, opening sentence | Tags |
|---|---|---|---|---|---|
| Startup directories | Outcome | Find the failing request in seconds | Log search that answers "what broke?" | Tracewell finds the request behind an error without a query language. | developer tools, logging |
| MCP registries | Agent angle | Log search your agent can call | MCP server for searching production logs | The Tracewell MCP server lets an assistant search logs with scoped read tokens. | mcp, observability |
| SaaS directories | Alternative | A simpler alternative to query-heavy log tools | Simple log search for small teams | Teams leaving query-heavy log tools use Tracewell for plain-language search. | logging, monitoring |

Full 150-word descriptions are in the listing kit. Claims about speed cite the benchmark post in `proofPoints`.

## 5. Submission batches

| Batch | Dates | Directories | Route | Variant | Approval decision | Status |
|---|---|---|---|---|---|---|
| 1 | 2026-12-02 | Official MCP Registry, 2 aggregators | CLI (`mcp-publisher`) | MCP registries | D1 | planned |
| 2 | 2026-12-21 | AlternativeTo, SaaSHub, 2 AI lists | Form | Startup, SaaS, AI | D2 | planned |
| 3 | 2027-01-20 | Product Hunt, Show HN | Form, manual | Startup | D3, launch owner posts | planned |

Steps for a person: account sign-ins, CAPTCHAs, and the Product Hunt submit itself. No paid listings.

## 6. Product Hunt and reviews

| Date | Day offset | Action | Owner |
|---|---|---|---|
| 2026-12-30 | -21 | Comment on 3 launches a day from the maker account | Priya Raman |
| 2027-01-06 | -14 | Create the launch page on Product Hunt | Priya Raman |
| 2027-01-13 | -7 | Draft gallery (1270x760), tagline, first comment | Sam Ito |
| 2027-01-19 | -1 | Test signup in a private window | Jun Okoye |

| Users asked | Asked on | Review link sent | Follow-up date | Reviews posted |
|---|---|---|---|---|
| 20 | 2027-01-21 | G2 direct link | 2027-01-26 | 0 |

G2 is listed only once the 14 beta users plus 6 recruited are asked; the next report cutoff after launch is in late April.

## 7. Targets and tracking

| Metric | Baseline | Day 30 target | Day 90 target | Source |
|---|---|---|---|---|
| Domain rating | 5 (asked) | 20 | 30 | the owner's SEO tool |
| Referring domains | 6 (asked) | 30 | 80 | the owner's SEO tool |
| G2 reviews | 0 | 10 | 25 | G2 |
| AI citations | 0 | 3 | 15 | `aiVisibility` prompt set, 2 problem-aware prompts |

Targets are the method's reference targets, not forecasts. Each listing is verified by fetching its HTML and recording the anchor's `rel` tokens.

## Open decisions

1. Approve batch 1 (3 registry entries via CLI)? Recommend: yes, readiness rows 1 to 4 are closed.
2. Submit to G2 only after 20 users are asked? Recommend: yes, 14 users cannot reach 10 reviews at the expected 50 percent rate.
