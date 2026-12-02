---
output_type: sample-app
audience: any
shipped: true
high: 8
low: 5
---

# Sample app rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. First-project fit
**What's scored:** that the project matches what the audience builds first, with options compared.

**Score guide:**
- 0 = project chosen with no link to the audience
- 2 = a project named, no alternatives
- 4 = three candidates with a reason for the choice; research not cited
- 5 = three candidates, the choice and each skip justified from research or the audience entry

**Maps to:** Discovery.

### 2. Time to run
**What's scored:** that the sample runs in three commands or fewer from clone.

**Score guide:**
- 0 = no run instructions
- 2 = more than five commands or unstated prerequisites
- 4 = four commands, or prerequisites stated late
- 5 = three commands or fewer, prerequisites stated first, expected output shown

**Maps to:** Onboarding Setup.

### 3. Verified running
**What's scored:** that the sample was installed, tested, started and exercised in a scratch directory.

**Score guide:**
- 0 = not run
- 2 = installed only
- 4 = installed, tested and started; the core-loop request not made
- 5 = installed, tested, started, core loop and production concern exercised, outputs recorded

**Maps to:** First Value.

### 4. Scope discipline
**What's scored:** that the sample stays within the file, language and capability limits.

**Score guide:**
- 0 = a broad demo of many features
- 2 = more than fifteen files or two production concerns
- 4 = within limits; one unneeded dependency
- 5 = within every limit and each exclusion explained

**Maps to:** Cross-cutting.

### 5. Secret hygiene
**What's scored:** that no real or realistic key appears and credentials come from the environment.

**Score guide:**
- 0 = a real key present
- 2 = a realistic-looking key in `.env.example`
- 4 = placeholders; one credential read in a non-standard way
- 5 = placeholders only, credentials from the environment, `.env` ignored by version control

**Maps to:** Cross-cutting.

### 6. Core loop
**What's scored:** that the sample uses the product's core loop from `coreProblem`.

**Score guide:**
- 0 = the product is barely used
- 2 = the product is used for a side feature
- 4 = the core loop is used with extra features
- 5 = the core loop is the app's purpose and nothing else from the product is used

**Maps to:** Adoption.

### 7. Maintainability
**What's scored:** that dependencies are pinned, a test and CI exist and a maintenance map names product surfaces.

**Score guide:**
- 0 = none
- 2 = a test or CI, nothing pinned
- 4 = pinned, test and CI; no maintenance map
- 5 = pinned from the product's manifests or the verified install, a test, CI and a map of product surfaces with who checks them

**Maps to:** Expansion.

### 8. README first success
**What's scored:** that the sample's README follows the first-success rules.

**Score guide:**
- 0 = no README
- 2 = a README with install steps only
- 4 = first success and expected output; claims unsourced
- 5 = first success, expected output matching the verification, every command from the manifest

**Maps to:** First Impression.

## Total

8 dimensions, 40 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Install, test and start were run, and the README's expected output matches the recorded output.
- The sample runs in three commands or fewer with placeholders only in `.env.example`.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- A key or token, real or realistic-looking, appears in any file.
- The verification used a production key.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on scope, weak on verification"), and which one dimension to fix first.
