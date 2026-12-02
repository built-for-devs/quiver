# Docs audit template

The skeleton every run of this skill fills. Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do).

## Title block

- **Purpose:** tells a reader in one glance what was audited, against which version and when.
- **Length:** 20 to 40 words.
- **Structure:** `# Docs audit: <product>`, then one line: audience, date, docs path, source commit, Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. Scorecard

- **Purpose:** the docs owner sees every measure at once and the total.
- **Length:** 60 to 140 words.
- **Structure:** a table, then one sentence naming the lowest measure.

  | Measure | Result | Score (0 to 5) | Evidence |
  |---|---|---|---|

  Rows: Coverage, Accuracy, Time to first working result, Freshness, Findability, Docs score (sum out of 25).
- **Voice notes:** results as numbers with their denominators. `not measured` where it applies.

## 2. Coverage by stage

- **Purpose:** each stage's owner sees which jobs are served.
- **Length:** seven rows and 60 to 150 words of notes.
- **Structure:** a table in journey order.

  | Stage | Jobs | Served | Partly | Unserved | Score | Largest gap |
  |---|---|---|---|---|---|---|

- **Voice notes:** name the job in the audience's words in Largest gap. Mark jobs with no research source `assumed`.

## 3. Accuracy sample

- **Purpose:** the engineers who own the source see each wrong claim and its fix.
- **Length:** one row per wrong claim, plus one line with the sample size and the rule used.
- **Structure:** a line "Sampled N claims, verified V (P%)", then a table.

  | Claim | Page and line | Source and line | Result | Fix |
  |---|---|---|---|---|

  Result is wrong or unverified.
- **Voice notes:** quote the claim; the fix is paste-ready text.

## 4. Time to first working result

- **Purpose:** the owner of the quickstart sees where the clock went.
- **Length:** 50 to 150 words.
- **Structure:** a table, then one sentence on the run conditions (scratch directory, sandbox key, version).

  | Step | Command | Expected output | Seen | Clock |
  |---|---|---|---|---|

  When the quickstart was not run: counts of steps, commands, prerequisites and context switches, and the line `Time: not measured`.
- **Voice notes:** state who gave permission to run it, or that no permission was given.

## 5. Freshness and findability

- **Purpose:** the docs owner sees stale and hard-to-reach pages.
- **Length:** 60 to 200 words.
- **Structure:** two tables.

  | Stale page | Source file | Source commit | Symbol the page names |
  |---|---|---|---|

  | Audience phrase | Page with it in title or heading | Clicks from docs home |
  |---|---|---|

- **Voice notes:** structural checks only; do not claim search results.

## 6. Code and links

- **Purpose:** quick fixes for mechanical problems.
- **Length:** 30 to 100 words.
- **Structure:** a table.

  | Check | Count | First five locations |
  |---|---|---|

  Rows: broken internal links, fences without language tag, secret-looking strings.
- **Voice notes:** counts and paths only.

## 7. Top gaps

- **Purpose:** each row becomes a task.
- **Length:** at most eight rows.
- **Structure:** a table, P1 first.

  | Priority | Gap | Stage | Fix | Owner | Effort |
  |---|---|---|---|---|---|

- **Voice notes:** Fix starts with a verb and names the page.

## 8. Change since the last audit

- **Purpose:** shows whether the last round of fixes worked.
- **Length:** 0 to 120 words.
- **Structure:** a table.

  | Measure | Last audit | This audit | Cause |
  |---|---|---|---|

- **Voice notes:** leave the section out when there is no earlier audit, and say so in one line.

## Open decisions

- **Purpose:** what a person has to choose before this deliverable is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
