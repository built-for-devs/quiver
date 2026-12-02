# Directory plan template

The skeleton every run of `directory-submissions` fills. Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do). Targets come from [directory-list.md](directory-list.md), copy from [positioning-variations.md](positioning-variations.md) and [listing-kit.md](listing-kit.md), registry files from [agent-registry-files.md](agent-registry-files.md), and the tracker from [submission-tracker-template.csv](submission-tracker-template.csv).

## Title block

- **Purpose:** tells a reader in one glance what is being listed, for whom and by when.
- **Length:** 20 to 40 words.
- **Structure:** `# Directory plan: <product>`, then one line: audience slug, date, launch date, owner, Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. Readiness

- **Purpose:** the owner sees what blocks submission and who fixes it.
- **Length:** 120 to 250 words.
- **Structure:** a table of the nine readiness questions:

  | # | Question | Answer | Block | Fix | Owner | Due |
  |---|---|---|---|---|---|---|

  Block is `hard` for questions 1 to 7 answered no, `soft` for 8 and 9, `none` otherwise. A closing line states whether submission may start.
- **Voice notes:** a hard block means no submission. Evidence for each answer is a URL or "asked, answer from <person>".

## 2. Tier selection

- **Purpose:** the owner agrees which tiers apply and why the others are skipped.
- **Length:** 150 to 300 words.
- **Structure:** a table, one row per tier in the directory list:

  | Tier | Applies | Directories chosen | Reason or skip reason | Lead framing |
  |---|---|---|---|---|

- **Voice notes:** every skipped tier has a reason in the product's own terms (no MCP server, no integrations, not local). Directories with high domain rating and no organic traffic are marked as badge-swap risks and kept out of the strategy. Each chosen directory has a verified liveness check or is marked unscreened.

## 3. Destination pages

- **Purpose:** the content owner sees what must exist before links point at it.
- **Length:** 100 to 250 words.
- **Structure:** a table:

  | Page | URL pattern | Status (live, indexed, missing) | Owner | Task link |
  |---|---|---|---|---|

  covering three or more alternative pages, three or more use-case pages, a template gallery if the category fits, one best-of post, and integration pages when integrations ship.
- **Voice notes:** comparison pages state competitor facts that can be checked. A missing page is a task, not a note.

## 4. Listing copy

- **Purpose:** the submitter pastes the right variant for each surface.
- **Length:** 200 to 500 words.
- **Structure:** a table of tier variants:

  | Surface | Lead with | Tagline (under 10 words) | Short description (60 characters) | Long description, opening sentence | Tags |
  |---|---|---|---|---|---|

  followed by a pointer to the full 150-word descriptions in the listing kit.
- **Voice notes:** variants differ in opening sentence, emphasis and audience framing; none repeats another's long description. Claims come from `proofPoints` only. Nothing from `wordsToAvoid`.

## 5. Submission batches

- **Purpose:** the submitter works a dated list, and the approver says yes to a named batch.
- **Length:** 150 to 350 words.
- **Structure:** a table:

  | Batch | Dates | Directories | Route (API, CLI, PR, form) | Variant | Approval decision | Status |
  |---|---|---|---|---|---|---|

  followed by the order rule for registries (official registry first when an MCP server exists) and the list of steps a person must do (accounts, CAPTCHAs, payments).
- **Voice notes:** one route per directory, chosen in the order API, CLI or PR, then form. No paid listings. Contact details use the brand name and a role email on the product domain.

## 6. Product Hunt and reviews

- **Purpose:** the launch owner runs the anchor event and the review drive from one table.
- **Length:** 200 to 400 words.
- **Structure:** two tables.

  | Date | Day offset | Action | Owner |
  |---|---|---|---|

  for the Product Hunt prep, and

  | Users asked | Asked on | Review link sent | Follow-up date | Reviews posted |
  |---|---|---|---|---|

  for the 10-in-30 drive, with the G2 report cutoffs that fall in the window.
- **Voice notes:** the ask is for feedback, never upvotes. Launch is on a Tuesday, Wednesday or Thursday at 12:01 AM Pacific. Incentives stay within the review site's stated rules.

## 7. Targets and tracking

- **Purpose:** the owner knows what numbers to check and how a backlink is verified.
- **Length:** 120 to 250 words.
- **Structure:** a table:

  | Metric | Baseline | Day 30 target | Day 90 target | Source |
  |---|---|---|---|---|

  then the backlink verification rule: fetch the listing HTML, find the anchor to the product, record its `rel` tokens and the timestamp.
- **Voice notes:** baselines are measured or marked "ask". Targets are the method's reference targets, labelled as such. A listing is recorded as live only after the public page has been seen.

## Open decisions

- **Purpose:** what a person has to choose before this plan is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
