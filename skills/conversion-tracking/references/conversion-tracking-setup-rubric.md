---
output_type: conversion-tracking-setup
audience: any
shipped: true
high: 8
low: 5
---

# Conversion tracking setup rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file. Derived from the setup flow, non-negotiables and verification discipline in `SKILL.md`.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Conversion definition
**What's scored:** whether each conversion is decided before any code: what counts, Primary or Secondary, Count One or Every, value.

**Score guide:**
- 0 = clicks or page views set as Primary conversions
- 2 = conversions named; Primary and Count settings absent
- 4 = defined with settings; one soft signal not marked Secondary
- 5 = every conversion defined with settings, soft signals Secondary, double counting of one real-world action ruled out

**Maps to:** Acquisition.

### 2. Success signal
**What's scored:** whether the hook is the tool's real success signal, found in `conversion-moments.md` or in the site's own submit handler, and whether backend-only moments are sent from the server.

**Score guide:**
- 0 = fires on the submit button or on a bare thank-you URL with no guard
- 2 = a success signal named but not the tool's documented one
- 4 = the documented signal and the canonical dataLayer event named
- 5 = documented signal, canonical event, the shipped asset named, and the failure case for this tool stated

**Maps to:** Activation.

### 3. Delivery path choice
**What's scored:** whether the path is chosen on stated criteria with native integrations checked first.

**Score guide:**
- 0 = one tool presented as the answer
- 2 = a path chosen without comparing alternatives
- 4 = native, browser-side and server-side compared; one cost or gap missing
- 5 = native first, options with cost, effort and gaps, nearest alternative beside any lean, existing senders inventoried to avoid double counting

**Maps to:** Cross-cutting.

### 4. Build integrity
**What's scored:** whether the build uses the shipped assets and respects consent.

**Score guide:**
- 0 = snippets retyped from memory or consent ignored
- 2 = assets used; consent mentioned, not confirmed
- 4 = assets verbatim, MERGE import reviewed in Preview, consent confirmed
- 5 = all of the above, plus IDs recorded and no second container or second sender added

**Maps to:** Cross-cutting.

### 5. Verification status
**What's scored:** whether tag fired and conversion arrived are separate claims, each with its evidence label and a named check for what is out of reach.

**Score guide:**
- 0 = "done" with no verification
- 2 = a test fired; arrival not separated from firing
- 4 = both separated; named checks lack expected results or lag notes
- 5 = both separated, named checks with expected results, fast surfaces first, lag stated, test hygiene (identifiable marker) stated

**Maps to:** Activation.

### 6. Hand-over
**What's scored:** whether the owner can maintain and re-verify the setup.

**Score guide:**
- 0 = no hand-over
- 2 = IDs listed; nothing on re-verification or breakers
- 4 = IDs, events, re-verification; breakers generic
- 5 = IDs, events, five-minute re-verification, loss to expect for this traffic, dated breakers

**Maps to:** Retention.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every conversion fires on a documented success signal, and the report states which claims are observed and which are waiting on a named check.
- The person asked only for a snippet and received the shipped file verbatim with its event name and the console check.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Fires on the submit click, or sets a pricing-page view as a Primary conversion.
- Declares the setup done without an observed arrival or a named handover check.
- Publishes a container or fires a test conversion without a decision naming the exact URL.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on the success signal, weak on the hand-over"), and which one dimension to fix first.
