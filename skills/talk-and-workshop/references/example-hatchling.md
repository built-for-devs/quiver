# Example: Talk kit for Hatchling

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Hatchling is an invented feature flag service for mobile apps. Its audience is mobile engineers who ship through app stores.

## Title block

# Talk kit: Rolling back a mobile release without waiting for the store

Event: Droidstack Summit 2027 · Talk, 30 minutes · Deadline 2027-01-15 · Speaker: Tomas Lindqvist, staff engineer · Audience: mobile-engineers · Quiver: art_2d6f90 · Rubric score: 30/35 (8.6 of 10)

## 1. Call and constraints

| Field | Limit | Source of limit | Our answer is |
|---|---|---|---|
| Title | 80 characters | CFP | 59 characters |
| Short abstract | 100 words | CFP | 70 words |
| Long abstract | 300 words | CFP | 216 words |
| Takeaways | 3 bullets | default | 3 bullets |
| Speaker bio | 100 words | CFP | 37 words |
| Notes to organizers | 150 words | default | 34 words |

The CFP bans vendor pitches ("talks that sell a product are declined"). The abstract names the technique and the evidence and never the product. The bio carries the affiliation.

## 2. Thesis and takeaway

Thesis: a mobile release can be undone in minutes if the risky part ships behind a switch that already exists in the previous build. Takeaway: before the next release, list the changes that cannot be reverted by the server and put each behind a remotely controlled switch with a safe default. Evidence: median rollback time of 4 minutes across 61 apps (proofPoints: rollback-median), and one failed rollback Tomas supplied (a switch whose default was wrong).

## 3. Submission text

### Title (59 of 80 characters)

Rolling back a mobile release without waiting for the store

### Short abstract (70 of 100 words)

Store review turns a bad release into days of broken sessions. This talk shows how a team can undo a risky change in minutes by putting it behind a remote switch that shipped in the previous build. We cover which changes need a switch, how to choose a safe default, and what happened when one default was wrong. Attendees leave with a checklist for classifying changes in their next release.

### Long abstract (216 of 300 words)

Your release is in the store and crash reports are rising. The fix is a new build, and a new build is a review, which takes from hours to days. In that time the users on the bad build keep failing.

The way out is to decide before the release which changes you could not reverse from the server, and to put each one behind a switch that is controlled remotely and already present in the build before it. This talk walks through that decision. We start with a classification of changes into three groups: those a server change reverts, those a switch reverts, and those only a new build reverts. Then we cover how to pick the default for a switch when the app cannot reach the network, using data from 61 apps on how long rollbacks took (a median of 4 minutes), and a failure from a release in August where a default pointed the wrong way and the rollback made things worse.

We finish with a pre-release checklist and a way to test the off state of every switch in CI. The talk is for engineers who release at least weekly and have felt a store review as a wall. No product is required; the examples use plain code and a configuration file.

### Takeaways

- Classify every change in a release by how it can be reverted.
- Choose a switch default for the offline case before you ship it.
- Test the off state of each switch in CI.

### Level

Intermediate.

### Speaker bio (37 of 100 words)

Tomas Lindqvist is a staff engineer at Hatchling, where he works on release safety for mobile apps. He has shipped weekly releases of two consumer apps and led the rollback review behind the data in this talk.

### Notes to organizers (34 of 150 words)

No slides depend on a product. The demo is a 90-second recorded clip of a switch changing state in a test app. Prior talks: none supplied. Tomas needs a clicker and a mirrored display.

## 4. Outline

| Part | Minutes | Point | Evidence | Source |
|---|---|---|---|---|
| Opening | 3 | A store review is a wall between a bug and a fix | A timeline of one review delay | speaker supplied |
| Section 1 | 7.5 | Classify changes by how they can be reverted | The three groups with examples | speaker supplied |
| Section 2 | 7.5 | A switch is only safe with the right default | 4-minute median rollback; the August failure | proofPoints: rollback-median; speaker supplied |
| Section 3 | 6 | Test the off state in CI | A CI job that flips each switch off | speaker supplied |
| Close | 1.5 | Classify next week's release | The checklist | none needed |
| Questions | 4.5 | | | |

Total: 3 + 7.5 + 7.5 + 6 + 1.5 + 4.5 = 30 minutes.

## 5. Slide content

| Slide | Time | Title as a claim | On the slide | Speaker notes | Source |
|---|---|---|---|---|---|
| 5 | 3:00 | Changes fall into three groups by how they revert | Three columns: server, switch, new build | "Every change you ship belongs to one of three groups. The third group is the one that hurts." | speaker supplied |
| 9 | 8:00 | Rollbacks took a median of 4 minutes | Bar of rollback times, 61 apps | "Across 61 apps, the median rollback took 4 minutes. The slowest took 41, and I will show why." | proofPoints: rollback-median |
| 12 | 12:00 | A wrong default made the rollback worse | Diff of the default value | "In August one switch defaulted to on. Switching it off needed a network call the users did not have." | speaker supplied |
| 18 | 22:00 | Every switch needs an off-state test | CI job output | "This job flips each switch off and runs the smoke suite. It takes two minutes." | speaker supplied |

The artifact lists all 24 slides in the same form; four are shown here.

## 6. Skipped options

| Option | Reason skipped |
|---|---|
| A talk on Hatchling's architecture | The CFP bans vendor talks |
| "Feature flags at scale" | Tomas has first-hand evidence on rollback, not on scale |
| Customer story from Marlowe Systems | The quote's permitted use covers the website only (proofPoints: marlowe-quote) |

## Open decisions

1. Submit "Rolling back a mobile release without waiting for the store" to Droidstack Summit 2027 as drafted? Recommend: yes.
2. Tomas to confirm the August failure may be told publicly. Recommend: yes, before submitting.
