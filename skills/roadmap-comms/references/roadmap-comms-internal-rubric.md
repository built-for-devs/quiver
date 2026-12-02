---
output_type: roadmap-comms-internal
audience: any
shipped: true
high: 8
low: 5
---

# Roadmap update evidence rubric

Scores the internal artifact: the held-back list and the evidence table (`roadmap-comms-internal-template.md`). The post and the page have their own rubric, `roadmap-update-rubric.md`. Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Every public item backed
**What's scored:** whether the evidence table has one row per item in the post and the page, with every cell filled or "not applicable".

**Score guide:**
- 0 = no evidence table, or most public items have no row
- 2 = rows for the featured items only
- 4 = a row for every public item, every cell filled
- 5 = also each row names the record ids, so the approver can open them

**Maps to:** Cross-cutting.

### 2. Shipped means released
**What's scored:** whether every Shipped row has a release tag, a change link and a posted reply.

**Score guide:**
- 0 = Shipped rows with no release
- 2 = release tags with no links, or replies not recorded
- 4 = every Shipped row has tag, link and reply date
- 5 = also partial fixes are marked partial in the Status column

**Maps to:** Adoption.

### 3. Public marks recorded
**What's scored:** whether every In progress, Planned, Exploring and Not planned row has the owner's name and the date of the public mark.

**Score guide:**
- 0 = statuses with no public mark
- 2 = marks with no name or no date
- 4 = name and date on every non-shipped row; Not planned rows say where the reason came from
- 5 = also statuses unchanged through two updates are marked for the owner

**Maps to:** Cross-cutting.

### 4. Counts that add up
**What's scored:** whether every count in the post is shown as a sum of distinct voices from the records.

**Score guide:**
- 0 = counts with no records behind them
- 2 = voices per row, with no sum for the post's counts
- 4 = each count in the post shown as a sum of the rows behind it
- 5 = also states that duplicates across records were removed, or which ones were

**Maps to:** Advocacy.

### 5. Held back with a way out
**What's scored:** whether every item left out of the public pieces is listed with its reason and what would release it.

**Score guide:**
- 0 = items missing from the public pieces with no Held back row
- 2 = reasons without what would release them
- 4 = every held item has a reason from the fixed list and what would release it
- 5 = also names the person who can release it (the security owner, the developer, the owner)

**Maps to:** Cross-cutting.

## Total

5 dimensions, 25 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every public item has a filled evidence row, and every held item has a reason and what would release it.

## Sure no

Any one of these present means the output is an automatic low:

- A Shipped row with no release tag.
- A non-shipped row with no public mark.
- A count in the post that the rows do not add up to.
- Public post or page text in the artifact in place of the evidence.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "complete on releases, thin on public marks"), and the one dimension to fix.
