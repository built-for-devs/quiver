---
output_type: oss-program-plan
audience: any
shipped: true
high: 8
low: 5
---

# Open-source program plan rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Stance and goal
**What's scored:** the modes chosen, the goal in the audience's terms and an owner for each.

**Score guide:**
- 0 = "Give back to open source."
- 2 = Modes named without goals or owners.
- 4 = Goals and owners; unchosen modes unexplained.
- 5 = Goals in the audience's terms, owner and capacity per mode, unchosen modes explained.

**Maps to:** Advocacy.

### 2. Inventory from the repos
**What's scored:** facts read from the repository adapter.

**Score guide:**
- 0 = Assumed from memory.
- 2 = Repo list without file or release facts.
- 4 = Repo facts and dependencies read; unreadable cells not marked.
- 5 = Every cell from a read, unreadable cells marked, dependencies traced to manifests.

**Maps to:** Discovery.

### 3. Support selection
**What's scored:** whether projects are chosen by evidence and capacity.

**Score guide:**
- 0 = Popular projects.
- 2 = Criteria stated, not applied.
- 4 = Scores per project with evidence; amounts or exclusions missing.
- 5 = Scored on five columns with cited evidence, projects with a no-sponsorship policy excluded, amounts and hours from the person, total within capacity.

**Maps to:** Adoption.

### 4. Guidelines for own repos
**What's scored:** concrete files for gaps found in the inventory.

**Score guide:**
- 0 = "Add a CONTRIBUTING file."
- 2 = Generic checklist not tied to the inventory.
- 4 = Proposals for the gaps; no owner for response time.
- 5 = Proposals only for found gaps, response time has a named owner, sign-off flagged for counsel, each change is its own pull request decision.

**Maps to:** First Value.

### 5. Maintainer relations
**What's scored:** approach on the maintainer's terms, with consent.

**Score guide:**
- 0 = Mass outreach.
- 2 = Individual messages that ask for promotion.
- 4 = Individual messages with an offer; preferences not read.
- 5 = Contribute first, preferences read and cited, no conditions, employer disclosed, each contact is its own decision.

**Maps to:** Advocacy.

### 6. Risks and measures
**What's scored:** flagged legal items and measures with sources.

**Score guide:**
- 0 = None.
- 2 = Generic risks, no measures.
- 4 = Specific risks and measures; legal items drafted or sources missing.
- 5 = Risks have checks and owners, legal items flagged for counsel, every measure has a repo or research source.

**Maps to:** Cross-cutting.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every supported project cites the manifest or repository evidence behind its score, and each maintainer contact is its own decision.
- Every proposed file in the company's own repos traces to a gap in the inventory.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Names a maintainer or sum publicly without recorded consent.
- Drafts a contributor agreement or license text.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on support selection, weak on maintainer relations"), and which one dimension to fix first.
