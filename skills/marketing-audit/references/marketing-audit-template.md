# Marketing audit template

The skeleton every run of this skill fills. A single-channel re-run replaces that channel's section and its scorecard row, and keeps the rest. Each section has four parts: **Purpose**, **Length**, **Structure** and **Voice notes**.

## Title block

- **Purpose:** tells a reader which site, which date, and whether this is a full audit or a one-channel re-run.
- **Length:** 25 to 60 words.
- **Structure:** `# Marketing audit: <site> <YYYY-MM-DD>`, then one line: audience, full audit or re-run of <channel>, compared with (date of last audit or "first audit"), owner, Quiver artifact link.
- **Voice notes:** no adjectives.

## 1. Scorecard

- **Purpose:** the reader sees every channel's number and the overall in one table.
- **Length:** 50 to 150 words.
- **Structure:** one line with the overall (mean of scored channels) and AI readiness as N of M. Then a table:

  | Channel | Score | Checks passed | Last audit | Change | Scored on |
  |---|---|---|---|---|---|

  Rows: Website, SEO, AI visibility, AI readiness (N of M in the Score column), Social, Paid. Not scored and not running channels say so in the Score column.
- **Voice notes:** numbers only; no grade letters, no colours described in words.

## 2. Website

- **Purpose:** the owner sees which website checks passed and why the number is what it is.
- **Length:** 80 to 250 words.
- **Structure:** one line with the score and points earned of available. Then a table:

  | Id | Check | Points | Result | Evidence |
  |---|---|---|---|---|

- **Voice notes:** evidence quoted or measured; not-run checks name the missing adapter.

## 3. SEO

- **Purpose:** the owner sees search performance against the checks.
- **Length:** 80 to 250 words.
- **Structure:** as Website, same table columns.
- **Voice notes:** branded and non-branded always separated.

## 4. AI visibility

- **Purpose:** the reader sees how assistants answer, from the latest run.
- **Length:** 50 to 180 words.
- **Structure:** one line with the score, the run date and a link to the run's report. Then a table:

  | Id | Reported | Value |
  |---|---|---|

- **Voice notes:** figures copied from the run; never re-scored here.

## 5. AI readiness

- **Purpose:** the reader sees the AEO audit result.
- **Length:** 40 to 150 words.
- **Structure:** "Passes N of M" with the audit date and a link. Then a table of fails:

  | # | Check | Decision raised by agent-readiness |
  |---|---|---|

- **Voice notes:** never a percentage.

## 6. Social

- **Purpose:** the owner sees each account against the checks.
- **Length:** 80 to 250 words.
- **Structure:** one line with the channel score. Then a table:

  | Id | Check | Points | <account> | <account> | Evidence |
  |---|---|---|---|---|---|

  One column per account, each cell pass, fail or not run.
- **Voice notes:** the cadence target names its source.

## 7. Paid

- **Purpose:** the owner sees whether paid traffic is tracked and lands well.
- **Length:** 30 to 200 words.
- **Structure:** when running, as Website, same table columns. When not, one line: "Not running: no paid sessions in 28 days and no ads in the public libraries checked."
- **Voice notes:** no spend or budget figures.

## 8. Top fixes

- **Purpose:** the owners see the five fixes worth most points.
- **Length:** 60 to 200 words.
- **Structure:** a table, ranked:

  | # | Fix | Check | Points lost | Owner | Due | Decision |
  |---|---|---|---|---|---|---|

  Then one line listing fixes left out because a task or decision exists.
- **Voice notes:** imperative fix lines; at most five.

## 9. Coverage

- **Purpose:** the reader sees what was read and what was missing.
- **Length:** 20 to 100 words.
- **Structure:** one paragraph: adapters connected, adapters missing with the channel or check each blocked, Treg present or not and what it would add.
- **Voice notes:** one sentence per missing piece.

## Open decisions

- **Purpose:** one approval per top fix.
- **Length:** 0 to 200 words.
- **Structure:** the Decisions block from conventions section 9, one line per fix: `- D<n> | yes_no | marketing-audit | Create the task '<fix>' for <owner>, due <date>? | recommend: yes | reason: <points lost> points on <check> | score: <n>/30 | evidence: <url> | artifact: <artifact link>`.
- **Voice notes:** leave the section out when there are no fixes. Never pad it.
