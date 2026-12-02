# Example: Link building plan for Plumbline

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

One finished plan, filled to `link-building-plan-template.md`, for an invented company: Plumbline, a hosted log search API for backend teams of 5 to 40 engineers.

## Title block

# Link building plan: /pricing and /guides/log-retention

Audience: backend-leads · 2026-11-03 · Owner: Dana Okafor, growth · Quiver: artifact "Link building plan: /pricing 2026-11-03"

## 1. Diagnosis

The pricing page is indexed and matches the query's intent (a pricing comparison for log search). It covers per-GB cost and retention, and lacks the free-tier limits that all three outranking pages state. That is a content gap and goes to `seo-audit` as a separate task. The guide is indexed, matches the intent, and is thinner on links than the pages above it.

| Target page | Query | Current position | Page-level referring domains | Outranking page 1 (domains) | Outranking page 2 (domains) | Outranking page 3 (domains) | Reading | Next step |
|---|---|---|---|---|---|---|---|---|
| /pricing | log search api pricing | 9 | 4 (Treg backlinks) | 31 | 18 | 12 | Content gap first | Add free-tier limits, then re-measure |
| /guides/log-retention | log retention best practices | 7 | 6 (Treg backlinks) | 44 | 29 | 21 | Authority gap | Link building |

Internal links: the five highest-traffic blog posts link to the guide in one sentence each; the pricing page gets a link from the retention guide and from the docs home.

## 2. Assets

| Asset | Type | URL or status | Links to which target page | Internal link in place |
|---|---|---|---|---|
| Retention cost calculator | Free tool | /tools/retention-cost, live | /guides/log-retention | No, to add from the guide intro |
| 2026 log volume survey (312 respondents) | Original data | Draft, charts done | /guides/log-retention | Planned, from the guide's first section |
| Integration pages (8) | Partner pages | Live | /pricing | Yes |

Build first: publish the survey, because the calculator already earns mentions and the survey gives list writers a statistic to cite.

## 3. Tactic mix

| Tactic | Target page | Why it fits | Effort (hours per week) | Owner | First action and date |
|---|---|---|---|---|---|
| Unlinked mention reclamation | /guides/log-retention | 9 pages name the calculator without a link | 2 | Dana Okafor | Send 9 drafts for approval, 2026-11-05 |
| Partner and integration pages | /pricing | 6 of 8 integration partners have a partner directory | 2 | Ravi Sethi | Submit listings, 2026-11-10 |
| "Best X" list inclusion | /pricing | 5 listicles are cited for "best log search tool" | 3 | Dana Okafor | Request evaluations, 2026-11-12 |

| Skipped tactic | Reason |
|---|---|
| Guest articles | Backend leads read engineering blogs that do not take outside posts; effort is high for the audience. |
| Data-led PR | Handed to `public-relations` after the survey publishes; needs a journalist list the team does not have. |
| Directories | Plumbline is already listed on the three that matter; no gain from more. |
| Communities | Handed to `community-marketing`; mentions there rarely carry links. |

## 4. Prospect list

| Domain | Specific page | Tactic | Contact (name, role) | Cited by an engine for which prompt | Relevance | Real traffic | Angle | Status |
|---|---|---|---|---|---|---|---|---|
| stackdigest.example | /posts/cut-your-log-bill | Unlinked mention | Imogen Park, editor | "how to reduce log storage cost" | High | Steady | Link to the calculator they name | drafted |
| opsweekly.example | /best-log-search-tools | Best-X list | Tomas Reyes, writer | "best log search tool for small teams" | High | Steady | Honest evaluation with a free account | drafted |
| greenfieldlabs.example | /integrations | Partner page | partner team form | none | Medium | Low | Integration listing | new |

Dropped: two sites whose outbound links are mostly casino and loan anchors; one list page with no named author.

## 5. Outreach drafts

### Unlinked mention reclamation

To Imogen Park, about /posts/cut-your-log-bill.

Subject: Your retention cost line

Hi Imogen, thanks for naming our retention calculator in the third section. If a link helps your readers, the page is plumbline.example/tools/retention-cost. Happy to answer any question about how it works.

### Best-X list inclusion

To Tomas Reyes, about /best-log-search-tools.

Subject: Plumbline for your log search list

Hi Tomas, your list covers tools for small backend teams. Plumbline fits that group and I can set up a free account so you can test it on your own logs. I would only ask for an honest evaluation, wherever it lands.

## 6. Risk notes

| Item | What Google's policy says | Risk | What the plan does |
|---|---|---|---|
| Opsweekly asked for $400 for a "featured" slot | Paid links pass ranking credit only if they are not marked `rel="sponsored"` or `rel="nofollow"` | Link ignored, or a manual action if the pattern is large | Decision D2 below: buy only with `rel="sponsored"` and a disclosure, valued for referral traffic and engine citations |
| Past vendor (2024, 12 followed guest posts) | Followed paid guest post links are link spam | Existing risk, no manual action in Search Console | No new work with the vendor; check Search Console's manual actions report monthly |

Per-site check for opsweekly.example: traffic steady, topic fit high, outbound links relevant, publishes sponsored content with a label.

## 7. Measurement

| Target page | Metric | Baseline | Day 30 target | Day 90 target | Source | Cadence |
|---|---|---|---|---|---|---|
| /guides/log-retention | New referring domains | 6 | 9 | 14 | Treg backlinks | Monthly |
| /guides/log-retention | Position, "log retention best practices" | 7 | 6 | 4 | Search Console | Monthly |
| /pricing | Mentions on engine-cited pages | 1 of 5 | 2 of 5 | 4 of 5 | Visibility run | Monthly |
| Both | Outreach funnel (contacted, replied, placed) | 0 | 14, 5, 3 | 30, 11, 8 | Prospect table | Weekly |

## Open decisions

1. Approve the 9 reclamation drafts and the 6 list and partner drafts for sending? Recommend: yes.
2. Buy the Opsweekly featured slot for $400 with `rel="sponsored"`? Recommend: yes, as a referral and citation placement, with no expectation of ranking credit.
