# Method detail

Framework detail `messaging-doc` loads when a step needs it.

## Positioning versus messaging

| | Positioning | Messaging |
|---|---|---|
| Reader | The team | The audience |
| Answers | What category, for whom, against what | What we say, in what order, with which proof |
| Form | One statement with supporting analysis | Core message, pillars, ladders, proof, objections, vocabulary |
| Changes | Rarely, by decision | Whenever proof, vocabulary or objections change |

When the doc starts changing the positioning, stop and send the person to `positioning-memo`.

## Pillar tests

Run each candidate pillar through all five. A pillar that fails two is cut or merged.

1. **Outcome.** Does it describe something the audience gets, not something the product is?
2. **Proof.** Is there at least one `proofPoints` entry or research entry behind it?
3. **Job fit.** Does a quote or the audience entry name the job or fear it answers?
4. **Distinct.** Does it have its own outcome and its own proof, separate from the other pillars?
5. **Ownable.** Would a named competitor's site say the same thing? Check `list_competitors` and `get_competitor`. If yes, tighten the claim to the part only the product does, or move it to "table stakes" and keep it out of the pillars.

## Value ladder worked example

Feature: remote cache shared across environments.

| Rung | Weak | Strong | Why |
|---|---|---|---|
| Feature | Advanced caching | Remote cache shared across environments | Real name, no adjective |
| Benefit | Faster builds | The second pull request on the same base skips most of the build | Says what happens, to whom |
| Value | Better productivity | Staff engineers stop explaining why the environment is slow | Names the person and the change they see |

Rule: a benefit that could be written about any caching product is too general. A value with no named person is a benefit.

## Proof and where it may be used

Each `proofPoints` entry carries its evidence and where it may be used. The doc copies the allowed uses into the proof map and never widens them. When a claim is wanted in a place the entry does not allow, list it under "what we do not say" with the owner of the proof point and the change needed.

| Proof state | Meaning | Allowed in the four-length message |
|---|---|---|
| proven | A `proofPoints` entry or a research entry that supports it | yes |
| proven, restricted | Entry exists, with limited uses | only in the places the entry allows |
| needs proof | Believed, not evidenced | no |

## Vocabulary audit

1. Collect the audience's words: `customerLanguage` and the quotes from `list_quotes`.
2. Collect the company's words: existing `messagingPillars`, the positioning statement, earlier messaging artifacts.
3. Mark each company word as matched (the audience says it too), unmatched (only the company says it) or contested (the audience says it with a different meaning).
4. Unmatched and contested words become "avoid" candidates with the audience's word as the replacement.
5. Audience words that the company does not use become "use" candidates.
6. Remove every candidate already in `wordsToUse` or `wordsToAvoid`.

Hype words and competitor framings go in "avoid" with the reason. A word the audience used negatively about the category (for example, calling it a "toy") is avoided even when the company likes it.

## Competitor claims

Competitor statements in the doc need a cited source: a competitor page, a research entry, or `get_competitive_intel` output with its date. When the intel is more than 90 days old, say so in the "Competitors saying the same" column. Fresh intel needs `run_competitor_scan`, which this skill never runs without a decision; raise a `yes_no` decision with the `competitor-watch` skill as the action when the staleness blocks a pillar.

## Four lengths

| Length | Job | Must contain |
|---|---|---|
| Ten words | A tagline slot, a social bio | The outcome and the audience's term for the thing |
| Twenty-five words | A meta description, an intro line | Outcome plus the one unique attribute |
| Fifty words | A short product description | Outcome, attribute, one proof point |
| One hundred words | An about paragraph, a talk abstract | All pillars named, one proof point each |

Count words after drafting. A version outside its range by more than ten percent is redrafted.
