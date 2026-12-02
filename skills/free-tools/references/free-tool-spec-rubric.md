---
output_type: free-tool-spec
audience: any
shipped: true
high: 8
low: 5
---

# Free tool spec rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph. Dimensions come from the method in `SKILL.md`: the four principles, the ideation and validation steps, the scorecard, lead capture, SEO, build versus buy, scope and the pitfalls.

## Dimensions

### 1. Real problem and demand evidence
**What's scored:** the tool solves a problem the audience has, shown by research or search data, and is useful without the product.

**Score guide:**
- 0 = no problem stated, or the tool exists only to collect emails
- 2 = problem stated without evidence
- 4 = problem in customer language with a research entry or query data behind it
- 5 = plus demand numbers with their source, and the tool's value stated without reference to the product

**Maps to:** Discovery.

### 2. Path to product
**What's scored:** the tool is adjacent to the product, educates on the problem the product solves, and the result leads to a specific product step.

**Score guide:**
- 0 = no link to the product
- 2 = a generic "try our product" link
- 4 = a product step that follows from the result
- 5 = the output demonstrates the problem the product solves and the next step is named with where the lead goes

**Maps to:** First Impression.

### 3. Scope and focus
**What's scored:** one job done well, minimum scope, and a list of what is skipped with reasons.

**Score guide:**
- 0 = a feature list
- 2 = one job named, scope open-ended
- 4 = core function, essential UX and basic capture defined; skips listed
- 5 = inputs, output and logic specified exactly enough to build, each skip has a reason

**Maps to:** First Value.

### 4. Value and upkeep
**What's scored:** lead value times expected leads against build and maintenance cost, with maintenance owner and security risks named.

**Score guide:**
- 0 = no cost view
- 2 = build cost only
- 4 = build, maintenance and break-even leads
- 5 = plus a named maintenance owner, input and API risks, and labelled estimates

**Maps to:** Cross-cutting.

### 5. Scorecard integrity
**What's scored:** the eight factors scored with evidence, unmeasured factors marked, verdict thresholds applied (25 or more strong, 15 to 24 promising, below 15 reconsider).

**Score guide:**
- 0 = no scorecard
- 2 = scores without evidence
- 4 = scores with evidence for most factors
- 5 = every factor evidenced or marked unmeasured at score 1, existing tools listed under uniqueness, verdict follows the thresholds

**Maps to:** Cross-cutting.

### 6. Lead capture design
**What's scored:** gating choice matched to the goal, minimum fields, a preview before the ask, and the trade-off stated.

**Score guide:**
- 0 = capture not addressed
- 2 = gate chosen without reason
- 4 = gate, fields and preview with a reason
- 5 = plus the accepted trade-off between capture and usage and an optional qualifying question when it adds routing value

**Maps to:** Acquisition (AARRR).

### 7. Search and links
**What's scored:** target query, supporting content, link prospects by type, and where the query data came from.

**Score guide:**
- 0 = no SEO view
- 2 = keywords listed without a source
- 4 = queries with a source, supporting content and link prospects
- 5 = plus the shared-channel list and a note on how the tool differs from what already ranks

**Maps to:** Discovery.

### 8. Measurement and evidence discipline
**What's scored:** funnel metrics in the workspace's own data, vanity metrics not reported, and borrowed benchmarks cited with cohort and denominator.

**Score guide:**
- 0 = no measures, or an uncited conversion figure
- 2 = metrics named without definitions
- 4 = leads, qualification and signup conversion defined with a source
- 5 = plus review dates and any outside benchmark sourced with cohort and denominator

**Maps to:** Cross-cutting.

## Total

8 dimensions, 40 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- A builder could start from section 3 without asking a question, and the scorecard evidence is cited.
- The recommendation scores 25 or more on the scorecard with no unmeasured factor.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Cites a conversion or traffic result from another company without its source, cohort and denominator.
- Recommends a tool the audience has no stated use for outside the product.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on scope, weak on demand evidence"), and which one dimension to fix first.
