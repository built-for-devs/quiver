# Asset inventory template

The skeleton every run of `asset-library` fills. Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do).

## Title block

- **Purpose:** tells a reader the scope, the sources and when the inventory was taken.
- **Length:** 20 to 50 words.
- **Structure:** `# Asset library: <scope>`, then one line: date, owner, number of assets listed, number of sources read, Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. Summary

- **Purpose:** the reader sees the state of the library in one view.
- **Length:** 60 to 150 words plus the table.
- **Structure:** a short paragraph naming the most urgent finding, then:

  | Status | Count | Examples |
  |---|---|---|
  | current | | |
  | stale | | |
  | check | | |
  | undated | | |
  | missing | | |

- **Voice notes:** counts match section 3. The paragraph names the asset and the page it affects, not a general concern.

## 2. Sources read

- **Purpose:** shows what the inventory stands on and what it could not see.
- **Length:** 80 to 200 words plus the table.
- **Structure:**

  | Source | Type | What it listed | Not readable or missing |
  |---|---|---|---|

  Type is person's list, export, Quiver artifact, Quiver content or earlier inventory.
- **Voice notes:** a source named by the person and not received is a row, with the gap stated. No source, no asset.

## 3. Inventory

- **Purpose:** the full list of assets, one row each.
- **Length:** one row per asset.
- **Structure:**

  | Asset | Type | Location | Owner | Format and size | Last updated | Product version shown | Used in | Permission | Status |
  |---|---|---|---|---|---|---|---|---|---|

  Type is logo, wordmark, icon, screenshot, diagram, illustration, photo, video, template, slide master, customer logo or social image.
- **Voice notes:** `unknown` for any field without information. Used-in only where a link or exact file name matches. Status is `current`, `stale`, `check` or `undated`.

## 4. Stale and check

- **Purpose:** tells owners what to look at and why.
- **Length:** 100 to 350 words plus the table.
- **Structure:**

  | Asset | Status | Reason | Evidence | Fix | Owner |
  |---|---|---|---|---|---|

- **Voice notes:** the reason is a checkable fact (shows the old product name; predates release 2.4.0 of 2026-06-18). Evidence is a link or a dated record. `check` rows say what a person should look at.

## 5. Gaps

- **Purpose:** lists assets that are needed and absent.
- **Length:** 80 to 250 words plus the table.
- **Structure:**

  | Needed asset | Needed by | Why | Owner | Task |
  |---|---|---|---|---|

  Needed by is a page brief, a page of site copy or a standard item for the brand.
- **Voice notes:** every row names what asks for the asset. No gap listed for an item the company has no use for.

## 6. Duplicates and naming

- **Purpose:** reduces confusion about which file is the right one.
- **Length:** 0 to 200 words plus the table.
- **Structure:**

  | Asset | Where it appears | Problem | Suggested single source |
  |---|---|---|---|

- **Voice notes:** leave the section out when none are found.

## 7. Changes since the last inventory

- **Purpose:** shows movement.
- **Length:** 0 to 200 words plus the table.
- **Structure:**

  | Asset | Change | Since |
  |---|---|---|

  Change is new, removed or became stale.
- **Voice notes:** state the date of the earlier inventory. Leave the section out when there is no earlier inventory.

## 8. Tasks

- **Purpose:** the owners know what to do.
- **Length:** at most five rows.
- **Structure:**

  | Task | Asset or gap | Owner | Due | Link |
  |---|---|---|---|---|

- **Voice notes:** each task is concrete and checkable. The due date is the one the person gave.

## Open decisions

- **Purpose:** what a person has to supply or choose.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one item per line, each with the recommended answer: missing sources, assets with unknown owners, naming choices. When the score is below the rubric's `high`, the first line is the `answer` decision.
- **Voice notes:** leave out any item that is not a real choice. Never pad it.
