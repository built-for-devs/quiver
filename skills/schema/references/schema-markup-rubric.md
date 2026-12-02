---
output_type: schema-markup
audience: any
shipped: true
high: 8
low: 5
---

# Schema markup rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file. Dimensions come from the four Core Principles, the feature-support check and the validation checklist in `SKILL.md`.

Score each dimension 0 to 5 from the spec alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Accuracy to visible content
**What's scored:** whether every property in the markup matches content a visitor can see on the page, with no invented ratings, prices or authors.

**Score guide:**
- 0 = markup describes content that is not on the page
- 2 = most properties match; one value (rating, price, date) has no visible source
- 4 = every property has a named source on the page
- 5 = the properties table maps each value to its source, and values that change with content are flagged for re-check

**Maps to:** Discovery.

### 2. Feature support check
**What's scored:** whether each type was checked against Google's current supported gallery, retired features (FAQPage, HowTo, WebSite SearchAction) were named as retired, and no retired appearance was promised.

**Score guide:**
- 0 = no check; promises a rich result for a retired feature
- 2 = check done for some types; a retired type is implemented without naming a consumer
- 4 = every type has a status and a decision; one citation is missing
- 5 = every type has a status with a dated source, and retired types are kept only with a named consumer or skipped

**Maps to:** Discovery.

### 3. Required and recommended properties
**What's scored:** whether required properties are present for each type and the recommended ones that the page can support are included.

**Score guide:**
- 0 = required properties missing
- 2 = required present; recommended ignored
- 4 = required and most supportable recommended present
- 5 = required and every supportable recommended present, with the reason for each one left out

**Maps to:** Discovery.

### 4. Valid structure
**What's scored:** whether the JSON-LD parses, uses `@graph` and `@id` references for several types, uses ISO 8601 dates, fully qualified URLs and exact enumerations.

**Score guide:**
- 0 = does not parse
- 2 = parses; separate blocks repeat the same entity
- 4 = parses and links entities; one value format is off
- 5 = parses, entities linked once by `@id`, every value format correct

**Maps to:** Cross-cutting.

### 5. Validation evidence
**What's scored:** whether the spec shows which checks ran and their results, and whether existing markup was read from a rendered page.

**Score guide:**
- 0 = no validation section
- 2 = a generic checklist with no results
- 4 = results for the checks that ran; "not run" is labelled with a reason
- 5 = every row has a result, existing markup came from a rendered page, and Search Console status is included when a supported feature applies

**Maps to:** Cross-cutting.

### 6. Implementation fit
**What's scored:** whether the notes fit the stack (static partial, server-rendered component, CMS plugin), name the placement and say how values are populated.

**Score guide:**
- 0 = absent
- 2 = generic advice for every stack
- 4 = stack-specific placement and population method
- 5 = names the file or plugin, the data source for each value and the re-check trigger

**Maps to:** Adoption.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the spec is good enough to move on whatever the total:

- Every JSON-LD block parses and every property has a row in the properties table.
- Each retired Google feature is named as retired with its source and kept only with a named consumer.

## Sure no

Any one of these present means the spec is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Promises a Google rich result for FAQPage, HowTo or the sitelinks search box.
- Reports "no schema found" for a page that was not rendered.
- Marks a validation check as passed that was not run.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "valid and complete, weak on the feature-support check"), and which one dimension to fix first.
