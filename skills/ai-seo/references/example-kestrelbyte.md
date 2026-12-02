# Example: AI SEO plan for Kestrelbyte

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Kestrelbyte is an invented company that sells a schema migration tool for Postgres teams.

## Title block

# AI SEO plan: kestrelbyte.example

Audience: data-engineers · 2026-06-18 · Owner: Lena Okafor (content lead) · Engines: ChatGPT, Perplexity, Claude, Gemini · 5 runs per prompt · Quiver: artifact link added on save

## 1. Current visibility

| Prompt | Awareness stage | Engine | Runs (n) | Cited | Mentioned | Framing | Competitors cited |
|---|---|---|---|---|---|---|---|
| How do I run zero-downtime Postgres migrations? | Problem-aware | ChatGPT | 5 | 0/5 | 1/5 | Listed fourth of five | Alphamig, Gridshift |
| How do I run zero-downtime Postgres migrations? | Problem-aware | Perplexity | 5 | 2/5 | 2/5 | Listed second | Alphamig |
| Best schema migration tool for Postgres | Solution-aware | ChatGPT | 5 | 0/5 | 2/5 | "Newer option" | Alphamig, Gridshift |
| Best schema migration tool for Postgres | Solution-aware | Claude | 5 | 0/5 | 1/5 | Listed last | Alphamig |
| Kestrelbyte vs Alphamig | Product-aware | Gemini | 5 | 3/5 | 5/5 | Neutral; price stated wrongly in 2 of 5 | Alphamig |
| Kestrelbyte pricing | Most aware | Perplexity | 5 | 1/5 | 5/5 | Price taken from a 2025 blog post | None |

Pattern: discovery is weak. The brand appears in 6 of 20 problem-aware and solution-aware runs, mostly late in a list, and is cited in 2. Branded prompts name it but misstate the price. Collected through the workspace's model keys; Google AI Overviews were skipped because Treg is not connected.

## 2. Why competitors are cited

| Prompt group | Competitor cited | Page cited | Structure | Authority | Freshness | Schema | Third-party presence |
|---|---|---|---|---|---|---|---|
| Zero-downtime migrations | Alphamig | /guides/zero-downtime | Definition in first paragraph, step table | Two named authors | Updated 2026-03 | Article, HowTo | Linked from 14 Reddit threads |
| Best migration tool | Gridshift | /compare/migration-tools | Comparison table | Cites benchmark | Updated 2026-04 | Product | Listed on G2 and AlternativeTo |
| Pricing | Kestrelbyte | /blog/launch-pricing-2025 | Old post, no table | None | 2025-08 | None | None |

The pricing answer is wrong because the cited page is the 2025 launch post; /pricing renders its plans with JavaScript only.

## 3. Page checks

| Page | Definition first | Self-contained blocks | Sourced statistics | Comparison table | FAQ | Schema | Author | Updated within 6 months | Headings match queries |
|---|---|---|---|---|---|---|---|---|---|
| /guides/online-migrations | Pass | Fail | Fail | Not applicable | Fail | Fail | Fail | Pass | Pass |
| /pricing | Fail | Fail | Not applicable | Fail | Fail | Fail | Not applicable | Pass | Fail |
| /compare/alphamig | Pass | Pass | Fail | Pass | Fail | Fail | Fail | Fail | Pass |

## 4. Access and agent readiness

| Agent | Purpose | Current rule | Intended rule | Evidence |
|---|---|---|---|---|
| OAI-SearchBot, PerplexityBot, Claude-SearchBot | Search discovery | Allowed by `User-agent: *` | Allowed | robots.txt read 2026-06-18 |
| ChatGPT-User, Claude-User | User-triggered retrieval | Blocked by CDN bot rule | Allowed | CDN rule "block unknown bots" |
| GPTBot, ClaudeBot | Model training | Allowed | Open: see decision 2 | robots.txt |
| Google-Extended | Google product control | Allowed | Allowed | robots.txt |

Discovery files: robots.txt pass; sitemap pass; llms.txt fail (absent); structured data fail on 2 of 3 priority pages; Markdown representation fail; /pricing.md fail (plans render by JavaScript only).

## 5. Fix list

| # | Fix | Page or system | Pillar | Evidence | Owner | Effort |
|---|---|---|---|---|---|---|
| 1 | Render plans and prices in server HTML and add /pricing.md | /pricing | Structure | Section 1 pricing rows; section 4 | Jonas Weil | 2 days |
| 2 | Update the 2025 launch post with a banner linking to /pricing | Blog | Structure | Section 2, pricing row | Lena Okafor | 1 hour |
| 3 | Allow user-triggered retrieval agents through the CDN | CDN | Presence | Section 4 | Jonas Weil | 1 hour |
| 4 | Add a definition, a step table and named authors to the online migrations guide | /guides/online-migrations | Authority | Section 3 | Lena Okafor | 3 days |
| 5 | Pitch the benchmark to the two migration newsletters that Alphamig's page cites | Third-party | Presence | Section 2 | Priya Anand | 1 week |

Skipped: a Wikipedia entry, because the company does not meet notability guidelines and a self-written entry would count as an inauthentic mention. A glossary page for "schema drift", because the prompt is informational and rarely leads to a trial.

## 6. Measurement

| Metric | Source | Cadence | Runs per prompt |
|---|---|---|---|
| Citation rate and mention rate by prompt | Visibility rounds | Weekly, same weekday | 5 |
| Recommendation rate | Same rounds, framing field | Weekly | 5 |
| Search Console generative AI impressions | search-console adapter | Monthly | Not applicable |
| AI referrals, delayed branded and direct visits | analytics adapter | Monthly | Not applicable |

## Open decisions

1. Add llms.txt and a Markdown representation of the guides? Recommend: yes, it costs under a day and agents read it, though no engine has documented that it affects citation.
2. Opt out of model-training crawlers? Recommend: no, the content is public marketing material and the opt-out does not change discovery.
