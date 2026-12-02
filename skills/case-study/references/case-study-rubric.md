---
output_type: case-study
audience: any
shipped: true
high: 8
low: 5
---

# Case study rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Result specificity and honesty
**What's scored:** whether results have baseline, period, measurer and approval, and attribution words match the evidence.

**Score guide:**
- 0 = "big improvements"; no numbers.
- 2 = numbers without baseline or period.
- 4 = baseline and period for the headline; a secondary number lacks its measurer.
- 5 = every number a table row with baseline, period, measurer, approval; "after" used unless the client states a cause.

**Maps to:** Advocacy.

### 2. Story spine
**What's scored:** whether before, decision, approach and after are all present and in the client's words.

**Score guide:**
- 0 = a product description with a logo.
- 2 = problem and result; the decision and approach missing.
- 4 = all four moves; the decision rests on our paraphrase.
- 5 = all four moves, each carrying a client quote or sourced fact.

**Maps to:** Advocacy.

### 3. Technical depth for the audience
**What's scored:** whether a developer reader can see what the client built.

**Score guide:**
- 0 = no technical content.
- 2 = names the stack only.
- 4 = stack, scale and time to result; no configuration or diagram.
- 5 = stack, scale, time, and a configuration, diagram or code the client approved, with a docs link.

**Maps to:** Adoption.

### 4. Client voice
**What's scored:** whether quotes are exact, approved and attributed, and the piece avoids `wordsToAvoid`.

**Score guide:**
- 0 = invented or tidied quotes.
- 2 = quotes present, attribution vague.
- 4 = exact quotes with name and role; one lightly trimmed without noting it.
- 5 = exact quotes, approved, with name and role, trims marked, no `wordsToAvoid`.

**Maps to:** Advocacy.

### 5. Permissions
**What's scored:** whether every name, logo, quote and number has approval recorded.

**Score guide:**
- 0 = no permission record.
- 2 = client approval claimed in one line.
- 4 = table with most items; one creator missing.
- 5 = table covering client, each creator, each quote, each number, each logo, with dates and contacts.

**Maps to:** Cross-cutting.

### 6. Post-set fit
**What's scored:** whether each set is in its poster's voice, with channel, asset, poster and approval.

**Score guide:**
- 0 = no post sets.
- 2 = one set in workspace voice for all.
- 4 = three sets; creator posts not in creator words.
- 5 = three sets, each in the poster's voice, drawn from their words, with channel, link, asset, poster and approval.

**Maps to:** Advocacy.

### 7. Proof carried to context
**What's scored:** whether approved results become proofPoints proposals with allowed uses.

**Score guide:**
- 0 = none.
- 2 = proposed without evidence links.
- 4 = proposed with evidence; uses unspecified.
- 5 = each approved result proposed with claim wording, evidence entry, allowed uses and name permission.

**Maps to:** Cross-cutting.

## Total

7 dimensions, 35 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every number in the text appears in the results table with an approval date, and the permissions table has no `pending` row.
- Each creator's posts quote their own words from a cited research entry and carry their approval.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Uses a quote, name or number whose approval is `pending` or `declined`.
- A headline result with no baseline.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on results, weak on permissions"), and which one dimension to fix first.
