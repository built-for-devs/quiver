# Change classification template

The skeleton for an event with at least one user-facing change. An event with none produces no artifact. Each section has four parts: **Purpose**, **Length**, **Structure** and **Voice notes**.

## Title block

- **Purpose:** tells a reader which repo, which range and what triggered the run.
- **Length:** 20 to 50 words.
- **Structure:** `# Change classification: <owner>/<repo> <short base>..<short head> <YYYY-MM-DD>`, then one line: trigger (webhook, poll or session), run id, Quiver artifact link.
- **Voice notes:** no adjectives.

## 1. Event

- **Purpose:** the reader sees what was read and what was skipped.
- **Length:** 30 to 100 words.
- **Structure:** a table:

  | Repo | Range | PRs merged | Direct commits | SHAs skipped as seen |
  |---|---|---|---|---|

- **Voice notes:** counts only.

## 2. User-facing changes

- **Purpose:** the reader sees each change users will notice, why, and where it went.
- **Length:** 60 to 400 words.
- **Structure:** a table:

  | Change | PR | Tier | Audience | Evidence | Launch run |
  |---|---|---|---|---|---|

  Evidence holds file paths, diff lines or labels. Then one line per audience pick saying why.
- **Voice notes:** the change in plain words a user would use; no internal jargon; no claims beyond the diff.

## 3. Internal changes

- **Purpose:** the reader sees every other change accounted for.
- **Length:** 30 to 250 words.
- **Structure:** a table:

  | Change | PR | Reason |
  |---|---|---|

- **Voice notes:** one reason per row, citing the files or label.

## 4. Behind flags

- **Purpose:** the reader sees changes that will need a run when their flag turns on.
- **Length:** 0 to 100 words.
- **Structure:** a table:

  | Change | PR | Flag | State in production config |
  |---|---|---|---|

- **Voice notes:** leave out when none.

## 5. Launch runs started

- **Purpose:** the reader sees what was handed to launch and what was skipped.
- **Length:** 20 to 120 words.
- **Structure:** a table:

  | Handoff | Tier | Changes | Audience | Launch artifact or skip reason |
  |---|---|---|---|---|

- **Voice notes:** a skip names the existing artifact or changelog entry.

## Open decisions

- **Purpose:** only when the classification scored below the `low` line twice.
- **Length:** 0 to 80 words.
- **Structure:** one line in the conventions Decisions format: `- D1 | answer | change-pipeline | Which of these changes are user-facing: <PR list>? | recommend: <list> | reason: <one line> | score: <n>/25 | evidence: <compare link> | artifact: <artifact link>`.
- **Voice notes:** leave the section out in every other run.
