# Competitive asset audit template

The skeleton for the Competitive Asset Audit in `competitors`. Each section has four parts: Purpose, Length, Structure, Voice notes.

## Title block

- **Purpose:** says what was audited and when.
- **Length:** 20 to 40 words.
- **Structure:** `# Competitive asset audit: <scope>`, then one line: assets audited, claims checked, check date, owner, Quiver artifact link.
- **Voice notes:** no adjectives.

## 1. Status counts

- **Purpose:** the owner sees the size of the problem.
- **Length:** 20 to 60 words plus the table.
- **Structure:** `| Status | Count |` for current, changed, unverifiable, overclaimed, unchecked.
- **Voice notes:** a claim is never Current without a check date.

## 2. Claim register

- **Purpose:** every claim, where it lives, and its status.
- **Length:** one row per claim.
- **Structure:** `| Asset | Public? | Line | Claim | Source checked | Checked on | Status (current, changed, unverifiable, overclaimed) | Flag |`. Flag reads "unconfirmed absence" for a cross not confirmed in docs or a trial, and "unsupported why-we-win" for a win claim with no `proofPoints` entry or source.
- **Voice notes:** public pages first, then call scripts, then internal documents. Every row has a check date.

## 3. Fix list

- **Purpose:** the editor applies each fix without asking.
- **Length:** one row per fix, replacement wording under 40 words.
- **Structure:** `| Priority | Asset | Current wording | Replacement wording | Fix in competitor data first? | Task id |`. Public pages take the top priorities. Each row also becomes a `create_task`.
- **Voice notes:** "not listed on <page> (as of <date>)" in place of an unconfirmed absence; no motive.

## Open decisions

- **Purpose:** what a person chooses before fixes are made.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list with a recommended answer each.
- **Voice notes:** leave out when nothing is open.
