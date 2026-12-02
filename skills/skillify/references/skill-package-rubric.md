---
output_type: skill-package
audience: any
shipped: true
high: 8
low: 5
---

# Skill package rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the package alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Catalog shape
**What's scored:** whether every required file and key is present.

**Score guide:**
- 0 = a SKILL.md alone
- 2 = SKILL.md and a template, but the metadata contract incomplete or the example or evals missing
- 4 = all eight contract keys, template, example, three or more evals, a rubric matching `artemis-output-type` when it scores
- 5 = as 4, plus `schedule.md` for a recurring skill, the skill-groups entry and passing check results

**Maps to:** Cross-cutting.

### 2. Quiver first
**What's scored:** whether the skill reads company facts from Quiver and writes its results there.

**Score guide:**
- 0 = company facts written into the skill, or results to local files
- 2 = reads context, but fields not named, or writes outside the declared list
- 4 = intake names the context fields and lists; output names the Quiver object; confirm rather than re-ask
- 5 = as 4, plus every public action ends in a decision and the decision type matches `artemis-decision`

**Maps to:** Cross-cutting.

### 3. Trigger description
**What's scored:** whether Claude would pick this skill for the right requests and not the wrong ones.

**Score guide:**
- 0 = no trigger phrases
- 2 = phrases, but overlaps a neighbour with no pointer
- 4 = "When the person wants ...", four to eight phrases with one casual, neighbours named
- 5 = as 4, plus an eval phrased casually that tests the trigger

**Maps to:** Cross-cutting.

### 4. Traceability
**What's scored:** whether each rule in the skill traces to its source.

**Score guide:**
- 0 = no source named
- 2 = the source named once, rules not traced
- 4 = rules cite the chat moment, timestamp, line or URL with SHA
- 5 = as 4, plus gaps asked about are listed with the answers

**Maps to:** Cross-cutting.

### 5. Attribution and license (ADAPT; full marks otherwise)
**What's scored:** whether a third-party skill may be copied and says where it came from.

**Score guide:**
- 0 = copied with no license check, or under a red license without approval
- 2 = license checked, attribution missing in one place
- 4 = license verdict, `artemis-source` and `artemis-license`, attribution line under the title, the upstream LICENSE at the root
- 5 = as 4, plus method kept byte-for-byte and conflicting eval assertions in `quiver-overrides.json`

**Maps to:** Cross-cutting.

### 6. Change discipline (UPDATE; full marks otherwise)
**What's scored:** per-file approval, version bumps and propagation.

**Score guide:**
- 0 = files changed with no approval
- 2 = one approval for several files
- 4 = per-file before and after, approval recorded, semver bump per `update-versioning.md`
- 5 = as 4, plus the cross-skill search and its confidence levels shown

**Maps to:** Cross-cutting.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Full catalog shape with passing `npm test`, traced rules, and a PR decision with every file shown.

## Sure no

Any one of these present means the output is an automatic low:

- A skill missing its template, example or three evals, or a scored skill without its rubric.
- An adapted skill without license check or attribution.
- Company-specific facts written into a catalog skill.
- A push or pull request before the decision was answered yes.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on shape, weak on traceability"), and which one dimension to fix first.
