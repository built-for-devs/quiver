# Email sequence template

The skeleton every run of `emails` fills. Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do). Sequence shapes come from [sequence-templates.md](sequence-templates.md), email types from [email-types.md](email-types.md) and copy rules from [copy-guidelines.md](copy-guidelines.md).

## Title block

- **Purpose:** tells a reader in one glance what the sequence is, for whom and who owns it.
- **Length:** 20 to 40 words.
- **Structure:** `# Email sequence: <name>`, then one line: audience slug, date, sequence type, owner, email tool, Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. Sequence overview

- **Purpose:** the owner agrees entry, goal and exit before any copy is read.
- **Length:** 100 to 200 words.
- **Structure:** a table:

  | Field | Value |
  |---|---|
  | Sequence name | |
  | Trigger | |
  | Goal (one conversion action) | |
  | Length (number of emails) | |
  | Timing (delay between emails, send windows, time zone rule) | |
  | Exit conditions | |
  | Success measure | |

  Then two lines: what the audience already knows at entry, and what other emails they receive.
- **Voice notes:** one primary goal. Exit conditions name the events (converted, unsubscribed, replied), not "when done".

## 2. Email map

- **Purpose:** a reviewer sees the arc and checks one job per email.
- **Length:** 150 to 350 words.
- **Structure:** a table, one row per email:

  | # | Job (one) | Send | Subject | Preview text | CTA (button text and destination) | Segment or condition |
  |---|---|---|---|---|---|---|

  Then one line on why the order and delays fit the sales cycle and product complexity.
- **Voice notes:** subject lines run 40 to 60 characters and hold up as the only line read; preview text runs about 90 to 140 characters and does not repeat the subject. No em dashes in either.

## 3. Email copy

- **Purpose:** the writer or tool operator pastes final copy.
- **Length:** per email, 50 to 125 words for transactional, 150 to 300 for educational, 300 to 500 for story-driven.
- **Structure:** one block per email, headed `Email <n>: <name>`, with lines `Send:`, `Subject:`, `Preview:`, `Body:`, `CTA:`, `Segment or conditions:`.
- **Voice notes:** hook, context, value, one CTA, a human sign-off. Short paragraphs, readable on a phone. Uses `brandVoice` and `customerLanguage`; never `wordsToAvoid`. No contrast reveals ("it's not X, it's Y"), negation lists, self-answered questions, stock openers, sign-off filler or fake "Re:" subjects. Product claims come from `proofPoints`.

## 4. Coordination and gaps

- **Purpose:** the lifecycle owner sees overlaps and holes.
- **Length:** 80 to 200 words.
- **Structure:** a table:

  | Other message (in-app, newsletter, billing) | Overlap with this sequence | Rule (suppress, delay, hand off) |
  |---|---|---|

  then a list of lifecycle emails missing from the audit, each with a task link.
- **Voice notes:** email supports in-app onboarding and does not repeat it.

## 5. Metrics plan

- **Purpose:** the owner knows what to check and what counts as working.
- **Length:** 80 to 180 words.
- **Structure:** a table:

  | Metric | Why it matters here | Baseline (source) | Benchmark and its source | First check date |
  |---|---|---|---|---|

  then the first test: one element, one hypothesis.
- **Voice notes:** baselines come from analytics or the person; blank baselines say "ask". Benchmarks are cited, never invented.

## Open decisions

- **Purpose:** what a person has to choose before this sequence is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
