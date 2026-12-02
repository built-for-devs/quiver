# Dashboard spec template

The skeleton every run of this skill fills. Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do).

## Title block

- **Purpose:** tells a reader which roles the spec covers and in which tool it would be built.
- **Length:** 20 to 40 words.
- **Structure:** `# Dashboard spec: <roles>`, then one line: audience, date, owner, analytics tool, Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. Roles and questions

- **Purpose:** each role holder confirms the questions their dashboard answers.
- **Length:** 100 to 300 words.
- **Structure:** a table, then a list of skipped roles with the reason:

  | Role | Holder | Cadence | Questions |
  |---|---|---|---|
- **Voice notes:** questions are in the role's words; three to five each.

## 2. Dashboards

- **Purpose:** the builder creates each tile from its definition.
- **Length:** 150 to 400 words per dashboard.
- **Structure:** one `###` per role with a table:

  | Tile | Question | Metric slug | Definition | Source | Where | Chart | Benchmark |
  |---|---|---|---|---|---|---|---|
- **Voice notes:** eight tiles at most; "needs tracking" for a question with no event, naming the event to add.

## 3. Benchmarks

- **Purpose:** the reader sees how each benchmark was derived.
- **Length:** 80 to 250 words.
- **Structure:** a table:

  | Metric slug | Own usual range | Readings used | Strategy target | External benchmark | Source and date |
  |---|---|---|---|---|---|
- **Voice notes:** "no external benchmark" where none was sourced; no figures from memory.

## 4. Alerts

- **Purpose:** each owner agrees to the alerts they will receive.
- **Length:** 80 to 300 words.
- **Structure:** a table:

  | Metric slug | Condition | Owner | First action | Notify |
  |---|---|---|---|---|
- **Voice notes:** at most five per role; no alert without an owner and an action.

## 5. Build plan

- **Purpose:** the approver sees what will be created and what will become tasks.
- **Length:** 50 to 200 words.
- **Structure:** a table:

  | Dashboard | Tool can create | Alerts supported | Status on a yes |
  |---|---|---|---|

  Followed by existing dashboards found, which are never modified.
- **Voice notes:** names the tool; "unknown" stays unknown.

## Open decisions

- **Purpose:** what a person has to choose before this spec is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
