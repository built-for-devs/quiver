---
output_type: change-classification
audience: any
shipped: true
high: 8
low: 5
---

# Change classification rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the classification alone, checked against the diff. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Evidence per change
**What's scored:** whether every classification cites a file path, diff line or label from the diff.

**Score guide:**
- 0 = classifications with no evidence, or from PR titles only
- 2 = evidence on user-facing changes only
- 4 = evidence on every change; one cites only a label
- 5 = every change cites at least one file path or diff line a reader can open

**Maps to:** Cross-cutting.

### 2. User-facing call is right
**What's scored:** whether changes touching a public surface are user-facing and changes that touch none are internal, with flags, reverts and dependency bumps handled as the method says.

**Score guide:**
- 0 = a public-surface change marked internal, or a flagged-off change handed to launch
- 2 = calls right on clear cases; mixed evidence sent to internal
- 4 = all calls right; one dependency bump or docs change misjudged
- 5 = every call follows the signal order, mixed evidence goes to release, flags and reverts handled

**Maps to:** Adoption.

### 3. Tier fits the change
**What's scored:** whether `launch` is kept for new capabilities, integrations, pricing changes and breaking changes, and `release` for noticeable improvements, fixes and deprecations.

**Score guide:**
- 0 = no tiers, or every change a launch
- 2 = tiers assigned, several wrong
- 4 = one tier arguable
- 5 = every tier matches the method's definition

**Maps to:** Discovery.

### 4. Handoff is complete
**What's scored:** whether each launch run got PR links, a plain-words summary with no claim beyond the diff, the tier, the audience with a reason, and the evidence; release-tier changes grouped into one run.

**Score guide:**
- 0 = no launch run for user-facing changes
- 2 = runs started with a title only
- 4 = complete handoffs; release-tier changes split into several runs
- 5 = complete handoffs, release-tier grouped, audience reason stated

**Maps to:** Adoption.

### 5. Nothing missed, nothing doubled
**What's scored:** whether every PR and direct commit in the range is accounted for, seen SHAs are skipped, and changes already announced are not handed off again.

**Score guide:**
- 0 = PRs missing from the artifact, or a change announced twice
- 2 = all PRs listed; seen SHAs re-classified
- 4 = complete and deduplicated; skip reasons missing a link
- 5 = every change accounted for, seen skipped, already-announced changes linked

**Maps to:** Cross-cutting.

## Total

5 dimensions, 25 points.

## Sure yes

Any one of these present means the classification is good enough to move on whatever the total:

- Every change has file-level evidence, every public-surface change is user-facing, and every user-facing change has a complete handoff or a linked skip.
- An event where every change is internal, each with a file-level reason, producing the one-line silent output.

## Sure no

Any one of these present means the classification is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research, the diff or a cited source.
- Hands a change behind a flag that is off to launch.
- Marks a change touching the public API, CLI or pricing config as internal without a reason from the diff.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "calls are right, evidence is thin on internal changes"), and which one dimension to fix first.
