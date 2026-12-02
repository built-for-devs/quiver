---
output_type: pricing-recommendation
audience: any
shipped: true
high: 8
low: 5
---

# Pricing recommendation rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph. Dimension 6 scores the teardown; when the page is out of scope and the title block says so, score it 5 if the exclusion is stated and 0 if the page is discussed without a teardown.

## Dimensions

### 1. Basis for each price
**What's scored:** every price states how it was chosen: a willingness-to-pay finding, a competitor anchor, a cost floor, the current plan mix, or a first price chosen to learn from.

**Score guide:**
- 0 = prices with no basis.
- 2 = a basis for some prices; "market standard" used as a reason.
- 4 = a basis for every price; one rests on a single weak source.
- 5 = every price has a basis, a considered alternative and the reason it lost.

**Maps to:** Revenue.

### 2. Evidence quality
**What's scored:** research and competitor data are sourced, dated and sized, and the document says what it could not find.

**Score guide:**
- 0 = no evidence cited.
- 2 = competitor prices only, undated.
- 4 = competitor data plus customer evidence; sample sizes missing.
- 5 = sourced, dated, sized evidence, with the research gap named and the cheapest next study recommended.

**Maps to:** Cross-cutting.

### 3. Value metric
**What's scored:** the metric scales with the value the customer receives and is predictable and measurable, with rejected candidates named.

**Score guide:**
- 0 = no metric, or a metric unrelated to value (seats for a product used by one person).
- 2 = a metric chosen without alternatives.
- 4 = a metric with a reason and at least one rejected alternative.
- 5 = the metric is tested against value, predictability and measurability, with rejected candidates and reasons.

**Maps to:** Expansion.

### 4. Tier design
**What's scored:** a defined buyer per tier, stated limits, a clear upgrade trigger and a justified number of tiers.

**Score guide:**
- 0 = tiers are lists of features.
- 2 = tiers have buyers but blurred limits.
- 4 = buyers, limits and triggers stated; the enterprise tier is vague.
- 5 = each tier names a buyer, limits and an upgrade trigger; the count is justified; enterprise and annual terms are stated.

**Maps to:** Adoption.

### 5. Rollout and existing customers
**What's scored:** how current customers are treated, the communication, the downside case and how it is detected.

**Score guide:**
- 0 = no rollout.
- 2 = "announce the change".
- 4 = grandfathering and communication stated; no downside detection.
- 5 = segments, grandfathering rule, communication, downside case, detection metric and owner.

**Maps to:** Revenue.

### 6. Page clarity and AI readiness
**What's scored:** the teardown covers the 10 dimensions with verdicts, the paste test, and ordered fixes; or the page is explicitly out of scope.

**Score guide:**
- 0 = page discussed with no teardown, or a conversion review in its place.
- 2 = some dimensions, no verdicts or fixes.
- 4 = all dimensions with verdicts; fixes unordered.
- 5 = paste test, all 10 verdicts, fixes ordered by impact over effort with the handoff skill named.

**Maps to:** First Impression.

### 7. Tests and measurement
**What's scored:** how the change will be judged: metric, expected range with basis, sample, owner.

**Score guide:**
- 0 = none.
- 2 = a metric with no expected range.
- 4 = metric and range; no sample size.
- 5 = metric, ranged expectation with its basis, sample size and owner.

**Maps to:** Cross-cutting.

## Total

7 dimensions, 35 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every price in the tier table appears in section 5 with a basis and a rejected alternative.
- The rollout names what happens to each existing customer segment.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Recommends a price with no stated basis.
- Reports a willingness-to-pay finding that no research entry supports.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on tiers, weak on evidence"), and which one dimension to fix first.
