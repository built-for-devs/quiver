---
output_type: programmatic-seo-plan
audience: any
shipped: true
high: 8
low: 5
---

# Programmatic SEO plan rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Search intent and demand
**What's scored:** the pattern matches a real search intent, with demand sized from a stated source.

**Score guide:**
- 0 = a pattern with no demand evidence.
- 2 = demand asserted, not sourced.
- 4 = demand sourced; head versus long-tail split missing.
- 5 = demand sourced and dated, split stated, and what was unavailable named.

**Maps to:** Discovery.

### 2. Unique value per page
**What's scored:** each page carries something other pages do not, from data, conditional sections or original analysis.

**Score guide:**
- 0 = pages differ by a swapped keyword.
- 2 = a unique intro but identical body.
- 4 = data-driven sections differ; no thin-page rule.
- 5 = data fields, conditional content and a noindex rule for thin pages, each named.

**Maps to:** First Impression.

### 3. Data source and ownership
**What's scored:** where the data comes from, its licence or provenance, its owner and its refresh cadence.

**Score guide:**
- 0 = no source.
- 2 = a source named, no owner or refresh.
- 4 = source, owner and refresh; licence unstated.
- 5 = source, licence, owner, refresh and the plan for stale data.

**Maps to:** Cross-cutting.

### 4. Template specification
**What's scored:** URL, title, meta, H1, outline, schema and CTA are specified, with a worked example from real data.

**Score guide:**
- 0 = no template.
- 2 = a URL pattern and a title template.
- 4 = full specification; worked example uses placeholders.
- 5 = full specification and a real worked example in the brand's voice.

**Maps to:** Acquisition.

### 5. Linking and indexation
**What's scored:** hub-and-spoke linking, sitemap separation, index rules and crawl budget handling.

**Score guide:**
- 0 = none.
- 2 = sitemap only.
- 4 = hub and spokes and sitemaps; no index rules.
- 5 = linking, sitemaps by type, index and noindex rules, and a batch size justified by crawl budget.

**Maps to:** Acquisition.

### 6. Rollout and monitoring
**What's scored:** a first batch small enough to review, selection rules, success checks and monitored warnings.

**Score guide:**
- 0 = launch everything.
- 2 = batches with no success check.
- 4 = batches and checks; no owner.
- 5 = batches, selection rules, checks, owners and the warnings that pause the rollout.

**Maps to:** Cross-cutting.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- A real worked example page with its title, meta and a unique intro written from real data.
- A noindex rule for pages below a stated data threshold, with the count it affects.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Pages differ only by a swapped keyword or place name.
- Search volume stated with no source when Treg is not connected.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on template, weak on demand evidence"), and which one dimension to fix first.
