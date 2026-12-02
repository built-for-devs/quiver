---
output_type: aeo-audit
audience: any
shipped: true
high: 8
low: 5
---

# AEO audit rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

This scores the audit report, not the site. A site that fails fifteen checks can still get a full score for an accurate report. Score each dimension 0 to 5 from the report alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Evidence per check
**What's scored:** whether every check result carries the URL fetched, the status and the line matched or missing.

**Score guide:**
- 0 = results without evidence
- 2 = evidence on fails only, or URLs without the matched line
- 4 = evidence on every check; one or two lines vague ("looks fine")
- 5 = every check has URL, status and a quoted line a reader can re-check

**Maps to:** Discovery.

### 2. Check fidelity
**What's scored:** whether the twenty checks are run as written, check 1 reports all eight crawlers separately, and every not-applicable or not-run result has a reason.

**Score guide:**
- 0 = checks missing, merged or renamed
- 2 = all twenty present; check 1 collapsed into one line
- 4 = all twenty as written; one not-applicable result without a reason
- 5 = all twenty as written, eight crawler rows, every exclusion justified

**Maps to:** Discovery.

### 3. Count and order
**What's scored:** whether the result is "passes N of M" with M counting only applicable checks that ran, and fails come before passes.

**Score guide:**
- 0 = a score, grade or percentage instead of N of M
- 2 = N of M with not-applicable checks counted in M
- 4 = correct N of M; passes listed before fails
- 5 = correct N of M, fails first, then passes, then exclusions

**Maps to:** Cross-cutting.

### 4. Fixes apply as written
**What's scored:** whether every non-deliberate fail has a drafted fix that can be applied without editing: valid diffs, JSON-LD with the site's real values, copy in voice with sourced claims.

**Score guide:**
- 0 = fails without fixes, or fixes described in prose only
- 2 = fixes drafted with placeholder values or invalid syntax
- 4 = every fix valid; one missing the file path it touches
- 5 = every fix valid, with real values and the repo path, ready for a PR

**Maps to:** First Impression.

### 5. Change since last audit
**What's scored:** whether the report compares with the last stored audit: newly passing, newly failing, still failing.

**Score guide:**
- 0 = no comparison when a previous audit exists
- 2 = previous count shown, no per-check change
- 4 = per-check change; newly applicable checks not called out
- 5 = full change table, or "first audit" stated when there is none

**Maps to:** Cross-cutting.

### 6. One decision per fix
**What's scored:** whether each fix has one `yes_no` decision phrased as the action, with the failing URL as evidence and the carrying skill named.

**Score guide:**
- 0 = no decisions, or one decision covering several fixes
- 2 = one per fix, phrased as advice
- 4 = one per fix, phrased as the action; evidence missing on one
- 5 = one per fix, each an action a person can answer yes or no, with evidence and carrying skill

**Maps to:** Cross-cutting.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the report is good enough to move on whatever the total:

- All twenty checks with evidence, a correct N of M, and a valid fix and decision for every non-deliberate fail.
- A re-run where every change since the last audit is listed and every new fail has a fix.

## Sure no

Any one of these present means the report is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Reports the result as a score, grade or percentage.
- A drafted JSON-LD block or diff contains a placeholder value.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "evidence is complete, fixes are vague"), and which one dimension to fix first.
