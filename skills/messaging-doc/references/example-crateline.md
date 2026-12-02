# Example: Messaging doc for Crateline

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Crateline is an invented company: preview environments for monorepos, one per pull request, built from the changed packages only. Sources are the records the invented workspace would hold.

## Title block

# Messaging doc: Staff engineers at monorepo companies

Audience: staff-engineers · 2026-04-02 · Owner: Ines Brandt (product marketing) · Positioning: decision D-61, answered 2026-03-30 · Quiver: artifacts/131

## 1. Locked positioning

> Crateline gives staff engineers a preview environment for every pull request in a monorepo, built from only the packages that changed.

Category: preview environments. For whom: staff engineers at companies with 100 or more packages in one repository. Leading alternative: a shared staging environment.

## 2. Core message

> Every pull request gets its own working environment in the time a package build takes, not the time a full build takes.

Outcome: review happens on running software. Proof: P-1, median environment ready in 94 seconds on a 400-package repository, method published.

## 3. Pillars

| Pillar | Claim | Why this audience cares, in their words | Proof | Competitors saying the same |
|---|---|---|---|---|
| Fast to ready | Environments build from changed packages only | "Staging is a queue. People wait a day to see their change." (R-12) | P-1 | Stagehand (full-repo builds, slower) |
| Safe to review | Each environment is isolated from shared data | "I do not want a reviewer's click to touch the shared database." (R-15) | P-3 | none found |
| Cheap to leave on | Idle environments scale to zero and wake on first request | "The cost argument killed our last attempt." (R-17) | P-2 | Stagehand (shuts down after a timer) |

Two pillars are unshared. "Cheap to leave on" is partly shared, so the claim is limited to wake-on-request, which Stagehand does not do.

## 4. Value ladders

**Fast to ready**

| Feature | Benefit | Value |
|---|---|---|
| Package-level build graph | A change to one package builds that package and its dependents only | Reviewers see the change the same afternoon |
| Remote cache shared across environments | The second pull request on the same base skips most of the build | Staff engineers stop being the person who explains why the environment is slow |

**Safe to review**

| Feature | Benefit | Value |
|---|---|---|
| Per-environment database branch | Reviewer actions never touch shared data | Security reviewers approve preview use without a special exception |

**Cheap to leave on**

| Feature | Benefit | Value |
|---|---|---|
| Scale to zero with wake on first request | No cost while nobody is looking | Finance sees a line item per team, not per environment |

## 5. Proof map

| Claim | Proof point or research entry | Where it may be used | Status |
|---|---|---|---|
| Median ready time 94 seconds on a 400-package repository | P-1 | site, docs, sales, launch posts | proven |
| Database branch per environment | P-3 | docs, sales | proven |
| Idle cost near zero | P-2 | sales only; the method is not published | proven |
| Reviews finish a day sooner | none | not used | needs proof |

## 6. Objection answers

| Objection | Raised by | Answer | Proof |
|---|---|---|---|
| "We already have staging." | Platform lead | Staging is one queue for every change. Preview environments are one per change, so nothing waits. | R-12 |
| "Our services need real data." | Security engineer | Each environment gets a database branch from a sanitized snapshot, so reviewers use realistic data that is not shared. | P-3 |
| "Our monorepo is too big." | Staff engineer | The build graph covers only changed packages, which is why the benchmark uses 400 packages. | P-1 |

## 7. Vocabulary

| Use | Why | Source |
|---|---|---|
| preview environment | The term five of seven interviewees used | R-12, R-15, R-17 |
| changed packages | Matches their build tooling words | R-12 |

| Avoid | Why | Use instead |
|---|---|---|
| ephemeral | Reads as short-lived and unreliable in R-15 | preview environment |

| Their words | Our words | Source |
|---|---|---|
| "staging queue" | shared staging | R-12 |

## 8. The message at four lengths

**Ten words.** Every pull request gets a working environment in 94 seconds.

**Twenty-five words.** Crateline builds a preview environment for every pull request from only the packages that changed, so reviewers see running software instead of a diff.

**Fifty words.** Crateline gives staff engineers a preview environment for every pull request in a monorepo, built from only the changed packages. Median ready time is 94 seconds on a 400-package repository. Each environment has its own database branch, and idle environments scale to zero.

**One hundred words.** Crateline gives staff engineers a preview environment for every pull request in a monorepo. It builds from only the packages that changed, and shares a remote cache across environments, so the median environment on a 400-package repository is ready in 94 seconds. Each environment has its own database branch from a sanitized snapshot, so a reviewer's actions never touch shared data. Idle environments scale to zero and wake on the first request, which keeps the cost of leaving them on close to nothing. Teams use staging for the release and previews for the review.

## 9. What we do not say

| We do not say | Why | What would change it |
|---|---|---|
| Reviews finish a day sooner | No measurement | A before and after from two customers |
| Stagehand cannot handle large repos | No source | A published benchmark or a cited support thread |

## 10. Context proposal

| Context field | Current value | Proposed value | Evidence |
|---|---|---|---|
| `messagingPillars` | (empty) | Fast to ready; Safe to review; Cheap to leave on | R-12, R-15, R-17, P-1 to P-3 |
| `wordsToUse` | build | preview environment; changed packages | R-12, R-15 |
| `wordsToAvoid` | seamless | ephemeral | R-15 |

## Open decisions

1. Propose this messaging for staff-engineers to context, and use it as the source for site copy and launch work? Recommend: yes.
2. Should P-2 be cleared for use on the site once the method is published? Recommend: yes, owner Ines Brandt.
