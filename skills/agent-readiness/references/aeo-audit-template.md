# AEO audit template

The skeleton every run of this skill fills. Fails come before passes. The result is always "passes N of M", never a score. Each section has four parts: **Purpose**, **Length**, **Structure** and **Voice notes**.

## Title block

- **Purpose:** tells a reader which site, which run and what was compared.
- **Length:** 25 to 60 words.
- **Structure:** `# AEO audit: <site> <YYYY-MM-DD>`, then one line: key pages checked (count, and whether they came from the `pages` input or the navigation), compared with (date of the last audit or "first audit"), owner, Quiver artifact link.
- **Voice notes:** no adjectives.

## 1. Result and change

- **Purpose:** the reader sees the count and what moved since the last audit.
- **Length:** 40 to 140 words.
- **Structure:** one line: "Passes N of M." with the last audit's count beside it. Then a table:

  | Change | Checks |
  |---|---|

  Rows: newly passing, newly failing, still failing, newly applicable.
- **Voice notes:** check numbers and names; no percentage, no grade.

## 2. Fails

- **Purpose:** the site owner sees exactly what failed and why.
- **Length:** 80 to 400 words.
- **Structure:** a table, in check order:

  | # | Check | Evidence (URL, status, line) | Fix |
  |---|---|---|---|

  Fix holds the fix number (F1, F2) or "deliberate per <source>". Then, when check 1 is among the fails or the passes, a crawler table:

  | Crawler | Allowed | Matched line |
  |---|---|---|

  All eight crawlers listed, each separately.
- **Voice notes:** evidence is what was fetched and found, quoted; must not explain why AEO matters.

## 3. Fixes

- **Purpose:** each fix is ready to apply as written once a decision is answered yes.
- **Length:** 100 to 700 words.
- **Structure:** one sub-heading per fix, `### F<n>: <check number> <short name>`, then one line: the repo and path it touches. Then the fix itself in a code block (diff, file content or JSON-LD) or, for content fixes, the rewritten paragraph or the brief as a short list.
- **Voice notes:** real values from the site only, no placeholders; rewritten copy follows `brandVoice` and uses claims from `proofPoints` only.

## 4. Passes

- **Purpose:** the reader sees what holds, with the proof.
- **Length:** 60 to 300 words.
- **Structure:** a table, in check order:

  | # | Check | Evidence (URL, status, line) |
  |---|---|---|

- **Voice notes:** one evidence line per check; no praise.

## 5. Not applicable and not run

- **Purpose:** the reader sees which checks left M and why.
- **Length:** 0 to 120 words.
- **Structure:** a table:

  | # | Check | Result | Reason |
  |---|---|---|---|

  Result is "not applicable" or "not run"; a not-run reason names what would unlock it.
- **Voice notes:** leave the section out when all twenty applied and ran.

## Open decisions

- **Purpose:** one approval per fix.
- **Length:** 0 to 250 words.
- **Structure:** the Decisions block from conventions section 9, one line per fix: `- D<n> | yes_no | <carrying skill> | <action>? | recommend: <yes|no> | reason: <one line> | score: <n>/30 | evidence: <failing URL> | artifact: <artifact link>`.
- **Voice notes:** one action per line; leave the section out when there are no fixes.
