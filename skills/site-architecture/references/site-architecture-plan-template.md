# Site architecture plan template

The skeleton every run of `site-architecture` fills. Starting structures by site type are in `site-type-templates.md`, navigation patterns in `navigation-patterns.md`, Mermaid starters in `mermaid-templates.md`, and platform and migration detail in `platforms-and-migration.md`. Each section has four parts: **Purpose**, **Length**, **Structure** and **Voice notes**.

## Title block

- **Purpose:** tells the approver in one glance which site, type and audiences this plan covers.
- **Length:** 20 to 50 words.
- **Structure:** `# Site architecture: <site>`, then one line: site type, new or restructure, audience slugs, date, owner, Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. Goals and constraints

- **Purpose:** the approver checks the plan against what the site is for before reading its structure.
- **Length:** 80 to 200 words.
- **Structure:** a short paragraph, then a table:

  | Item | Value |
  |---|---|
  | Top three goals | |
  | Audiences and what each does on the site | |
  | Platform and constraints | |
  | Five most important pages | |
  | URLs that must be preserved | |

- **Voice notes:** goals are measurable site jobs (trial starts, organic visits, docs searches), not adjectives. Audience tasks use `customerLanguage`.

## 2. Page hierarchy

- **Purpose:** the team sees every page and its parent at a glance.
- **Length:** 100 to 400 words plus the tree.
- **Structure:** an ASCII tree in a code block, with the URL at each node, no more than three levels from the homepage for important pages, followed by a sentence on flat versus deep and why.
- **Voice notes:** the sentence states the reason from the page count and goals. Must not exceed three clicks to any page listed in the five most important.

## 3. What each page is for

- **Purpose:** the writer of `site-copy` knows each page's job before drafting it.
- **Length:** 150 to 500 words plus the table.
- **Structure:** a table, one row per page or page type:

  | Page | Audience | Job | Primary action | Messaging pillar | Status |
  |---|---|---|---|---|---|

  `Status` is exists, rewrite, new or remove.
- **Voice notes:** `Job` is one sentence in the audience's words. Each page has one primary action.

## 4. Visual sitemap

- **Purpose:** a visual of the hierarchy and navigation zones for review.
- **Length:** the diagram, plus 0 to 60 words.
- **Structure:** one `mermaid` code block using `graph TD`, with subgraphs for header, footer and docs where they help.
- **Voice notes:** every node matches a row in section 3. The block must render as written.

## 5. URL map

- **Purpose:** the engineer builds routes and redirects from one table.
- **Length:** the table, plus 60 to 150 words of URL rules.
- **Structure:** a table:

  | Page | URL | Parent | Nav location | Priority |
  |---|---|---|---|---|

  Rules list: hyphens, lowercase, one trailing-slash policy, no dates or IDs, breadcrumbs mirror the path.
- **Voice notes:** states the trailing-slash policy once. URLs are readable words.

## 6. Navigation spec

- **Purpose:** the designer and engineer build header, footer and breadcrumbs.
- **Length:** 150 to 350 words.
- **Structure:** three parts: header items in order with the CTA rightmost (four to seven items); footer columns (Product, Resources, Company, Legal, or the workspace's own) with their links; breadcrumb format and where it appears. A sidebar list when docs are in scope.
- **Voice notes:** labels come from `wordsToUse` and `customerLanguage`; must not use `wordsToAvoid`.

## 7. Internal linking plan

- **Purpose:** the content owner links pages so none is an orphan and key pages get the most links.
- **Length:** 120 to 350 words plus the table.
- **Structure:** a table of hubs and spokes, then a list of cross-section links:

  | Hub | Spokes | Cross-section links | Inbound links to add |
  |---|---|---|---|

  For a restructure, add an orphan list.
- **Voice notes:** anchor text is descriptive. Names the page, not "somewhere".

## 8. Migration and redirects

- **Purpose:** the engineer keeps every old URL working.
- **Length:** 0 to 300 words plus the table. Leave out for a new site.
- **Structure:** a table:

  | Old URL | New URL | Redirect | Note |
  |---|---|---|---|

  Covers every URL the person asked to preserve and every URL that changes.
- **Voice notes:** every changed URL has a 301. Names the source of the old URL list.

## Open decisions

- **Purpose:** what a person has to choose before the build or the copy starts.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
