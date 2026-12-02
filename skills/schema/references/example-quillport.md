# Example: Schema spec for Quillport

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Quillport is an invented company: an invoicing API for marketplaces. Its domain, `quillport.example`, is a placeholder that cannot resolve.

## Title block

# Schema spec: homepage and blog post template

URL: `https://quillport.example/` and `/blog/<slug>` · 2026-11-24 · Owner: Dara Okafor (web engineer) · Quiver: artifact `Schema spec: homepage and blog template 2026-11-24`

## 1. Scope and current state

Two templates are in scope. The homepage describes the company and the product. Blog posts come from Quiver content records of type `blog_post`, so author and dates are known.

| Page or template | Primary content | Existing markup | How it was checked |
|---|---|---|---|
| Homepage | Product summary, pricing link | Organization from a Yoast-style plugin | Rendered with the browser adapter |
| Blog post | Article with author | None | Rendered with the browser adapter |
| `/docs/faq` | 18 questions | FAQPage | Rendered with the browser adapter |

## 2. Feature support check

| Type | Target consumer | Google feature status | Decision |
|---|---|---|---|
| Organization | Google (name, logo in knowledge panel) | Supported, Organization docs | Implement |
| WebSite | Google site name | Supported for site names; sitelinks search box retired Nov 2024 | Implement without SearchAction |
| SoftwareApplication | Google | Supported when `offers` are present | Implement |
| Article | Google | Supported | Implement |
| BreadcrumbList | Google | Supported | Implement |
| FAQPage | None identified | FAQ rich results stopped 7 May 2026 | Keep the existing markup as semantic markup only; no new work |

## 3. Markup

Homepage, one `@graph` in the `head`:

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://quillport.example/#organization",
      "name": "Quillport",
      "url": "https://quillport.example/",
      "logo": "https://quillport.example/assets/logo-512.png",
      "sameAs": [
        "https://github.com/quillport",
        "https://www.linkedin.com/company/quillport"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://quillport.example/#website",
      "name": "Quillport",
      "url": "https://quillport.example/",
      "publisher": { "@id": "https://quillport.example/#organization" }
    },
    {
      "@type": "SoftwareApplication",
      "name": "Quillport",
      "applicationCategory": "DeveloperApplication",
      "operatingSystem": "Web",
      "description": "An invoicing API for marketplaces that pay out to sellers.",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      }
    }
  ]
}
```

| Property | Source on the page | Value rule |
|---|---|---|
| `name`, `url` | Header and footer | Match the visible brand name exactly |
| `logo` | Header image file | 512 px PNG at an absolute URL |
| `sameAs` | Footer links | Only profiles linked in the footer |
| `description` | Hero subheading | Same sentence as the page |
| `offers.price` | Pricing page "Free" tier | `0` while the free tier is listed on `/pricing` |

Blog post template, one `@graph` per post, values filled from the Quiver content record:

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "headline": "How marketplaces reconcile partial refunds",
      "image": "https://quillport.example/blog/partial-refunds/cover.png",
      "datePublished": "2026-10-14",
      "dateModified": "2026-11-02",
      "author": { "@type": "Person", "name": "Mateo Silva" },
      "publisher": { "@id": "https://quillport.example/#organization" }
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Blog", "item": "https://quillport.example/blog" },
        { "@type": "ListItem", "position": 2, "name": "How marketplaces reconcile partial refunds" }
      ]
    }
  ]
}
```

## 4. Validation

| Check | Tool | Result |
|---|---|---|
| Valid syntax and types | Schema.org Validator | Pass on both blocks |
| Supported features | Rich Results Test | Not run: staging URLs are behind login; run on the preview link |
| Required-property errors | Rich Results Test | Not run, same reason |
| Match to visible content | Manual, against the rendered page | Pass |
| Enhancement reports | Search Console | Not run: no `search-console` adapter connected |

## 5. Implementation notes

- Stack: Next.js app router. Render each `@graph` in a server component with `JSON.stringify` inside a `script` tag of type `application/ld+json`.
- Replace the plugin's Organization block on the homepage so the entity appears once.
- Author, dates and headline come from the content record; re-render when `dateModified` changes.

## Open decisions

1. Keep the `/docs/faq` FAQPage markup or remove it. Recommend: keep, since it matches visible content and costs nothing to maintain.
2. Add `aggregateRating` to SoftwareApplication. Recommend: skip, because no reviews appear on the page and `proofPoints` holds none.
