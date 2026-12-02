---
output_type: asset-inventory
audience: any
shipped: true
high: 8
low: 5
---

# Asset inventory rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Sourcing and coverage
**What's scored:** whether every asset traces to a named source, and sources the person named but that could not be read are recorded as gaps.

**Score guide:**
- 0 = assets with no sources
- 2 = sources named; unreadable sources not recorded; some assets with no source
- 4 = every asset has a source; unreadable sources listed
- 5 = every asset traces to a named source; each source states what it listed and what it could not show; no asset appears that no source supports

**Maps to:** Cross-cutting.

### 2. Row completeness and honesty
**What's scored:** whether each row has type, location, owner, format, date, usage and permission, and unknown fields say unknown.

**Score guide:**
- 0 = names only
- 2 = location and type; owners and dates guessed or blank
- 4 = most fields present; unknown fields marked
- 5 = every field present or marked `unknown`; owners and dates never inferred from paths or file names; used-in only where a link or file name matches

**Maps to:** Cross-cutting.

### 3. Staleness judgment
**What's scored:** whether status follows stated rules, with a checkable reason and evidence, and undated assets are kept separate from stale ones.

**Score guide:**
- 0 = no statuses
- 2 = statuses with no reasons
- 4 = reasons for each stale asset; a few lack evidence; `check` and `undated` used
- 5 = each stale asset has a checkable reason and a dated or linked evidence; `check` says what a person should look at; undated assets are not called stale

**Maps to:** Adoption.

### 4. Gap detection
**What's scored:** whether missing assets come from named needs (page briefs, site copy, the standard set) and not from a generic list.

**Score guide:**
- 0 = no gaps section
- 2 = a generic checklist of assets
- 4 = gaps tied to named pages or briefs; the standard set checked against the sources
- 5 = every gap names what asks for it, the owner and a task; standard items listed only when the sources show none and the company has a use for them

**Maps to:** Onboarding Setup.

### 5. Actionability
**What's scored:** whether tasks are few, ranked, concrete and owned.

**Score guide:**
- 0 = no tasks
- 2 = tasks stated vaguely ("update screenshots")
- 4 = up to five concrete tasks with owners; ranking not explained
- 5 = at most five tasks ranked by use and public exposure, each concrete and checkable, with owner and the due date the person gave

**Maps to:** Expansion.

### 6. Currency and comparison
**What's scored:** whether the report compares with the last inventory and states what changed.

**Score guide:**
- 0 = no mention of earlier inventories
- 2 = an earlier inventory mentioned, no comparison
- 4 = comparison of new, removed and newly stale assets
- 5 = comparison with the earlier inventory's date, each change with its asset; when none exists, said so

**Maps to:** Advocacy.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every asset row traces to a named source, and every stale row has a reason and evidence.
- Unreadable sources are listed with what they would have contributed, and no owner or date is inferred.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Lists an asset that no source supports.
- Marks an asset stale with no reason, or marks an undated asset stale.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on staleness reasons, weak on source coverage"), and which one dimension to fix first.
