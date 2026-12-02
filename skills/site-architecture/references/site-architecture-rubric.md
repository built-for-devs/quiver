---
output_type: site-architecture
audience: any
shipped: true
high: 8
low: 5
---

# Site architecture rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file. Dimensions come from the hierarchy, navigation, URL, internal linking and output sections in `SKILL.md`.

Score each dimension 0 to 5 from the plan alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Hierarchy and depth
**What's scored:** whether important pages sit within three clicks of the homepage, the flat or deep choice is reasoned from page count, and nesting stays shallow.

**Score guide:**
- 0 = no hierarchy, or key pages four or more levels down
- 2 = a tree exists; depth is not checked against the important pages
- 4 = important pages are within three clicks; the flat or deep reason is stated
- 5 = every page in the five most important is within three clicks, and the tree shows the reason for each level

**Maps to:** First Impression.

### 2. Page purpose from positioning and audience
**What's scored:** whether each page has an audience, one job and one primary action drawn from context, and pages with no audience are cut.

**Score guide:**
- 0 = pages listed with no purpose
- 2 = purposes written in generic terms
- 4 = every page has an audience, job and action; a few repeat each other
- 5 = every page ties to a messaging pillar and an audience task, and removed pages say why

**Maps to:** Discovery.

### 3. Navigation
**What's scored:** whether the header has four to seven items with the CTA rightmost, the footer is grouped, breadcrumbs mirror the path, and labels use the audience's words.

**Score guide:**
- 0 = no navigation spec
- 2 = header only; labels are internal jargon
- 4 = header, footer and breadcrumbs specified; one label is off
- 5 = header, footer, breadcrumbs and any sidebar specified, labels from `customerLanguage`, CTA placement stated

**Maps to:** First Impression.

### 4. URL structure
**What's scored:** whether URLs are readable, lowercase, hyphenated, consistent in trailing slash, without dates or IDs, and aligned with the hierarchy and breadcrumbs.

**Score guide:**
- 0 = no URL map
- 2 = map exists; mixed patterns or IDs
- 4 = consistent patterns; one page type breaks the rule
- 5 = one pattern per page type, a stated trailing-slash policy, and every URL matches its breadcrumb

**Maps to:** Cross-cutting.

### 5. Internal linking
**What's scored:** whether hubs and spokes are named, no page is an orphan, key pages receive the most links, and anchor text is descriptive.

**Score guide:**
- 0 = absent
- 2 = a general statement about linking
- 4 = hubs and spokes named; orphans not checked
- 5 = hubs, spokes and cross-section links named per key page, orphans listed for a restructure, anchor text specified

**Maps to:** Discovery.

### 6. Migration and platform fit
**What's scored:** whether every preserved or changed URL has a 301, the old URL list has a named source, and the plan fits the platform's limits. For a new site, whether the plan says redirects do not apply.

**Score guide:**
- 0 = URLs change with no redirect plan
- 2 = redirects mentioned without a table
- 4 = redirect table covers the changes; the old URL source is unnamed
- 5 = complete redirect table, named source for the old URLs, and platform limits checked against the structure

**Maps to:** Cross-cutting.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the plan is good enough to move on whatever the total:

- Every page in the five most important is within three clicks, and every page in the URL map has a row in the page-purpose table.
- Every changed URL has a 301 in the redirect table.

## Sure no

Any one of these present means the plan is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Changes existing URLs with no redirect plan.
- The Mermaid block does not parse.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "clear page purposes, weak internal linking"), and which one dimension to fix first.
