# Support insights report template

The skeleton every run of `support-insights` fills. Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do).

## Title block

- **Purpose:** tells a reader the period, the ticket base and how it was read.
- **Length:** 20 to 50 words.
- **Structure:** `# Support insights: <audience or "all audiences">`, then one line: period, tickets in period, tickets read (all or sample), support tool, date written, owner, Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. What the tickets say

- **Purpose:** the head of DevRel or support reads this to learn the main findings without the tables.
- **Length:** 80 to 180 words.
- **Structure:** three to five numbered findings, each one sentence of fact with its count and base, and one of consequence for tiers, feedback or docs.
- **Voice notes:** counts with bases; at least one finding about what is working (a category resolved fast, a cluster that shrank); no verbs like "flooded".

## 2. Ticket mix

- **Purpose:** support leads see where volume and time go.
- **Length:** 60 to 200 words across the table.
- **Structure:** a table, one row per category:

  | Category | Tickets | Share | Median first reply | Median resolution | Reopened | Resolved at tier |
  |---|---|---|---|---|---|---|

  Then one line stating fields the tool did not hold.
- **Voice notes:** "not available" where a field is missing; never estimate.

## 3. Proposed tiers

- **Purpose:** the head of support decides how work should be split.
- **Length:** 120 to 300 words across the table.
- **Structure:** a table, one row per tier:

  | Tier | Scope (categories) | Owner | Entry rule | Handoff rule | Observed median | Proposed target | Existing (if any) |
  |---|---|---|---|---|---|---|---|

- **Voice notes:** every target has its observed median beside it; categories with fewer than 10 tickets say "no target proposed: base under 10"; owners are roles or named people in the workspace.

## 4. Feedback found in tickets

- **Purpose:** product owners see which feedback records came from support.
- **Length:** 50 to 250 words across the table.
- **Structure:** a table:

  | Record | Title | Type | Support voices | Total voices | Created or merged | Ticket ids |
  |---|---|---|---|---|---|---|

  Then one line: how many records qualify for the routing test, and that `feedback-capture` offers them.
- **Voice notes:** titles are problems; no personal data; ticket ids only.

## 5. Deflection candidates

- **Purpose:** docs and community owners see what to publish or fix, and how large the cluster is.
- **Length:** 100 to 350 words across the table.
- **Structure:** a table, ordered by distinct askers:

  | # | Cluster | Distinct askers | Tickets | Stable answer | Answer in docs | Kind of fix | Owner | Output and date | Ceiling |
  |---|---|---|---|---|---|---|---|---|---|

  Then a line on earlier fixes: clusters actioned since the last report and their counts before and after.
- **Voice notes:** the ceiling is shown with its base and is never called a forecast; "docs presence unchecked" where docs were not read.

## 6. Sensitive items

- **Purpose:** the security owner sees what needs attention without the content being copied.
- **Length:** 0 to 80 words.
- **Structure:** a table:

  | Ticket id | Kind | Action for the security owner |
  |---|---|---|

- **Voice notes:** never the credential, address or name; omit the section when none.

## 7. Coverage

- **Purpose:** states what could not be seen.
- **Length:** 30 to 100 words.
- **Structure:** a table:

  | Item | Count | Note |
  |---|---|---|
  | Tickets in period | | |
  | Tickets read | | sample method if sampled |
  | Tickets with no category | | |
  | Fields not available | | |
  | Docs checked | | where docs live |

- **Voice notes:** must state the sample method and its base.

## Open decisions

- **Purpose:** what a person has to choose before this report is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer. The first line is the decision raised to create the tasks. The tier proposal is listed as a question.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
