# Journey metrics template

The skeleton every run of this skill fills. Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do).

## Title block

- **Purpose:** tells a reader which period, audience and definitions the numbers use.
- **Length:** 20 to 50 words.
- **Structure:** `# Journey metrics: <audience>`, then one line: period, window in days, unit, small-sample threshold, date, Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. Definitions

- **Purpose:** the reader checks what each stage means in events.
- **Length:** 100 to 250 words.
- **Structure:** a table:

  | Stage | Milestone | Event | Unit | Count in period | Source of definition |
  |---|---|---|---|---|---|

  Seven rows, in journey order.
- **Voice notes:** a stage with no event reads "no event"; an event with zero count says so.

## 2. Stage conversion

- **Purpose:** the reader sees how many reach the next stage.
- **Length:** 100 to 250 words.
- **Structure:** a table:

  | Stage | Entered | Reached next within window | Conversion | Prior period | Change in points | n note |
  |---|---|---|---|---|---|---|

  Followed by the included and excluded cohorts in one line.
- **Voice notes:** numbers only; rows under the sample threshold carry "n under 30, not compared".

## 3. Time in stage

- **Purpose:** the reader sees how long each step takes.
- **Length:** 80 to 200 words.
- **Structure:** a table:

  | Stage | Median days | 75th percentile days | n | Prior median |
  |---|---|---|---|---|
- **Voice notes:** a stage with n under the threshold is labelled and not compared.

## 4. Time to value

- **Purpose:** the reader sees how long a new developer takes to reach first value.
- **Length:** 50 to 150 words.
- **Structure:** a table:

  | Measure | This period | Prior period | n |
  |---|---|---|---|

  Rows: median and 75th percentile days from First Impression to First Value.
- **Voice notes:** no target unless the strategy sets one, then cite it.

## 5. Where the journey leaks

- **Purpose:** the reader sees the largest drop and who it concentrates in.
- **Length:** 100 to 300 words.
- **Structure:** one sentence naming the stage and the change in points, then a table:

  | Group | Entered | Reached next | Conversion | Share of cohort now | Share of cohort prior |
  |---|---|---|---|---|---|

  Then linked `activeHypotheses` entries for that stage.
- **Voice notes:** facts and counts; no cause stated.

## 6. Data gaps

- **Purpose:** the reader knows what the numbers cannot say.
- **Length:** 50 to 200 words.
- **Structure:** a bulleted list: stages with no event, zero-count events, excluded cohorts, small samples, counting problems; each with what would fix it.
- **Voice notes:** each gap names a skill or a tool that would close it.

## Open decisions

- **Purpose:** what a person has to choose before this report is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
