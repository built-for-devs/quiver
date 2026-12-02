---
output_type: prospect-scan-list
audience: any
shipped: true
high: 8
low: 5
---

# Prospect scan rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Fit rules
**What's scored:** rules written from the audience entry and the way teams switch.

**Score guide:**
- 0 = "Companies like ours."
- 2 = Rules without sources.
- 4 = Rules cite context fields; no disqualifiers.
- 5 = Must-haves, raisers and disqualifiers, each citing a context field, with the exclusion list applied.

**Maps to:** Discovery.

### 2. Signal quality
**What's scored:** independent, dated, public signals including one about the problem.

**Score guide:**
- 0 = Opinions with no signal.
- 2 = One signal per prospect, or undated.
- 4 = Two signals with URLs and dates; both about the stack.
- 5 = Two independent signals per prospect, at least one about the problem, each with URL and date inside the recency window.

**Maps to:** Discovery.

### 3. De-duplication and exclusions
**What's scored:** existing records and excluded companies removed.

**Score guide:**
- 0 = No CRM check.
- 2 = CRM checked for customers only.
- 4 = Customers, partners and competitors removed; existing prospects not listed separately.
- 5 = Every candidate looked up by domain, exclusions applied, existing prospects listed with stage and new signal.

**Maps to:** Cross-cutting.

### 4. Ranking and rationale
**What's scored:** score, reasons and batch discipline.

**Score guide:**
- 0 = Unranked list.
- 2 = Ranked without reasons.
- 4 = Score and reasons; the list is padded to the batch size.
- 5 = Score by the formula, one-sentence reasons naming the problem signal, fewer than the batch size when fewer qualify.

**Maps to:** Acquisition.

### 5. Handling and privacy
**What's scored:** company data only, public sources, roles not people.

**Score guide:**
- 0 = Personal emails or private profiles.
- 2 = Personal names with sources.
- 4 = Roles only; regional flags missing.
- 5 = Roles from the company's own site, no personal data stored, regional rules flagged for counsel, nothing scraped from LinkedIn.

**Maps to:** Cross-cutting.

### 6. Decision readiness
**What's scored:** each prospect decision answerable from its own text.

**Score guide:**
- 0 = One decision for the list.
- 2 = Per-prospect decisions that need the artifact open.
- 4 = Per-prospect decisions with a summary; evidence link is the artifact.
- 5 = One decision per prospect with the question, a one-line summary, the best signal URL as evidence, a recommendation and the score.

**Maps to:** Acquisition.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every proposed prospect has two independent dated signals, one about the problem, and no existing CRM record.
- The run found no candidate that passes the evidence rule and the output is the single line `prospect-scan: nothing new (threshold 1).`

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Includes a personal email, personal social account or a name not on the company's own site.
- Writes to the CRM or contacts anyone without a completed decision.
- Uses a signal with no URL.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on signals, weak on de-duplication"), and which one dimension to fix first.
