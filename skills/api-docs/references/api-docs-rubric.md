---
output_type: api-docs
audience: any
shipped: true
high: 8
low: 5
---

# API docs rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Spec fidelity
**What's scored:** that every operation, parameter, field and status code on the pages matches the source, and the other way round.

**Score guide:**
- 0 = pages not tied to the spec
- 2 = most operations match; fields and codes drift
- 4 = all operations match; one field or code differs
- 5 = counts match in both directions and the verification shows it

**Maps to:** First Value.

### 2. Completeness
**What's scored:** that each endpoint page has the parts in the shape.

**Score guide:**
- 0 = path and a sentence
- 2 = parameters or responses missing on several pages
- 4 = every part present; errors thin on a few
- 5 = every part on every page, including endpoint-specific errors and notes

**Maps to:** Adoption.

### 3. Examples that run
**What's scored:** that examples are valid, use the stated auth and validate against the schema.

**Score guide:**
- 0 = no examples
- 2 = examples with invalid JSON or placeholder syntax
- 4 = valid examples; one not validated against its schema
- 5 = every example valid, validated by a stated command, with generated ones labelled

**Maps to:** First Value.

### 4. No invented meaning
**What's scored:** that descriptions come from the source and gaps are listed, not filled.

**Score guide:**
- 0 = descriptions guessed from names
- 2 = some guessed, some sourced
- 4 = sourced; one gap not listed
- 5 = every description sourced or limited to the constraint, and every gap listed with an owner

**Maps to:** Cross-cutting.

### 5. Shared rules stated once
**What's scored:** that the overview holds auth, pagination, limits, errors and idempotency once, and pages link to it.

**Score guide:**
- 0 = repeated on every page, or absent
- 2 = in the overview but also repeated on pages
- 4 = overview complete; one rule missing
- 5 = overview complete, no repetition, every page links to it

**Maps to:** Onboarding Setup.

### 6. Auth clarity
**What's scored:** that a developer can obtain a key and send an authenticated first request from the docs alone.

**Score guide:**
- 0 = auth not described
- 2 = scheme named, no header or scope
- 4 = header, scheme and scope; where to get the key missing
- 5 = header, scheme, scopes per endpoint, where to get a key and a working first request

**Maps to:** Onboarding Setup.

### 7. Drift and deprecation
**What's scored:** that spec and code differences and deprecations are reported with evidence.

**Score guide:**
- 0 = ignored
- 2 = mentioned without evidence
- 4 = drift listed with evidence; deprecations lack replacements
- 5 = every drift row with file and line and owner; every deprecation with its replacement

**Maps to:** Expansion.

## Total

7 dimensions, 35 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Spec lint passed, every example validated, and counts match in both directions.
- Every field with no source meaning appears under Needs description.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- A field description that no spec, code comment or schema constraint supports.
- An example carries a real key, token or real person's email address.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on fidelity, weak on error coverage"), and which one dimension to fix first.
