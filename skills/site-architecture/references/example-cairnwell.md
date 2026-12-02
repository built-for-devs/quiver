# Example: Site architecture plan for Cairnwell

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Cairnwell is an invented company: a hosted scheduler for recurring jobs, sold to backend engineers and to engineering managers. The domain `cairnwell.example` cannot resolve.

## Title block

# Site architecture: cairnwell.example

SaaS marketing site with docs · restructure · audiences backend-engineer, eng-manager · 2026-11-24 · Owner: Naledi Dube (marketing) · Quiver: artifact `Site architecture: cairnwell.example 2026-11-24`

## 1. Goals and constraints

The current site grew by adding pages to the header. Research entry "Engineer site walkthroughs, October" reports that engineers cannot find retry behavior from the header, and `/features` links to nothing deeper.

| Item | Value |
|---|---|
| Top three goals | Trial starts; organic visits to docs and guides; fewer support questions about retries |
| Audiences and what each does | Backend engineer: checks retry and failure behavior, reads docs. Engineering manager: checks pricing, security, uptime history |
| Platform and constraints | Webflow for marketing pages, a separate docs subdomain on a docs host |
| Five most important pages | Home, Pricing, Docs home, Retries guide, Security |
| URLs that must be preserved | `/features`, `/pricing`, `/blog/*` |

## 2. Page hierarchy

```
/                         Home
├── /product              Product overview
│   ├── /product/retries
│   ├── /product/schedules
│   └── /product/alerts
├── /pricing
├── /customers
├── /security
├── /guides               Hub
│   └── /guides/{slug}    Spokes
├── /blog
└── docs.cairnwell.example   Docs (separate host)
```

Two levels below the homepage cover the whole marketing site, because it has 31 pages. A deeper tree would add clicks without grouping anything.

## 3. What each page is for

| Page | Audience | Job | Primary action | Messaging pillar | Status |
|---|---|---|---|---|---|
| Home | Both | Say what Cairnwell runs and for whom | Start free | Jobs that always run | Rewrite |
| `/product` | Both | Show the three capabilities with one link each | Open a capability page | Jobs that always run | New |
| `/product/retries` | Backend engineer | Explain retry and backoff behavior with an example | Start free | Failures you can see | Rewrite from `/features` |
| `/pricing` | Eng manager | Show plans and what each limit means | Start free | Predictable cost | Exists |
| `/security` | Eng manager | Answer review questions in one place | Download the report | Safe by default | New |
| `/guides` | Backend engineer | Collect long-form guides on one topic | Open a guide | Failures you can see | New |

## 4. Visual sitemap

```mermaid
graph TD
  Home["Home /"] --> Product["Product /product"]
  Home --> Pricing["Pricing /pricing"]
  Home --> Customers["Customers /customers"]
  Home --> Security["Security /security"]
  Home --> Guides["Guides /guides"]
  Home --> Blog["Blog /blog"]
  Product --> Retries["Retries /product/retries"]
  Product --> Schedules["Schedules /product/schedules"]
  Product --> Alerts["Alerts /product/alerts"]
  Guides --> Guide["Guide /guides/slug"]
  Home --> Docs["Docs docs.cairnwell.example"]
```

## 5. URL map

| Page | URL | Parent | Nav location | Priority |
|---|---|---|---|---|
| Home | `/` | none | Logo | High |
| Product | `/product` | Home | Header | High |
| Retries | `/product/retries` | Product | Header dropdown | High |
| Pricing | `/pricing` | Home | Header | High |
| Guides | `/guides` | Home | Header | Medium |
| Security | `/security` | Home | Footer | Medium |

Rules: lowercase, hyphens, no trailing slash, no dates in blog URLs, breadcrumbs mirror the path.

## 6. Navigation spec

- **Header, in order:** Product, Guides, Pricing, Docs, Blog, then the "Start free" button on the right. Five items and a CTA.
- **Footer:** Product (Retries, Schedules, Alerts), Resources (Guides, Blog, Docs), Company (Customers, Security), Legal (Privacy, Terms).
- **Breadcrumbs:** on every page below the header: `Product > Retries`.

## 7. Internal linking plan

| Hub | Spokes | Cross-section links | Inbound links to add |
|---|---|---|---|
| `/guides` | 9 guides | Each guide links to the matching `/product/*` page | `/product/retries` from 6 blog posts |
| `/product` | Retries, Schedules, Alerts | Retries links to the Security page for audit logs | Home links to all three |

Orphans from the audit: `/old-onboarding-tips` and `/launch-week`.

## 8. Migration and redirects

| Old URL | New URL | Redirect | Note |
|---|---|---|---|
| `/features` | `/product` | 301 | Source: Webflow sitemap export, 2026-11-22 |
| `/features/retry-logic` | `/product/retries` | 301 | |
| `/old-onboarding-tips` | `/guides/first-job` | 301 | Orphan, merged |

## Open decisions

1. Move docs onto the main domain at `/docs`. Recommend: keep the separate host, since the docs platform does not support a path prefix.
2. Skip a `/compare` section. Recommend: skip, because `competitors` plans comparison pages.
