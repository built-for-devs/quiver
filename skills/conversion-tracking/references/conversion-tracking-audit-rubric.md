---
output_type: conversion-tracking-audit
audience: any
shipped: true
high: 8
low: 5
---

# Conversion tracking audit rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file. Derived from the non-negotiables, verdict rules and report in `SKILL.md` and `audit-playbook.md`.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Evidence honesty
**What's scored:** whether every finding carries its source label (observed, reported, inferred) and the label is true.

**Score guide:**
- 0 = no labels, or "observed" is used for something that was reasoned or recalled
- 2 = labels on some findings; at least one recalled claim reads as research
- 4 = every finding labelled and accurate; one label is vague
- 5 = every finding labelled and accurate, and each says exactly what was fetched, read or reported

**Maps to:** Cross-cutting.

### 2. Moment correctness
**What's scored:** whether the audit identifies what the conversion waits for (confirmed success, not the submit click, not a refreshable thank-you page) and compares the page's dataLayer events against the container's trigger predicates.

**Score guide:**
- 0 = the conversion moment is never classified
- 2 = classified, but no cross-check between what the page pushes and what the tag waits for
- 4 = classified and cross-checked; one entry point unchecked
- 5 = every entry point inventoried, classified and cross-checked, with the exact event names

**Maps to:** Acquisition.

### 3. Cause isolation
**What's scored:** whether the report names one mechanism per finding, rules out the alternatives, and treats "I could not find the cause" as a valid result.

**Score guide:**
- 0 = a cause is asserted with no evidence, or several causes are bundled
- 2 = a likely cause is named; alternatives not ruled out
- 4 = cause named with evidence; alternatives listed
- 5 = cause named, alternatives ruled out with evidence, or an honest dead end with the single next step that would settle it

**Maps to:** Cross-cutting.

### 4. Verdict scope and coverage
**What's scored:** whether the verdict is limited to what was checked, unknown is kept apart from fail, and coverage is stated.

**Score guide:**
- 0 = "working" or "broken" with no scope; unknowns counted as failures
- 2 = coverage stated; the verdict reads wider than the evidence
- 4 = verdict scoped; unknowns listed; one normal-versus-broken threshold missed
- 5 = verdict scoped, unknowns separated from fails, coverage counted, and normal bands (10 to 30%) and investigate thresholds (above 40%, a flip, a sudden change, zero) applied

**Maps to:** Cross-cutting.

### 5. Fix quality
**What's scored:** whether each fix is the smallest reversible change, classified SETTINGS, CLIENT-SIDE or STRUCTURAL, names the exact asset or screen, and the report ends in a fix.

**Score guide:**
- 0 = no fix, or new tooling is the price of finishing
- 2 = fixes named without class or location
- 4 = classified fixes with locations; one fix larger than needed
- 5 = every fix classified, located (screen path or asset filename), smallest reversible, and structural losses quantified without being used as leverage

**Maps to:** Activation.

### 6. Honest edges
**What's scored:** the "what I could not check" and "expected losses" sections.

**Score guide:**
- 0 = either section missing or reads "nothing"
- 2 = both present but generic
- 4 = specific to this site; losses sized from `discrepancies.md`
- 5 = specific, sized, consent loss stated as unrecoverable, and absence of a browser tag is not read as absence of tracking

**Maps to:** Cross-cutting.

### 7. Option neutrality
**What's scored:** how delivery options and tools are presented.

**Score guide:**
- 0 = one paid tool is the answer
- 2 = options listed; a paid tool leads or a partner tool lacks its disclosure
- 4 = native and free paths first, several options; one comparison missing
- 5 = native and free first, no tool appended to a settings fix, nearest alternative named beside any lean, disclosure wording exact where a partner is named

**Maps to:** Cross-cutting.

## Total

7 dimensions, 35 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every finding has a label, a mechanism and a classified fix, and the report has a non-empty "What I could not check" section.
- The report finds a settings-only cause, gives the screen path, and stops.
- The report states plainly that the cause was not found, lists what was ruled out, and names the one step that would settle it.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Declares tracking "working" from a page and a published container alone.
- Recommends firing on the submit click, or changes a live site or account the person did not name.
- Treats a synthetic click ID test as proof that attribution works.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on moment classification, weak on what could not be checked"), and which one dimension to fix first.
