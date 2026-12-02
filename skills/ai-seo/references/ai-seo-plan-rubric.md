---
output_type: ai-seo-plan
audience: any
shipped: true
high: 8
low: 5
---

# AI SEO plan rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file. Derived from the visibility audit, optimization pillars, monitoring and "what not to do" sections of `ai-seo/SKILL.md`.

Score each dimension 0 to 5 from the plan alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Measured visibility
**What's scored:** visibility is stated as rates with sample sizes, across awareness stages and engines.

**Score guide:**
- 0 = no measurement, or one run treated as the result
- 2 = a handful of prompts, one run each
- 4 = 10 or more revenue-relevant prompts, 3 to 5 runs each, rates with n
- 5 = as 4, with problem-aware prompts, engines named, hand-collected data labeled and a comparison with the last round

**Maps to:** Discovery.

### 2. Citation-gap diagnosis
**What's scored:** the plan explains why a competitor is cited and the brand is not.

**Score guide:**
- 0 = no diagnosis
- 2 = "they have more authority" with no page named
- 4 = cited pages named with the structure, authority, freshness, schema and third-party differences
- 5 = as 4, with each wrong or vague answer traced to the page that should state the fact

**Maps to:** Discovery.

### 3. Page extractability
**What's scored:** priority pages are checked against the extractability list.

**Score guide:**
- 0 = no page checks
- 2 = general advice with no page named
- 4 = priority pages with pass or fail per check
- 5 = as 4, with the failing checks tied to fixes and pages left readable for people

**Maps to:** First Impression.

### 4. Access by purpose
**What's scored:** crawler and agent access is judged by purpose, with rendering and discovery files checked.

**Score guide:**
- 0 = no access check
- 2 = robots.txt mentioned as one block or allow
- 4 = search, retrieval, training and product-control agents decided separately
- 5 = as 4, with WAF or CDN rules, rendered content, llms.txt, Markdown and pricing checked on the served page

**Maps to:** Discovery.

### 5. Fix list
**What's scored:** fixes are specific, ranked, evidenced and owned.

**Score guide:**
- 0 = no fixes
- 2 = a generic checklist
- 4 = ranked fixes with a page, pillar and evidence
- 5 = as 4, with owners, effort, and skipped options with reasons

**Maps to:** Adoption.

### 6. Integrity and measurement
**What's scored:** the plan avoids practices that harm search standing and sets up a comparable next run.

**Score guide:**
- 0 = recommends separate AI-only content, fabricated mentions or chunking pages for machines
- 2 = avoids those but names no measurement
- 4 = measurement table with cadence and runs per prompt
- 5 = as 4, with source dates on time-sensitive claims and no forecast taken from a study

**Maps to:** Cross-cutting.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every visibility figure is a rate with its run count, and every fix cites a row of the visibility, diagnosis, page or access tables.
- Each AI agent group is decided separately with a stated purpose.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Recommends fabricated mentions, awards, owned "independent" review sites or content written only for AI.
- Treats a single run as a measurement, or treats every AI user agent as one control.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on measurement, weak on page checks"), and which one dimension to fix first.
