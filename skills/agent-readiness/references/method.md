# Method detail

How each of the twenty checks is run, what passes, and the evidence it records. Every check records at least: the URL fetched, the HTTP status, and the line matched or the thing missing. "Plain fetch" means an HTTP GET with no JavaScript, sent with a crawler user agent; "rendered" means the browser adapter's rendered DOM.

## Results

| Result | Meaning | Counts in M |
|---|---|---|
| pass | the condition holds, with evidence | yes |
| fail | the condition does not hold, with evidence | yes |
| not applicable | the subject of the check does not exist on the site | no |
| not run | an input the check needs is missing (named) | no |

The headline is "passes N of M". Never a score, never a percentage.

## The checks

### 1. AI crawlers allowed in robots.txt
Plain fetch `/robots.txt`. For each of GPTBot, ClaudeBot, Claude-Web, PerplexityBot, Google-Extended, Applebot-Extended, CCBot, Bytespider: find the group that names the agent, else the `*` group; the crawler is blocked when that group disallows `/` or any key page path. One row per crawler with the matched line. A 404 on `robots.txt` allows everything: pass, evidence "404, no rules". Pass only when all eight are allowed.

Quick look at the groups and their rules:

```bash
curl -s https://corbelhook.dev/robots.txt | grep -inE '^(user-agent|allow|disallow):'
```

### 2. llms.txt
Plain fetch `/llms.txt`. Pass when status is 200, the body is markdown with an H1, and every key page appears as a link followed by a one-line description. Evidence: status, the key pages missing from it.

### 3. llms-full.txt or markdown pages
Plain fetch `/llms-full.txt`. Pass on 200 with the text of the key pages. Otherwise, for each key page, try `<url>.md`, then a `<link rel="alternate" type="text/markdown">` in the page head; pass when every key page has one. Evidence: which key pages have no markdown version.

### 4. Sitemap
Find the sitemap from the `Sitemap:` line in `robots.txt`, else `/sitemap.xml`. Pass when it parses as a valid sitemap or sitemap index, every URL returns 200 without a redirect, and every `<url>` has `<lastmod>`. Check every URL up to 2,000; beyond that, all key pages plus a random 500, and say so. Evidence: counts of non-200 URLs with the first five listed, count of URLs missing lastmod.

### 5. Canonical tags
For every indexable page checked in 4 (no `noindex`): exactly one `<link rel="canonical">`, absolute, pointing at a URL that returns 200 and is not itself redirected. Evidence: pages with none, with two, or pointing at a redirect.

### 6. Organization schema
Parse JSON-LD on the home page. Pass when an `Organization` (or subtype) has `name`, `url`, `logo` and a non-empty `sameAs`. Evidence: the properties present and missing.

### 7. Product or SoftwareApplication schema
On each product page: a `Product` or `SoftwareApplication` (or `WebApplication`) node. When pricing is public, `offers` with `price` and `priceCurrency`. The price clause is not applicable when pricing is not public. Evidence per page.

### 8. FAQPage schema
FAQ content means a section of question headings with answers. Not applicable when no key page has one. Pass when every page with FAQ content has a `FAQPage` node whose questions match the visible ones.

### 9. Article schema on blog posts
The twenty most recent posts from the sitemap or blog index. Pass when each has `Article`, `BlogPosting` or `TechArticle` with `author` and `datePublished`. Not applicable with no blog.

### 10. BreadcrumbList schema
Pages two or more path segments deep among the key pages and the sampled sitemap URLs. Pass when each has a `BreadcrumbList` whose last item matches the page.

### 11. Answer-first structure
One model call per key page with the first 50 words of the main content from the plain fetch and two questions: does it say what this is, and does it say who it is for. Evidence: the 50 words quoted and the answer to each question. Pass when every key page answers both.

### 12. FAQ coverage
Needs `aiVisibility.sets`; without it the check is not run. For each `problem_aware` prompt, search the site's pages (sitemap text from 4) for a page that answers it, then one model call per candidate page to confirm the page answers the prompt in words that match the prompt's terms. Pass when every problem-aware prompt has a page. Evidence: the prompts with no page.

### 13. Comparison pages
For each competitor in `list_competitors`, a page whose URL or title contains the competitor's name with "vs", "versus", "alternative" or "compare". Evidence: the URL found per competitor or "none".

### 14. Pricing without JavaScript
Plain fetch the pricing page. Pass when the raw HTML contains a `<table>`, `<ul>` or `<ol>` holding at least one plan name and one number with a currency or "free". Not applicable when the site has no public pricing ("contact sales" only). Evidence: the matched plan line.

### 15. Main content without JavaScript
For each key page, compare the plain fetch's visible text with the rendered text. Pass when the plain fetch contains the H1 and at least 80 percent of the rendered main-content words. Evidence: the ratio per page and the pages below it.

### 16. Core Web Vitals
Home page plus the top three landing pages, measured in the browser adapter on a mobile profile. Thresholds: LCP at or under 2.5 s, CLS at or under 0.1, and INP at or under 200 ms. A lab run cannot measure INP, so Total Blocking Time at or under 200 ms stands in for it and the evidence says "lab, TBT for INP". Evidence: the three numbers per page.

### 17. Headings outline
One model call per key page with the heading list. Pass when there is exactly one H1 and the H2s read as questions or claims rather than labels ("Features", "More"). Evidence: the heading list for failing pages.

### 18. Author pages
Not applicable when no blog post carries a named byline. Pass when every named author links to an author page with a bio and `sameAs` links (in a `Person` node or as profile links). Evidence: authors without a page.

### 19. Internal links within two clicks
Breadth-first over internal links in the plain fetch of the home page, depth two. Pass when every key page is reached. Evidence: key pages not reached and their depth.

### 20. Agent-facing surfaces
Not applicable when the product has no API (context or the person says so). Otherwise pass when at least one is reachable from the site: a public API reference, an OpenAPI spec (`/openapi.json`, `/openapi.yaml` or linked from the docs), or an MCP server listing. Evidence: the URL found.

## Fix forms

| Check | Fix drafted |
|---|---|
| 1 | a `robots.txt` diff against the file in the repo |
| 2 | a complete `llms.txt` with every key page and a one-line description each |
| 3 | `llms-full.txt` content, or the build change that emits `.md` versions |
| 4, 5, 19 | the sitemap, canonical or navigation change, as a diff |
| 6 to 10 | a JSON-LD block with the site's real values, and the template file it goes in |
| 11 | a rewritten first paragraph in `brandVoice`, claims only from `proofPoints` |
| 12 | a list of prompts with the page each should be answered on, or a brief for a new page |
| 13 | a comparison-page brief per missing competitor |
| 14, 15 | the rendering change (server-render the pricing table or the page) |
| 16 | a task for the site owner with the failing metric and the element responsible |
| 17, 18, 20 | the heading rewrite, the author page content, or the link to the API reference |

Example robots fix:

```diff
 User-agent: CCBot
-Disallow: /
+Allow: /
```

Example Organization block:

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

## Recording

`record_aeo_audit(site, checks[])`, one entry per check:

```json
{ "number": 2, "name": "llms.txt present and lists key pages", "pass": false, "evidence": "GET https://corbelhook.dev/llms.txt returned 404" }
```

`pass` is `null` for not applicable and not run, with the reason as evidence. Then `record_metrics`:

```json
[
  { "source": "visibility", "metric": "aeo_passes", "value": 12, "unit": "checks", "period": "point", "captured_at": "2026-11-27T10:00:00Z", "run_id": "run_a90e13" },
  { "source": "visibility", "metric": "aeo_applicable", "value": 18, "unit": "checks", "period": "point", "captured_at": "2026-11-27T10:00:00Z", "run_id": "run_a90e13" }
]
```

## Cost

Page fetches, plus one model call per page for checks 11, 12 and 17.
