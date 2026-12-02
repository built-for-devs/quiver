# SEO audit report template

The skeleton every run of `seo-audit` fills. Findings follow the method's priority order: crawlability and indexation, technical foundations, on-page, content quality, authority. Topic depth sits in the upstream references (`title-tags.md`, `international-seo.md`, `local-seo.md`, `rankings-push.md`, `ai-writing-detection.md`). Each section has four parts: **Purpose**, **Length**, **Structure** and **Voice notes**.

## Title block

- **Purpose:** tells the reader in one glance which site, scope and period this audit covers.
- **Length:** 20 to 50 words.
- **Structure:** `# SEO audit: <site>`, then one line: scope (full or named pages), data range, date, owner, Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. Executive summary

- **Purpose:** the owner decides what to fix first without reading the findings.
- **Length:** 120 to 250 words.
- **Structure:** an overall health sentence, then a table of the top three to five issues:

  | Rank | Issue | Impact | Where | Fix owner |
  |---|---|---|---|---|

  Then one line listing the quick wins by finding number.
- **Voice notes:** states what the data shows with the number and the range. Must not rate the site with an adjective.

## 2. Technical SEO findings

- **Purpose:** an engineer fixes crawl, indexation, speed, mobile, security and URL problems.
- **Length:** 200 to 600 words.
- **Structure:** a table, one row per finding, ordered by priority:

  | # | Issue | Impact | Evidence | Fix | Priority |
  |---|---|---|---|---|---|

  `Evidence` names the source: Search Console report and range, rendered page, header check, crawl export. A check that could not be run appears as a row with `Evidence` = "not measured: <reason>".
- **Voice notes:** one issue per row. URLs in full. Must not report schema as missing from a static fetch.

## 3. On-page SEO findings

- **Purpose:** the content owner fixes titles, descriptions, headings, internal links and images.
- **Length:** 150 to 450 words.
- **Structure:** the same table as section 2, plus a bulk table for titles when more than ten pages are in scope:

  | URL | Current title | Query it should win | Proposed title | Why |
  |---|---|---|---|---|

- **Voice notes:** proposed titles use `brandVoice` and avoid `wordsToAvoid`. Must not copy the AI writing patterns listed in `ai-writing-detection.md`.

## 4. Content findings

- **Purpose:** the content owner sees which pages deserve to rank and which need rework or removal.
- **Length:** 150 to 400 words.
- **Structure:** the same table, grouped under E-E-A-T signals, content depth and engagement; then a short list of pages at positions 8 to 20 with the fix from `rankings-push.md`.
- **Voice notes:** cites the query and position from Search Console. Must not recommend a rewrite without the query it targets.

## 5. Prioritized action plan

- **Purpose:** the owner assigns the work.
- **Length:** 100 to 250 words plus the table.
- **Structure:** a table in four groups (critical fixes, high-impact improvements, quick wins, long-term recommendations):

  | Group | Finding # | Action | Owner | Due |
  |---|---|---|---|---|

- **Voice notes:** one action per row, imperative, a named owner and a date. Long-term items name the measure that would show they worked.

## 6. Coverage

- **Purpose:** the reader knows what the audit read and what it could not.
- **Length:** 40 to 120 words.
- **Structure:** a list: Search Console property and range, analytics source and range, pages rendered, crawl source, `treg` and `magister` status.
- **Voice notes:** states what each missing source would have added.

## Open decisions

- **Purpose:** what a person has to choose before the work starts.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
