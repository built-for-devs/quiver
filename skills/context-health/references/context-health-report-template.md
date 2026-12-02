# Context health report template

The report every run fills. Each section has **Purpose**, **Length**, **Structure** and **Voice notes**.

## Title block

- **Purpose:** tells a reader which workspace was checked, when, and which stores.
- **Length:** 15 to 40 words.
- **Structure:** `# Context health: <YYYY-MM-DD>`, then one line: workspace, stores checked, run by (person or agent), Quiver artifact link.
- **Voice notes:** no adjectives.

## 1. Counts

- **Purpose:** the reader sees in one table where the problems cluster.
- **Length:** 20 to 80 words.
- **Structure:** a table, rows are the four checks, columns are the stores:

  | Check | Context | Memory | Artifacts | Research |
  |---|---|---|---|---|

  then one line: findings by severity (`3: <n> · 2: <n> · 1: <n>`).
- **Voice notes:** zeros shown as 0, never blank.

## 2. Contradictions

- **Purpose:** the reader sees each pair of statements that can't both be true.
- **Length:** 0 to 300 words.
- **Structure:** a table, highest severity first:

  | # | Severity | Statement A | Statement B | Where | Fix |
  |---|---|---|---|---|---|

- **Voice notes:** quote both statements exactly, with field names or artifact titles.

## 3. Stale facts

- **Purpose:** the reader sees what was true once and may not be.
- **Length:** 0 to 250 words.
- **Structure:** a table:

  | # | Severity | Fact | Last evidence or change | Where | Fix |
  |---|---|---|---|---|---|

- **Voice notes:** dates, not "old".

## 4. Duplicates

- **Purpose:** the reader sees which items repeat and which one is kept.
- **Length:** 0 to 200 words.
- **Structure:** a table:

  | # | Severity | Kept | Duplicate | Why the kept one | Fix |
  |---|---|---|---|---|---|

- **Voice notes:** one reason per row.

## 5. Unfiled research

- **Purpose:** the reader sees evidence that exists but isn't in Quiver's research.
- **Length:** 0 to 200 words.
- **Structure:** a table:

  | # | Severity | Quote or fact | Found in | Fix |
  |---|---|---|---|---|

- **Voice notes:** verbatim quotes only; never the team's words.

## 6. Fixes routed

- **Purpose:** the reader sees what was proposed, what waits on a decision and what became a task.
- **Length:** 30 to 200 words.
- **Structure:** a table, one row per finding:

  | # | Route | Quiver object | Link |
  |---|---|---|---|

  Route is one of: proposal, decision, task, none (with the reason).
- **Voice notes:** every finding from sections 2 to 5 appears once.

## 7. Coverage

- **Purpose:** the reader sees what was read and what was skipped.
- **Length:** 20 to 80 words.
- **Structure:** one line per store: what was read (counts), what was skipped and why, any tool missing or failing.
- **Voice notes:** name missing tools exactly.

## Open decisions

- **Purpose:** the decisions this run raised, for answering in `/artemis:decisions`.
- **Length:** 0 to 200 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
