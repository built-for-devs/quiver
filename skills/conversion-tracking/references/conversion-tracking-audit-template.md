# Conversion tracking audit template

The skeleton every audit run fills. It builds on the report in `audit-playbook.md` and keeps that report's finding classes (SETTINGS, CLIENT-SIDE, STRUCTURAL) and evidence labels (observed, reported, inferred). Each section has four parts: **Purpose**, **Length**, **Structure**, **Voice notes**.

## Title block

- **Purpose:** tells a reader in one glance which site was audited, for which symptom and how far the evidence reaches.
- **Length:** 20 to 40 words.
- **Structure:** `# Conversion tracking audit: <site>`, then one line: audience, date, owner, symptom in the person's own words, Quiver artifact link.
- **Voice notes:** no tagline, no adjectives. The symptom is quoted, not paraphrased.

## 1. Verdict and coverage

- **Purpose:** the person who owns the ad account reads this first and knows whether tracking is broken, partly working, working with normal numbers, or working with a campaign problem.
- **Length:** 40 to 90 words.
- **Structure:** one verdict sentence, then a table:

  | Checks applicable | Verified | Unknown | Not applicable | Audit status |
  |---|---|---|---|---|

  Audit status is graded, provisional or insufficient, per the playbook's scoring rules.
- **Voice notes:** an unknown lowers coverage, never health. Scope the verdict to what was checked; never write "this is working" from static analysis alone.

## 2. The three facts

- **Purpose:** the reader confirms the audit started from the right picture of the site.
- **Length:** 60 to 140 words.
- **Structure:** a table:

  | Question | Answer | Source |
  |---|---|---|
  | What counts as a conversion | | observed, reported or inferred |
  | Where it needs to land | | |
  | What runs the moment | | |

  Then one line: whether anything already sends from a server or a native integration, as reported by the person.
- **Voice notes:** every row carries its source label. "Inferred" is fine; "observed" for something reasoned is not.

## 3. Findings

- **Purpose:** the owner decides which fixes to approve, in order of impact.
- **Length:** 150 to 450 words.
- **Structure:** a ranked list. Each finding has: severity, name, evidence with its label, mechanism, fix with its class.

  | # | Severity | Finding | Evidence (label) | Mechanism | Fix | Class |
  |---|---|---|---|---|---|---|
- **Voice notes:** one cause per finding. "I could not find the cause" is a valid finding when the evidence does not resolve; list what was ruled out. Never promote an odd detail into a cause.

## 4. What is working

- **Purpose:** keeps the owner from touching what is healthy.
- **Length:** 30 to 100 words.
- **Structure:** a bulleted list of tags, platforms and signals verified healthy, each with its source label.
- **Voice notes:** always present. Say what was verified, not that things "look fine".

## 5. What I could not check

- **Purpose:** makes the rest of the report trustworthy by naming the edges of the evidence.
- **Length:** 50 to 150 words.
- **Structure:** a bulleted list: unpublished container changes, paused tags without API access, anything sent from a server or a native integration, the ad account itself, whether attribution works.
- **Voice notes:** never empty, never "nothing". A passing synthetic click ID proves transport only; say so when one was used.

## 6. Expected losses after the fixes

- **Purpose:** sets the honest ceiling for the owner's traffic profile so a remaining gap is not read as breakage.
- **Length:** 40 to 120 words.
- **Structure:** a table:

  | Loss | Typical size for this traffic | Recoverable by | Source |
  |---|---|---|---|

  Rows: ad blockers, Safari cookie limits, cross-device, consent denial (stated as not recoverable).
- **Voice notes:** sizes come from `discrepancies.md`. State the browser-side loss once. Mention that server-side options exist and where they are listed; name no single tool.

## 7. Next steps and named checks

- **Purpose:** the owner and the person running the checks know what happens in what order.
- **Length:** 60 to 180 words.
- **Structure:** an ordered list: settings flips first, then client-side fixes, then anything structural. Then a table of checks the person runs on platforms the audit could not reach:

  | Check | Where to look | Expected result | Owner | Due |
  |---|---|---|---|---|
- **Voice notes:** each check is concrete and dated. Each fix is the smallest reversible change.

## Open decisions

- **Purpose:** what a person has to approve before any change is made to the site, the container or the ad account.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per fix, each phrased as the exact change, with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. A test submission is a decision of its own and names the exact URL.
