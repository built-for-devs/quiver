# Method detail

Loaded by `feedback-trends` when a step needs the theme rules, the weight formula or the movement labels.

## What a theme is

A theme is a problem area with one owner who could act on it, made of problems that share a cause or a fix. It has a slug, a name in the audience's words, an owner and a journey stage. A record's `theme` in its `product_note` line (defined in `feedback-capture`, `references/method.md`) is its problem slug; a report theme groups one or more problem slugs. The mapping from report theme to problem slugs lives in this report's artifact, carried forward run to run, because research entries have no tags.

| Good theme | Why | Not a theme |
|---|---|---|
| Retries and rate limits | One owner; records share a cause | "Bugs" (a type) |
| First request fails in the Node quickstart | One stage, one doc | "SDK" (a module) |
| Pricing at high volume | One owner; one question | "Misc" |

A new theme needs three records with one cause. A problem slug that fits no theme stays unmapped and its records count under "Unthemed" in the coverage line; do not create a theme for a singleton.

Merge two themes when their records would all be resolved by one fix. When two problem slugs turn out to be one cause, move the smaller slug's records to the larger with `update_research_entry(id, product_note: <the line with the larger slug and that slug's status and ticket>)`, `product_note` only. Split a theme when its records have two causes with different owners.

## Counting

| Measure | Definition |
|---|---|
| Records | Feedback records whose `product_note` problem slug maps to the theme |
| Voices | Distinct developers across the theme's records. A developer in two records of the theme counts once |
| Companies | Distinct company bands, counted from the records' Who fields, never named |
| New voices | Voices whose first seen date is in the period |
| Severity mix | Count of voices at blocks, slows and annoys, taking each voice's highest severity in the theme |
| Status mix | Count of records by `status` in `product_note`: new, routed, closed. Shipped and declined counts come from `feedback-close` artifacts |

## Weight

Weight = voices x mean severity score, where blocks is 3, slows is 2 and annoys is 1, and the mean is over the theme's voices.

| Theme | Voices | blocks | slows | annoys | Mean severity | Weight |
|---|---|---|---|---|---|---|
| Retries and rate limits | 9 | 4 | 3 | 2 | (12 + 6 + 2) / 9 = 2.22 | 20.0 |
| Cache keys | 6 | 0 | 5 | 1 | (0 + 10 + 1) / 6 = 1.83 | 11.0 |

State the formula and the severity scores under the table. The weight orders themes. It does not weight by account size, because the workspace's data may not have it, and it does not weight by revenue.

## Movement labels

Compare voices in the period with voices in the previous period of the same length.

| Label | Test |
|---|---|
| new | No records in the previous period, three or more voices in this one |
| rising | Voices up by 50 percent or more and by at least 2 voices |
| steady | Between rising and falling |
| falling | Voices down by 50 percent or more and by at least 2 voices |
| quiet | Fewer than 2 voices in this period, at least 2 in the previous |
| resolved | The theme's records are all shipped or declined and no new voice arrived in the period |

Report both counts: "rising: 4 voices to 9". A label alone is not evidence. When both periods are under 4 voices, label the theme steady and say the base is small.

## Journey stage

Place each theme at the stage where developers hit the problem, from the records' Problem fields: Discovery, First Impression, Onboarding Setup, First Value, Adoption, Expansion or Advocacy. A theme spanning two stages takes the earliest stage where a developer is stopped.

## Loop health

| Measure | Definition |
|---|---|
| Qualifying records | Records meeting the routing test in `feedback-capture` |
| Routed share | Qualifying records with a ticket, as a share and a count |
| Shipped | Routed records whose fix is verified shipped |
| Replied | Shipped records with a posted reply |
| Oldest unrouted | The record that meets the test, has no ticket and has the oldest first seen date |

Report counts with their base ("11 of 14"), not only shares.

## Questions for owners

One question per top-five theme. A good question can be answered by looking at the evidence: "Four of nine voices are in CI and five are local. Does the fix differ?" A poor one gives an instruction: "Prioritise retries."

## Worked example

Period 30 Oct to 27 Nov, previous period 2 Oct to 29 Oct. The theme "Retries and rate limits": 9 voices this period, 4 previous; 4 of 9 block. Rising (4 to 9, up 125 percent and 5 voices). Weight 20.0. Records: 5, of which 2 routed, 1 closed (shipped, per the feedback-close artifact). Loop health for the theme: 3 qualifying records, 2 routed, 1 shipped, 0 replied. Question for the owner: "Does the Retry-After fix cover the CI cases, where 4 of 9 voices hit it?"
