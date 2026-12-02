---
output_type: analytics-tracking-plan
audience: any
shipped: true
high: 8
low: 5
---

# Analytics tracking plan rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file. Derived from the core principles, naming conventions, UTM strategy, validation checklist and privacy sections of `analytics/SKILL.md`.

Score each dimension 0 to 5 from the plan alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Tracked for decisions
**What's scored:** every event and metric traces to a decision and an owner.

**Score guide:**
- 0 = a list of events with no purpose
- 2 = some decisions named, many events orphaned
- 4 = every event maps to a decision
- 5 = as 4, with vanity metrics listed as skipped and a reason for each

**Maps to:** Cross-cutting.

### 2. Naming and structure
**What's scored:** one naming convention, complete event rows and consistent properties.

**Score guide:**
- 0 = inconsistent names, no properties
- 2 = a convention stated but broken in places
- 4 = object_action names, category, properties and trigger on every row
- 5 = as 4, with allowed values listed for each property and no personal data in any

**Maps to:** Cross-cutting.

### 3. Conversions and attribution inputs
**What's scored:** conversions are defined and traffic is labeled so sources can be told apart.

**Score guide:**
- 0 = no conversion definition
- 2 = conversions listed with no counting rule
- 4 = conversions with events and counting, a UTM scheme in lowercase with hyphens
- 5 = as 4, with partner-type patterns, campaign names matched to Quiver campaigns and an AI assistant channel stated as a floor

**Maps to:** Acquisition (AARRR).

### 4. Metric correctness
**What's scored:** rates divide matching closed windows and are checked a second way.

**Score guide:**
- 0 = a rate with a mismatched window, or figures summed by eye
- 2 = windows stated but pending cohorts counted as failures
- 4 = numerator, denominator and window stated; pending cohorts excluded
- 5 = as 4, with a worked recomputation from rows and an independent cross-check

**Maps to:** Activation (AARRR).

### 5. Validation
**What's scored:** the plan shows the implementation was checked, and says what was not.

**Score guide:**
- 0 = no validation
- 2 = a checklist with no results
- 4 = results per check with evidence
- 5 = as 4, with duplicates tested across browsers and mobile and "not checked" kept separate from pass

**Maps to:** Cross-cutting.

### 6. Findings and recommendations
**What's scored:** audit findings are evidenced and argued from the stated goal.

**Score guide:**
- 0 = no findings, or opinions
- 2 = findings without figures
- 4 = each finding quotes its evidence and a fix
- 5 = as 4, with the two disagreeing figures shown, severity, owners, and each option tied to the goal it serves and what it gives up

**Maps to:** Cross-cutting.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every event row has a name, category, properties and trigger, and links to a decision in section 1.
- Every rate states numerator, denominator and observation window.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Divides a full period's spend or events by a partial period's results.
- Puts personal data (emails, names, user IDs) into a UTM or event property, or reports an unchecked item as passing.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on naming, weak on metric windows"), and which one dimension to fix first.
