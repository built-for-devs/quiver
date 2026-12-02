# Growth teardown template

The skeleton every run of `reverse-engineer-marketing` fills. Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do). It wraps the upstream `playbook-template.md`: that file gives the table layouts for the Content, Funnel, Page Families, Strongest Links, Inside the Product, What the Team Says, Hidden Signals and 14-Day Start blocks, which go inside the sections named below. Quick mode fills sections 1, 2, 3, 6 and 8 with five plays. Every claim carries a label: Observed (with a link), Inferred (with what it was reasoned from), or Not found.

## Title block

- **Purpose:** tells a reader in one glance which company was studied, over what window, for whom and at what data cost.
- **Length:** 30 to 60 words.
- **Structure:** `# <Target>: how it grew, <Month Year> to <Month Year>`, then one line: mode, audience slug, date, owner, Quiver artifact link, rubric score, data cost against the cap, and "No affiliation with <Target>."
- **Voice notes:** no tagline, no adjectives.

## 1. In short

- **Purpose:** the reader gets the answer in four lines and decides whether to read on.
- **Length:** 60 to 120 words.
- **Structure:** four labelled lines: Curve (start, end, vendor, pull date, inflection month), Lined up with growth (one to three clusters with lift), Biggest gap for you, Start first.
- **Voice notes:** timing is a lead, not a verdict; must say "lined up with", never "caused".

## 2. Scorecard

- **Purpose:** the reader sees the measurable facts about the target in one table.
- **Length:** 80 to 160 words.
- **Structure:**

  | Metric | Value | Source and date |
  |---|---|---|

  Rows: monthly visits (one vendor), brand share of search traffic, top page family's share of non-brand traffic, AI citations or share of voice, referring domains, data cost so far.
- **Voice notes:** a metric whose tool was not connected reads `unavailable`; must not carry a bare number without its source and date.

## 3. The curve and the moves

- **Purpose:** shows what the target did around each month of growth.
- **Length:** 200 to 450 words.
- **Structure:** one source for the curve, then:

  | Date | Channel | Move | Reach | Lift (visits, brand searches) | Label | Link |
  |---|---|---|---|---|---|---|

  Followed by the clusters: which moves overlap in time, and which outside events (funding, press, seasonality, category growth) overlap the same months.
- **Voice notes:** credit the cluster, not the move nearest the jump; founder statements are labelled "reported" and checked against the data.

## 4. Funnel, inside the product and the team's claims

- **Purpose:** the reader sees how the company acquires, activates and monetizes.
- **Length:** 250 to 600 words.
- **Structure:** the Funnel table (acquisition, activation, revenue, referral, retention signals, hiring), the Inside the Product table when Stage 3 ran, and the What the Team Says table:

  | Stage | What the target does | Label | Link |
  |---|---|---|---|

- **Voice notes:** every Stage 3 row names the decision that approved the action; must not describe an image that was not opened (mark it "not read").

## 5. Hidden signals and content patterns

- **Purpose:** the reader finds what the obvious sources miss.
- **Length:** 150 to 400 words.
- **Structure:** Hidden Signals as five labelled bullets (infrastructure, positioning shifts, page rollout, paid promotion, counters), then one Content block per channel with sample size, counted traits of the top third against the bottom third, formulas and one real example each.
- **Voice notes:** rank within a channel only; a pixel is Inferred unless the ad library shows an ad.

## 6. Your gap and where they are weak

- **Purpose:** the owner sees what the target has that the workspace lacks, and where the target is losing.
- **Length:** 200 to 450 words.
- **Structure:**

  | Funnel stage | Target | This workspace | Gap |
  |---|---|---|---|

  A note states whether the comparison is estimate against estimate or uses the workspace's own data. Then weak spots:

  | Theme | Count | Date range | Source | Lines up with a dated move | Play that exploits it |
  |---|---|---|---|---|---|

- **Voice notes:** a theme needs five or more low reviews across more than one month; must not call one angry thread a weakness.

## 7. What won't transfer and plays to skip

- **Purpose:** keeps the plays honest.
- **Length:** 100 to 250 words.
- **Structure:** What Won't Transfer (brand search, accumulated links, audience, funding) and Plays to Skip:

  | Play | Why skipped |
  |---|---|

- **Voice notes:** a skipped play names the thing the workspace lacks.

## 8. Plays

- **Purpose:** the owner picks the play to start and hands it to the skill that runs it.
- **Length:** 80 to 150 words per play, up to eight plays.
- **Structure:** one block per play, ranked:

  | Rank | Play | Evidence (label, link, before or after the inflection, lift) | Gap | Run with (skill) | Keep going with (loop) | Effort | Metric to watch | Cost to try |
  |---|---|---|---|---|---|---|---|---|

  Below each, a paste-ready prompt naming the skill and the specifics.
- **Voice notes:** a play names the skill, the formula, the assets and the metric; must not say "post more".

## 9. Method notes and evidence index

- **Purpose:** lets another person recheck every number.
- **Length:** 100 to 250 words.
- **Structure:**

  | Item | Detail |
  |---|---|
  | Sources and pull dates | |
  | Blocked or unavailable | |
  | Images not read | |
  | Total data cost | |
  | Inferred claims | |
  | Accounts created and demos booked, with dates and the decision that approved each | |

- **Voice notes:** state that there is no affiliation with the target.

## Open decisions

- **Purpose:** what a person has to choose before the plays are final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer; the final line is the `pick_one` decision on which play starts first.
- **Voice notes:** leave out anything not open. Never pad it.
