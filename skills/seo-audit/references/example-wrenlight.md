# Example: SEO audit report for Wrenlight

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Wrenlight is an invented company: scheduled uptime checks for HTTP APIs, sold to backend engineers. All numbers below are invented.

## Title block

# SEO audit: wrenlight.example

Scope: full site, 214 indexable URLs · Search Console range 2026-10-26 to 2026-11-22 · 2026-11-24 · Owner: Priya Nandakumar (head of growth) · Quiver: artifact `SEO audit: wrenlight.example 2026-11-24`

## 1. Executive summary

Organic search brought 1,980 clicks in the range. 61 of 214 URLs are "Crawled, currently not indexed" in Search Console, 48 of them docs pages. Two template problems explain most of it.

| Rank | Issue | Impact | Where | Fix owner |
|---|---|---|---|---|
| 1 | Docs pages canonicalize to the docs index | High | `/docs/*` | Tomasz Bielski (engineering) |
| 2 | Pricing page ranks 3 for "api uptime monitoring pricing" with 1.9% click-through | High | `/pricing` | Priya Nandakumar |
| 3 | 14 blog posts share one title pattern | Medium | `/blog/*` | Priya Nandakumar |

Quick wins: findings 2 and 5.

## 2. Technical SEO findings

| # | Issue | Impact | Evidence | Fix | Priority |
|---|---|---|---|---|---|
| 1 | `rel=canonical` on every docs page points to `https://wrenlight.example/docs` | High | Rendered `/docs/alerts` and `/docs/retries` with the browser adapter; Search Console "Duplicate, Google chose different canonical" lists 48 docs URLs | Set the canonical to each page's own URL in the docs layout | 1 |
| 2 | `/blog/tag/*` pages return 200 with no posts | Low | Crawl of 9 tag URLs; Search Console shows 9 as "Soft 404" | Return 404 for empty tags or noindex them | 3 |
| 3 | Largest Contentful Paint 3.4 s on `/` in field data | Medium | PageSpeed Insights, field data, mobile | Serve the hero image at its displayed size; preload it | 2 |
| 4 | Core Web Vitals on `/docs/*`: not measured | n/a | not measured: Chrome UX Report has no data for the docs path group | Revisit when the group reaches the data threshold | 5 |

## 3. On-page SEO findings

| # | Issue | Impact | Evidence | Fix | Priority |
|---|---|---|---|---|---|
| 5 | `/pricing` title is "Pricing - Wrenlight" and ranks 3 for "api uptime monitoring pricing" at 1.9% click-through | High | Search Console, 1,420 impressions, 27 clicks | Retitle: "Wrenlight pricing: API uptime checks from $0" and move the free-tier line into the description | 1 |
| 6 | 14 posts titled "<Topic> - Wrenlight Blog" with the same description | Medium | Crawl titles export | Rewrite descriptions, one per post, from each post's first paragraph | 3 |

## 4. Content findings

Pages at positions 8 to 20, from Search Console:

| URL | Query | Position | Fix from `rankings-push.md` |
|---|---|---|---|
| `/blog/retry-backoff-for-health-checks` | health check retry | 11 | Add a worked example with the check configuration and link from `/docs/retries` |
| `/blog/status-codes-for-uptime` | which status code means down | 14 | Answer the question in the first sentence |

Author bylines are missing on 9 of 14 posts. Add the author and a one-line role to each.

## 5. Prioritized action plan

| Group | Finding # | Action | Owner | Due |
|---|---|---|---|---|
| Critical | 1 | Ship per-page canonicals in the docs layout | Tomasz Bielski | 2026-12-02 |
| High impact | 5 | Retitle `/pricing` | Priya Nandakumar | 2026-11-27 |
| High impact | 3 | Resize and preload the hero image | Tomasz Bielski | 2026-12-09 |
| Quick win | 6 | Rewrite 14 descriptions | Priya Nandakumar | 2026-12-04 |
| Long term | 4 | Re-measure docs Core Web Vitals when data exists; measure: field LCP under 2.5 s | Tomasz Bielski | 2027-01-15 |

## 6. Coverage

- Search Console property `sc-domain:wrenlight.example`, range above. Analytics: PostHog, same range.
- Rendered with the browser adapter: `/`, `/pricing`, `/docs/alerts`, `/docs/retries`, 3 blog posts.
- `treg` not connected: keyword volume, difficulty and backlinks are not in this report. Connecting it would add volume for the queries in section 4 and a link gap against the two competitors in context.
- `magister` not connected.

## Open decisions

1. Noindex or delete the 9 empty tag pages. Recommend: noindex, since the tags will fill as posts are retagged.
2. Skip hreflang work. Recommend: skip, because the site serves English only.
