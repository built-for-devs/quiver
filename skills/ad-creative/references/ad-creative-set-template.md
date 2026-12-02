# Ad creative set template

The skeleton every run of `ad-creative` fills. Formats for single outputs (standard, bulk CSV, static batch, review page, iteration report) are in `upstream-output-formats.md`; limits are in `platform-specs.md`. Each section has four parts: **Purpose**, **Length**, **Structure** and **Voice notes**.

## Title block

- **Purpose:** tells a reader in one glance which platform, audience and round this set is.
- **Length:** 20 to 40 words.
- **Structure:** `# Ad creative: <platform and format>, "<keyword or campaign>"`, then one line: audience, date, owner, round number and mode (generate, iterate, static batch, strategy loop), Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. Brief

- **Purpose:** the reviewer checks that the set answers the right brief.
- **Length:** 80 to 180 words.
- **Structure:** a table, then one grounding paragraph:

  | Item | Value | Source |
  |---|---|---|

  Rows: platform and format, offer, audience and awareness stage, proof available, words to avoid, already tested.

- **Voice notes:** every row names its Quiver field or request. The grounding paragraph names the quotes, reviews or comments the set draws on, with counts. If none exist, the set is not written.

## 2. Angles

- **Purpose:** shows why each angle exists and what it is expected to teach.
- **Length:** 120 to 300 words.
- **Structure:** a table, then a skipped list:

  | Angle | Motivation | Grounding source | Awareness | Test hypothesis |
  |---|---|---|---|---|

  Three to five rows. Then "Skipped:" with each skipped angle and its reason.

- **Voice notes:** angles differ by motivation, not by word choice. Each hypothesis names a metric, a comparison and a direction, and can lose. No angle repeats an item in `learnings`.

## 3. Creative

- **Purpose:** the person uploading the ads copies from here.
- **Length:** 150 to 500 words of copy, set by the platform's quantity limits.
- **Structure:** one block per angle, each a table:

  | # | Headline | Chars |
  |---|---|---|

  then descriptions or primary text in a table with the same columns.

- **Voice notes:** exact product name in every field. Follows `brandVoice`; uses `wordsToUse`; no `wordsToAvoid`. Specific over vague, benefit over feature. No contrast reveals, negation lists, colon reveals, stock phrases or em dashes. Sentence shapes vary across the batch. Headlines work alone and in any pairing.

## 4. Spec check

- **Purpose:** proves nothing will be truncated or rejected.
- **Length:** 40 to 100 words.
- **Structure:** a table:

  | Check | Result |
  |---|---|

  Rows: headlines within limit, descriptions within limit, trims made (with before and after counts), AI-tell scan, words to avoid.

- **Voice notes:** states counts, not "looks fine". Every trim shows both versions.

## 5. Test plan

- **Purpose:** the media owner knows what each asset is testing and when to judge it.
- **Length:** 60 to 160 words.
- **Structure:** a table:

  | Test | Metric | Comparison | Expected direction | Read after |
  |---|---|---|---|---|

  followed by one line naming the owner and the minimum impressions before any asset is retired.

- **Voice notes:** one variable per test. Expected direction carries a magnitude when a baseline exists. "Will resonate" is not a hypothesis.

## 6. Iteration log

- **Purpose:** keeps rounds comparable. Filled when the set iterates on performance data; otherwise one line: "Round 1, no prior data."
- **Length:** 0 to 150 words.
- **Structure:** the log block from the upstream skill: round, date, top performers with metrics, winning patterns, new variations, new angles, angles retired.
- **Voice notes:** metrics are quoted from the export, with its date range.

## Open decisions

- **Purpose:** what a person has to choose before this set is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
