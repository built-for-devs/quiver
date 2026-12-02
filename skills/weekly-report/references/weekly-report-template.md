# Weekly report template

The skeleton every run of this skill fills. Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do). The run's closing finding record is not a section of the artifact; it is the last output of the run (see SKILL.md).

## Title block

- **Purpose:** tells a reader which week this covers and what it was compared with.
- **Length:** 20 to 40 words.
- **Structure:** `# Weekly report: <week start> to <week end>`, then one line: compared with <previous start> to <previous end>, timezone, Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. Headline

- **Purpose:** the reader knows in one line how many measures left their usual range.
- **Length:** 20 to 60 words.
- **Structure:** the headline count ("<n> unusual moves"), then one sentence with one number.
- **Voice notes:** a count, never a verdict; no "good", "bad", "strong" or "weak".

## 2. Scorecard

- **Purpose:** the reader sees every plan measure this week against last week and its usual range.
- **Length:** 80 to 300 words.
- **Structure:** a table:

  | Measure | Slug | This week | Last week | Change | Usual range | Range check | Source |
  |---|---|---|---|---|---|---|---|

  Followed by one line naming the Strategy artifact the measures came from.
- **Voice notes:** a missing reading reads "not available" with the source that would supply it; units shown; no commentary in the table.

## 3. AI visibility

- **Purpose:** the reader sees where the brand stands with AI assistants and how that moved.
- **Length:** 60 to 250 words.
- **Structure:** a table per set:

  | Set | Run date | Score | Change vs previous run | Change vs four weeks back | Named in | Engines | Top gap |
  |---|---|---|---|---|---|---|---|

  Then one line per set where the engine lists differ, or where no run exists or none ran in the week.
- **Voice notes:** states "not like for like" when engines differ; names `artemis:ai-visibility` when no run exists; leave the section out when `aiVisibility` is absent from context.

## 4. Signals from the week's runs

- **Purpose:** the reader sees what the system and the team did.
- **Length:** 60 to 200 words.
- **Structure:** a table:

  | Signal | Count | Detail link |
  |---|---|---|

  Rows: decisions created, answered, completed; content published of planned; tasks completed, overdue; spend; failed or silent runs.
- **Voice notes:** counts with links; no prose about them.

## 5. What moved

- **Purpose:** the reader sees each measure outside its usual range and any event that fits it.
- **Length:** 0 to 250 words.
- **Structure:** one line per measure: name, value, change, usual range, recorded event or "cause not established", link.
- **Voice notes:** only measures outside their usual range and measures with a recorded event; leave out when none; a cause only from a recorded event.

## 6. Open work

- **Purpose:** the reader sees what is waiting on a person.
- **Length:** 30 to 150 words.
- **Structure:** a table:

  | Item | Kind | Age in days | Link |
  |---|---|---|---|

  Rows: open decisions and the three oldest overdue tasks.
- **Voice notes:** imperative titles copied from the item.

## Open decisions

- **Purpose:** what a person has to choose before this report is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open, which is the usual case for this report. Never pad it.
