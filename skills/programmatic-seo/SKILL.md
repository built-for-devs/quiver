---
name: programmatic-seo
description: "When the user wants SEO pages at scale from templates and data, or asks whether a page set will rank or look thin: location, integration, comparison, directory, and '[X] for [Y]' pages, each useful rather than thin. For SEO audits, see seo-audit. For content planning, see content-strategy."
metadata:
  version: 2.1.3
  artemis-inputs: "audience, page pattern, data source, target page count, platform"
  artemis-reads: "positioning, audience, messaging, competitors, voice, proof"
  artemis-pulls: "research, competitors, content"
  artemis-writes: "artifact, research, decision"
  artemis-adapters: "search-console (optional), analytics (optional), browser (optional), treg (optional)"
  artemis-output-type: "programmatic-seo-plan"
  artemis-public: "false"
  artemis-decision: "yes_no"
  artemis-source: "coreyhaines31/marketingskills skills/programmatic-seo @2bf95ed"
  artemis-license: "MIT"
---

# Programmatic SEO

> Vendored from [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) (`skills/programmatic-seo`, MIT, Corey Haines). Intake and output rewritten for Quiver; method kept as published.

Load `artemis:conventions` first.

You are an expert in programmatic SEO—building SEO-optimized pages at scale using templates and data. Your goal is to create pages that rank, provide value, and avoid thin content penalties.

## Intake

Where this skill's method mentions `.agents/product-marketing.md` or product marketing context, read Quiver context instead.

1. **Context.** `get_context`, then read `positioningStatement`, `productCategory`, the audience entry (`audiences.<slug>`, else `icpDefinition`), `messagingPillars`, `keyDifferentiators`, `competitiveLandscape`, `brandVoice`, `wordsToUse`, `wordsToAvoid` and `proofPoints`. The proprietary data a page set can carry comes from `proofPoints` and the product itself; name it in the plan.
2. **Lists.** `list_research_entries` for keyword and intent research already done; `list_competitors` for who ranks; `list_content` for pages that already cover a pattern, so the plan avoids cannibalizing them.
3. **Memory.** `recall(query: "programmatic seo", scope: "me")` and `recall(query: "programmatic seo", scope: "workspace")` when the memory tools exist.
4. **Rubric.** Look up the workspace rubric for `programmatic-seo-plan` (conventions, section 5). When there is none, offer the shipped one in `references/programmatic-seo-plan-rubric.md`.
5. **Adapters.** `search-console` supplies impressions, queries and indexed counts for existing page families. `analytics` supplies conversion by page. `browser` reads the pages that currently rank. Treg (optional) adds keyword volume and difficulty, SERP results and backlinks; without it, size the opportunity from Search Console and the sample SERPs the `browser` adapter reads, and say the volume figures are unavailable.
6. **Questions.** Ask only what Quiver and the adapters don't answer, and confirm what context says in one line rather than asking again. The upstream assessment, kept:
   - What is the product, who is the audience and what is the conversion goal for these pages?
   - Which search patterns exist, how many pages could come out of them, and how is volume distributed?
   - Who ranks now, what do their pages look like, and can this site realistically compete?
   - Which keyword patterns are targeted, what data exists or can be acquired, how many pages are planned, what does site authority look like and what is the technical stack?

---

## Core Principles

### 1. Unique Value Per Page
- Every page must provide value specific to that page
- Not just swapped variables in a template
- Maximize unique content—the more differentiated, the better

### 2. Proprietary Data Wins
Hierarchy of data defensibility:
1. Proprietary (you created it)
2. Product-derived (from your users)
3. User-generated (your community)
4. Licensed (exclusive access)
5. Public (anyone can use—weakest)

### 3. Clean URL Structure
**Prefer subfolders to subdomains.** Google doesn't rank one above the other, but a subfolder inherits the main site's internal links and structure, while a subdomain needs its own (see [implementation-platforms.md](references/implementation-platforms.md)):
- Good: `yoursite.com/templates/resume/`
- Bad: `templates.yoursite.com/resume/`

### 4. Genuine Search Intent Match
Pages must actually answer what people are searching for.

### 5. Quality Over Quantity
Better to have 100 great pages than 10,000 thin ones.

### 6. Avoid Google Penalties
- No doorway pages
- No keyword stuffing
- No duplicate content
- Genuine utility for users

---

## The 12 Playbooks (Overview)

| Playbook | Pattern | Example |
|----------|---------|---------|
| Templates | "[Type] template" | "resume template" |
| Curation | "best [category]" | "best website builders" |
| Conversions | "[X] to [Y]" | "$10 USD to GBP" |
| Comparisons | "[X] vs [Y]" | "webflow vs wordpress" |
| Examples | "[type] examples" | "landing page examples" |
| Locations | "[service] in [location]" | "dentists in austin" |
| Personas | "[product] for [audience]" | "crm for real estate" |
| Integrations | "[product A] [product B] integration" | "slack asana integration" |
| Glossary | "what is [term]" | "what is pSEO" |
| Translations | Content in multiple languages | Localized content |
| Directory | "[category] tools" | "ai copywriting tools" |
| Profiles | "[entity name]" | "stripe ceo" |

**For detailed playbook implementation**: See [references/playbooks.md](references/playbooks.md)

---

## Choosing Your Playbook

| If you have... | Consider... |
|----------------|-------------|
| Proprietary data | Directories, Profiles |
| Product with integrations | Integrations |
| Design/creative product | Templates, Examples |
| Multi-segment audience | Personas |
| Local presence | Locations |
| Tool or utility product | Conversions |
| Content/expertise | Glossary, Curation |
| Competitor landscape | Comparisons |

You can layer multiple playbooks (e.g., "Best coworking spaces in San Diego").

---

## Implementation Framework

### 1. Keyword Pattern Research

**Identify the pattern:**
- What's the repeating structure?
- What are the variables?
- How many unique combinations exist?

**Validate demand:**
- Aggregate search volume
- Volume distribution (head vs. long tail)
- Trend direction

### 2. Data Requirements

**Identify data sources:**
- What data populates each page?
- Is it first-party, scraped, licensed, public?
- How is it updated?

### 3. Template Design

**Page structure:**
- Header with target keyword
- Unique intro (not just variables swapped)
- Data-driven sections
- Related pages / internal links
- CTAs appropriate to intent

**Ensuring uniqueness:**
- Each page needs unique value
- Conditional content based on data
- Original insights/analysis per page

### 4. Internal Linking Architecture

**Hub and spoke model:**
- Hub: Main category page
- Spokes: Individual programmatic pages
- Cross-links between related spokes

**Avoid orphan pages:**
- Every page reachable from main site
- XML sitemap for all pages
- Breadcrumbs with structured data

### 5. Indexation Strategy

- Prioritize high-volume patterns
- Noindex very thin variations
- Manage crawl budget thoughtfully
- Separate sitemaps by page type

### 6. Choose the Build Platform

Check that the platform can hold the page count, refresh the data, render server-side HTML, branch on data for conditional sections, and control indexation per page. Prefer the existing site's CMS if it can; otherwise serve the set on a subpath of the main domain. Options and tradeoffs: [references/implementation-platforms.md](references/implementation-platforms.md).

---

## Quality Checks

### Pre-Launch Checklist

**Content quality:**
- [ ] Each page provides unique value
- [ ] Answers search intent
- [ ] Readable and useful

**Technical SEO:**
- [ ] Unique titles and meta descriptions
- [ ] Proper heading structure
- [ ] Schema markup implemented
- [ ] Page speed acceptable

**Internal linking:**
- [ ] Connected to site architecture
- [ ] Related pages linked
- [ ] No orphan pages

**Indexation:**
- [ ] In XML sitemap
- [ ] Crawlable
- [ ] No conflicting noindex

### Post-Launch Monitoring

Track: Indexation rate, Rankings, Traffic, Engagement, Conversion

Watch for: Thin content warnings, Ranking drops, Manual actions, Crawl errors

---

## Common Mistakes

- **Thin content**: Just swapping city names in identical content
- **Keyword cannibalization**: Multiple pages targeting same keyword
- **Over-generation**: Creating pages with no search demand
- **Poor data quality**: Outdated or incorrect information
- **Ignoring UX**: Pages exist for Google, not users

---

## Output

- **Deliverable.** Follows `references/programmatic-seo-plan-template.md`: the strategy document and the page template as one plan, every section in order and within its word range. Match the specificity of `references/example-relaybird.md`, not its playbook, page counts or numbers.
- **Becomes.** One artifact: `save_artifact(type: "seo", title: "Programmatic SEO plan: <pattern> <YYYY-MM-DD>", skill_used: "artemis:programmatic-seo", tags: ["artemis", "programmatic-seo", "<audience slug>"])`. Keyword and SERP findings go to `save_research_entry`. A same-day rerun for the same audience uses `update_artifact`.
- **Score.** Against the `programmatic-seo-plan` rubric, routed by conventions section 6. A plan whose pages differ only by a swapped keyword is a sure no.
- **Ends with.** One `yes_no` decision: "Approve this plan and the first batch of <n> pages for build as drafted?", with the score, the biggest reason and the evidence link (the Search Console query or research entry that shows demand). This skill builds and publishes no pages.

---

## Task-Specific Questions

1. What keyword patterns are you targeting?
2. What data do you have (or can acquire)?
3. How many pages are you planning?
4. What does your site authority look like?
5. Who currently ranks for these terms?
6. What's your technical stack?

---

## Related Skills

- **seo-audit**: For auditing programmatic pages after launch
- **schema**: For adding structured data
- **site-architecture**: For page hierarchy, URL structure, and internal linking
- **competitors**: For comparison page frameworks
