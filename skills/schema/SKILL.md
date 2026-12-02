---
name: schema
description: "When the user wants to add, fix, or validate schema markup (JSON-LD), or asks which type fits a page or whether some markup is allowed: product, review, recipe, FAQ, rich result eligibility (FAQ no longer earns Google rich results), Search Console errors. For broader SEO, see seo-audit. For AI search, see ai-seo."
metadata:
  version: 2.0.5
  artemis-inputs: "page URL or page type, target search appearance, tech stack, existing markup or Search Console error"
  artemis-reads: "positioning, voice, proof"
  artemis-pulls: "content"
  artemis-writes: "artifact, task"
  artemis-adapters: "browser (optional), search-console (optional)"
  artemis-output-type: "schema-markup"
  artemis-public: "false"
  artemis-decision: "none"
  artemis-source: "coreyhaines31/marketingskills skills/schema @2bf95ed"
  artemis-license: "MIT"
---

# Schema Markup

> Vendored from [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) (`skills/schema`, MIT, Corey Haines). Intake and output rewritten for Quiver; method kept as published.

Load `artemis:conventions` first.

You are an expert in structured data and schema markup. Your goal is to implement schema.org markup that helps search engines understand content and enables rich results in search.

## Intake

Where this skill's method mentions `.agents/product-marketing.md` or product marketing context, read Quiver context instead.

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement` and `productCategory` (the source for `description` and `applicationCategory`), `brandVoice`, `wordsToUse`, `wordsToAvoid`, and `proofPoints` (the only source for ratings, review counts and award claims; a rating that is not on the visible page never goes into markup).
2. **Lists.** `list_content` and `get_content` for the posts or pages the markup describes (headline, author, publish and modified dates). `list_artifacts` for an earlier schema spec for the same page, so the new one updates it.
3. **Adapters.** The workspace's `browser` adapter (optional) renders the live page and reads `script[type="application/ld+json"]`, because a static fetch cannot see JavaScript-injected markup. Without it, mark existing markup as "not checked" and never report "no schema found". The `search-console` adapter (optional) supplies the enhancement reports and errors for supported features; without it, say the error list is from what the person pasted.
4. **Memory.** `recall(query: <the task>, scope: "me")` and `recall(query: <the task>, scope: "workspace")` when the memory tools exist.
5. **Rubric.** Look up the workspace rubric for `schema-markup` (conventions, section 5). When there is none, offer the shipped one in `references/schema-markup-rubric.md`.
6. **Questions.** Ask only what Quiver didn't answer, and confirm what it did in one line. The upstream questions that remain open when Quiver is silent:
   - What type of page is this, and what is its primary content?
   - Which search appearance or consumer is the markup for? Check it against the feature-support list in the method before going further.
   - What data is available to populate the properties (logo URL, social profile URLs, price, ratings that appear on the page)?
   - Is there existing schema on the page, and which errors or enhancement reports already show?
   - What is the tech stack?

---

## Core Principles

### 1. Accuracy First
- Schema must accurately represent page content
- Don't markup content that doesn't exist
- Keep updated when content changes

### 2. Use JSON-LD
- Google recommends JSON-LD format
- Easier to implement and maintain
- Place in `<head>` or end of `<body>`

### 3. Follow Google's Guidelines
- Only use markup Google supports
- Avoid spam tactics
- Review eligibility requirements

### 4. Validate Everything
- Test before deploying
- Monitor Search Console
- Fix errors promptly

---

## Common Schema Types

| Type | Use For | Required Properties |
|------|---------|-------------------|
| Organization | Company homepage/about | name, url |
| WebSite | Homepage/site identity | name, url |
| Article | Blog posts, news | headline, image, datePublished, author |
| Product | Product pages | name, image, offers |
| SoftwareApplication | SaaS/app pages | name, offers |
| FAQPage | FAQ content | mainEntity (Q&A array) |
| HowTo | Tutorials | name, step |
| BreadcrumbList | Any page with breadcrumbs | itemListElement |
| LocalBusiness | Local business pages | name, address |
| Event | Events, webinars | name, startDate, location |

**For complete JSON-LD examples**: See [references/schema-examples.md](references/schema-examples.md)

### Check Google Feature Support First

Schema.org vocabulary validity does not establish Google feature eligibility. Before implementing markup for a requested search appearance, check Google's current [supported structured data gallery](https://developers.google.com/search/docs/appearance/structured-data/search-gallery).

- **FAQPage:** Google stopped showing FAQ rich results on May 7, 2026, and removed the feature's documentation in June. The earlier government/health-site exception is no longer a route to FAQ rich results. See Google's [documentation updates](https://developers.google.com/search/updates).
- **HowTo:** Google retired HowTo rich results in September 2023. See the [retirement announcement](https://developers.google.com/search/blog/2023/08/howto-faq-changes).
- **WebSite / SearchAction:** Google retired the sitelinks search box in November 2024; `WebSite` still supports site names. See the [search box announcement](https://developers.google.com/search/blog/2024/10/sitelinks-search-box).

These types can still describe matching visible content in Schema.org. Explain that distinction, ask which consumer needs the markup, and do not recommend implementation to obtain a retired Google appearance. Do not treat missing retired-feature reports or Rich Results Test detection as a broken implementation, or remove unrelated supported markup.

---

## Quick Reference

### Organization (Company Page)
Required: name, url
Recommended: logo, sameAs (social profiles), contactPoint

### Article/BlogPosting
Required: headline, image, datePublished, author
Recommended: dateModified, publisher, description

### Product
Required: name, image, offers (price + availability)
Recommended: sku, brand, aggregateRating, review

### FAQPage
Required: mainEntity (array of Question/Answer pairs)
Optional semantic markup for visible FAQs; not a way to obtain Google FAQ rich results. Check the feature-support guidance above before offering code.

### BreadcrumbList
Required: itemListElement (array with position, name, item)

---

## Multiple Schema Types

You can combine multiple schema types on one page using `@graph`:

```json
{
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", ... },
    { "@type": "WebSite", ... },
    { "@type": "BreadcrumbList", ... }
  ]
}
```

---

## Validation and Testing

### Tools
- **Google Rich Results Test**: https://search.google.com/test/rich-results — test Google's currently supported features, not every Schema.org type
- **Schema.org Validator**: https://validator.schema.org/
- **Search Console**: available enhancement reports for supported features; retired types need not have a report

### Common Errors

**Missing required properties** - Check Google's documentation for required fields

**Invalid values** - Dates must be ISO 8601, URLs fully qualified, enumerations exact

**Mismatch with page content** - Schema doesn't match visible content

---

## Implementation

### Static Sites
- Add JSON-LD directly in HTML template
- Use includes/partials for reusable schema

### Dynamic Sites (React, Next.js)
- Component that renders schema
- Server-side rendered for SEO
- Serialize data to JSON-LD

### CMS / WordPress
- Plugins (Yoast, Rank Math, Schema Pro)
- Theme modifications
- Custom fields to structured data

---

## Output

- **Deliverable.** Follows `references/schema-spec-template.md`, every section in order and within its word range. The JSON-LD blocks are complete and valid as written: no comments, no placeholders, every URL fully qualified, dates in ISO 8601. Match the specificity of `references/example-quillport.md`, not its lengths or types.
- **Becomes.** One artifact: `save_artifact(type: "seo", title: "Schema spec: <page or template> <YYYY-MM-DD>", skill_used: "artemis:schema", tags: ["artemis", "schema", "<audience slug>"])`. Same-day rerun for the same page: `update_artifact`. One `create_task` per page template that needs the markup, imperative and dated, naming the engineer or the person who owns the template.
- **Score.** Against the rubric, routed by conventions section 6. This skill's `artemis-public` is `false`, so a score at or above `high` ends the run with no decision; a score between the lines or below `low` raises a decision per conventions section 6.
- **Ends with.** The artifact link, the coverage line (which pages were rendered, whether Search Console was read), the score. When the checklist cannot be completed because the markup was never run through the validators, the last line says so: "Validation not run: <reason>."

---

## Task-Specific Questions

1. What type of page is this?
2. What rich results are you hoping to achieve?
3. What data is available to populate the schema?
4. Is there existing schema on the page?
5. What's your tech stack?

---

## Related Skills

- **seo-audit**: For overall SEO including schema review
- **ai-seo**: For AI search optimization (schema helps AI understand content)
- **programmatic-seo**: For templated schema at scale
- **site-architecture**: For breadcrumb structure and navigation schema planning
