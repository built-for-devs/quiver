---
output_type: brand-guidelines
audience: any
shipped: true
high: 8
low: 5
---

# Brand guidelines rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Fidelity to context
**What's scored:** whether voice, vocabulary and the quoted positioning match `brandVoice`, `wordsToUse`, `wordsToAvoid`, `customerLanguage` and `positioningStatement`, with nothing contradicting them.

**Score guide:**
- 0 = contradicts context, or ignores it
- 2 = broadly consistent; several words or attributes differ from context without explanation
- 4 = consistent; one or two differences are explained
- 5 = every voice and vocabulary entry traces to context or to content, and differences are listed in the context-gaps section

**Maps to:** Cross-cutting.

### 2. Usable voice
**What's scored:** whether each voice attribute has a meaning, a do, a don't and a real example, and tone changes by situation are stated.

**Score guide:**
- 0 = adjectives only
- 2 = attributes with meanings, no do and don't or no examples
- 4 = three to five attributes with do, don't and examples; situations covered for most channels
- 5 = every attribute has meaning, do, don't and a linked real example; every situation states what changes and what never changes; derived attributes are marked

**Maps to:** First Impression.

### 3. Real examples
**What's scored:** whether examples are the company's own sentences, linked, with counter-examples labelled.

**Score guide:**
- 0 = no examples
- 2 = examples drafted by the skill and not labelled
- 4 = mostly real examples with links; a few drafted ones labelled
- 5 = at least six linked real examples, counter-examples labelled, shortages of real examples stated

**Maps to:** Adoption.

### 4. Vocabulary completeness
**What's scored:** whether use and avoid lists have reasons, names have exact casing, terms of art are defined and their words map to ours.

**Score guide:**
- 0 = no vocabulary section
- 2 = lists copied from context with no reasons or names
- 4 = reasons for avoid items; names with casing; one or two terms undefined
- 5 = reasons for every avoid item, exact names and casing from content, definitions for terms of art, mappings from `customerLanguage`, conflicting spellings raised as a question

**Maps to:** Discovery.

### 5. Honest visual rules
**What's scored:** whether every visual rule has a source and a status, and no value is invented.

**Score guide:**
- 0 = visual values with no source
- 2 = some rules sourced; some values the person never gave
- 4 = every value sourced; some areas missing without an owner
- 5 = every row has value, source and status; `not provided` rows name the owner to ask; no invented hex code, font or size

**Maps to:** Cross-cutting.

### 6. Currency and proposals
**What's scored:** whether the changelog, context version and gaps section keep the document current, and sync runs update the saved artifact only for changed fields.

**Score guide:**
- 0 = no changelog or version
- 2 = changelog present, but no context version or no gap analysis
- 4 = changelog with context version; gaps listed with evidence
- 5 = changelog rows with fields changed and context version; gaps with links and final proposed text; a sync run touches only the sections the changed fields feed

**Maps to:** Advocacy.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every example links to published content and every visual rule has a source and status.
- A sync run with no changed watched field produced the single line `brand-guidelines: nothing new (threshold 1 changed field).` and nothing else.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid` (the avoid table is the only place it may appear).
- States a figure, customer or quote not in context, research or a cited source.
- A hex code, font name or size the person never provided.
- A second guidelines artifact created when one already exists.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on voice and examples, weak on visual rules"), and which one dimension to fix first.
