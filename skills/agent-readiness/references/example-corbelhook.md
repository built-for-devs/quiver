# Example: AEO audit for Corbelhook

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Corbelhook is an invented company: a webhook delivery API (signing, retries, delivery logs) for SaaS teams that send events to their customers. Audience slug `platform-builders`. Competitors in its Quiver list: Relaywell and Hookspan. Site repo: `corbelhook/site`. Site owner: Marcus Lindqvist. Marketing owner: Dana Okafor.

## Title block

# AEO audit: corbelhook.dev 2026-11-27

Key pages: 7, from the main navigation (home, pricing, docs home, delivery, retries, logs, security) · Compared with: 2026-10-30 · Owner: Dana Okafor · Quiver: quivergtm.dev/a/art_c07b42

## 1. Result and change

Passes 12 of 18. Last audit: passes 10 of 18.

| Change | Checks |
|---|---|
| Newly passing | 4 Sitemap (lastmod added to every URL), 15 Main content without JavaScript (docs now server-rendered) |
| Newly failing | none |
| Still failing | 1, 2, 3, 6, 11, 13 |
| Newly applicable | none |

## 2. Fails

| # | Check | Evidence (URL, status, line) | Fix |
|---|---|---|---|
| 1 | AI crawlers allowed in robots.txt | GET https://corbelhook.dev/robots.txt 200; `User-agent: CCBot` / `Disallow: /` (line 9); `User-agent: Bytespider` / `Disallow: /` (line 12) | F1 |
| 2 | llms.txt | GET https://corbelhook.dev/llms.txt 404 | F2 |
| 3 | llms-full.txt or markdown pages | GET /llms-full.txt 404; no `.md` version or `text/markdown` alternate on any of 7 key pages | F3 |
| 6 | Organization schema | Home page JSON-LD has `Organization` with `name`, `url`; `logo` and `sameAs` missing | F4 |
| 11 | Answer-first structure | Home: "Ship webhooks your customers can trust. Built on infrastructure that never sleeps, so your team can focus on the product." Says neither what it is nor who it is for. Other 6 key pages pass. | F5 |
| 13 | Comparison pages | Relaywell: https://corbelhook.dev/compare/relaywell 200. Hookspan: none found in sitemap or titles | F6 |

| Crawler | Allowed | Matched line |
|---|---|---|
| GPTBot | yes | `User-agent: *` / `Allow: /` |
| ClaudeBot | yes | `User-agent: *` / `Allow: /` |
| Claude-Web | yes | `User-agent: *` / `Allow: /` |
| PerplexityBot | yes | `User-agent: *` / `Allow: /` |
| Google-Extended | yes | `User-agent: *` / `Allow: /` |
| Applebot-Extended | yes | `User-agent: *` / `Allow: /` |
| CCBot | no | line 9, `Disallow: /` |
| Bytespider | no | line 12, `Disallow: /` |

No memory or `learnings` entry marks either block deliberate.

## 3. Fixes

### F1: 1 robots.txt
`corbelhook/site`, `public/robots.txt`

```diff
 User-agent: CCBot
-Disallow: /
+Allow: /

 User-agent: Bytespider
-Disallow: /
+Allow: /
```

### F2: 2 llms.txt
`corbelhook/site`, `public/llms.txt` (new file)

```markdown
# Corbelhook

> Webhook delivery API for SaaS teams that send events to their customers: signed payloads, automatic retries and a delivery log per endpoint.

## Product
- [Delivery](https://corbelhook.dev/delivery): send signed webhooks from one API call
- [Retries](https://corbelhook.dev/retries): retry schedule, backoff and dead-letter handling
- [Logs](https://corbelhook.dev/logs): every attempt with request, response and timing
- [Security](https://corbelhook.dev/security): signing, key rotation and IP allowlists
- [Pricing](https://corbelhook.dev/pricing): plans and per-event prices

## Docs
- [Docs home](https://corbelhook.dev/docs): quickstarts for Node, Python and Go
```

### F3: 3 markdown versions
`corbelhook/site`, `astro.config.mjs`: turn on the existing `@corbelhook/md-export` integration the docs already use, so every page under `/` also builds at `<path>.md`.

### F4: 6 Organization schema
`corbelhook/site`, `src/layouts/Base.astro`, replacing the current block:

```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Corbelhook",
  "url": "https://corbelhook.dev",
  "logo": "https://corbelhook.dev/brand/corbelhook-512.png",
  "sameAs": ["https://github.com/corbelhook", "https://www.linkedin.com/company/corbelhook"]
}
```

### F5: 11 Home page first paragraph
`corbelhook/site`, `src/pages/index.astro`, hero paragraph:

"Corbelhook is a webhook delivery API for SaaS teams that send events to their customers. One call signs the payload, retries failed deliveries and logs every attempt." Claims from `proofPoints` entries 1 and 3. No word from `wordsToAvoid` ("seamless", "never").

### F6: 13 Comparison page for Hookspan
Brief for `artemis:competitors`: Corbelhook vs Hookspan for teams sending customer-facing webhooks. Compare signing, retry control, log retention and pricing per event, from `list_competitors` entry for Hookspan and `whyAlternativesFallShort`. Problem-aware prompt pa-06 from the `webhook-delivery` set names Hookspan on 4 engines.

## 4. Passes

| # | Check | Evidence (URL, status, line) |
|---|---|---|
| 4 | Sitemap | /sitemap.xml 200, 142 URLs, all 200, all with lastmod |
| 5 | Canonical tags | 142 of 142 indexable pages, one absolute self-canonical each |
| 7 | SoftwareApplication schema | 3 product pages; `offers.price` "0" and "49", `priceCurrency` "USD" |
| 9 | Article schema | 20 of 20 recent posts with `author` and `datePublished` |
| 10 | BreadcrumbList | 96 nested pages, all with BreadcrumbList |
| 12 | FAQ coverage | 14 of 14 problem-aware prompts answered; matching pages listed in run log |
| 14 | Pricing without JavaScript | /pricing raw HTML `<table>`: "Team, $49 per month" |
| 15 | Main content without JavaScript | 7 of 7 key pages, lowest ratio 0.91 (/logs) |
| 16 | Core Web Vitals | lab, TBT for INP: home LCP 1.9 s, CLS 0.02, TBT 110 ms; /delivery, /retries, /logs all under thresholds |
| 17 | Headings outline | 7 of 7 pages, one H1, H2s such as "What happens when an endpoint is down?" |
| 19 | Internal links | 7 of 7 key pages at depth 1 |
| 20 | Agent-facing surfaces | https://corbelhook.dev/openapi.json 200, linked from /docs |

## 5. Not applicable and not run

| # | Check | Result | Reason |
|---|---|---|---|
| 8 | FAQPage schema | not applicable | no key page has FAQ content |
| 18 | Author pages | not applicable | posts are bylined "Corbelhook team", no named authors |

## Open decisions

- D1 | yes_no | content-publish | Open a PR in corbelhook/site allowing CCBot and Bytespider in robots.txt? | recommend: yes | reason: 2 of 8 AI crawlers blocked, no record it was deliberate | score: 28/30 | evidence: https://corbelhook.dev/robots.txt | artifact: quivergtm.dev/a/art_c07b42
- D2 | yes_no | content-publish | Open a PR in corbelhook/site adding llms.txt as drafted in F2? | recommend: yes | reason: 404 at the root | score: 28/30 | evidence: https://corbelhook.dev/llms.txt | artifact: quivergtm.dev/a/art_c07b42
- D3 | yes_no | content-publish | Open a PR in corbelhook/site turning on markdown export for all pages? | recommend: yes | reason: no key page has a markdown version | score: 28/30 | evidence: https://corbelhook.dev/llms-full.txt | artifact: quivergtm.dev/a/art_c07b42
- D4 | yes_no | content-publish | Open a PR in corbelhook/site adding logo and sameAs to the Organization schema? | recommend: yes | reason: two required properties missing | score: 28/30 | evidence: https://corbelhook.dev/ | artifact: quivergtm.dev/a/art_c07b42
- D5 | yes_no | content-publish | Open a PR in corbelhook/site replacing the home page hero paragraph with F5? | recommend: yes | reason: first 50 words say neither what nor who | score: 28/30 | evidence: https://corbelhook.dev/ | artifact: quivergtm.dev/a/art_c07b42
- D6 | yes_no | competitors | Draft a Corbelhook vs Hookspan comparison page from the F6 brief? | recommend: yes | reason: only competitor without a comparison page | score: 28/30 | evidence: https://corbelhook.dev/sitemap.xml | artifact: quivergtm.dev/a/art_c07b42
