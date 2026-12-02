# Free tool spec template

The skeleton every run of `free-tools` fills. Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do). Tool types come from [tool-types.md](tool-types.md); cited cases and the evidence rules come from [tool-benchmarks.md](tool-benchmarks.md).

## Title block

- **Purpose:** tells a reader in one glance what tool is proposed, for whom and why.
- **Length:** 20 to 40 words.
- **Structure:** `# Free tool spec: <tool name>`, then one line: audience slug, date, goal, owner, Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. Goal and constraints

- **Purpose:** the owner and the approver agree on what the tool is for and what it may cost.
- **Length:** 80 to 160 words.
- **Structure:** a table:

  | Field | Value |
  |---|---|
  | Goal (leads, search traffic, brand, product education) | |
  | Audience and the problem they search for | |
  | Builders and hours available | |
  | Maintenance owner | |
  | Promotion budget | |

- **Voice notes:** one primary goal. The problem is written in `customerLanguage`.

## 2. Candidates and scorecard

- **Purpose:** the approver sees why this tool and not another.
- **Length:** 150 to 350 words.
- **Structure:** a table of the eight factors, each scored 1 to 5, one column per candidate plus an evidence column:

  | Factor | Candidate 1 | Candidate 2 | Candidate 3 | Evidence |
  |---|---|---|---|---|
  | Search demand exists | | | | |
  | Audience match to buyers | | | | |
  | Uniqueness versus existing tools | | | | |
  | Natural path to product | | | | |
  | Build feasibility | | | | |
  | Maintenance burden (inverse) | | | | |
  | Link-building potential | | | | |
  | Share-worthiness | | | | |
  | Total and verdict (25 or more strong, 15 to 24 promising, below 15 reconsider) | | | | |

- **Voice notes:** every score has evidence or the word "unmeasured" with the score 1. Uniqueness lists the tools that exist. A tool that duplicates an existing free tool says so in that row.

## 3. Recommended tool

- **Purpose:** the builder knows exactly what to make.
- **Length:** 200 to 400 words.
- **Structure:** the tool type; the one job in a sentence; then a table:

  | Inputs | Output | Logic or formula | Example result | Build route (custom, no-code, embed) |
  |---|---|---|---|---|

  then a list of what is in scope (core function, essential UX, basic lead capture) and a list of what is skipped with a reason for each (accounts, saved results, advanced features, edge cases).
- **Voice notes:** the tool is useful without the product. The output demonstrates the problem the product solves. No promise of a result the logic cannot produce.

## 4. Lead capture and product path

- **Purpose:** the owner decides how the tool turns use into leads.
- **Length:** 100 to 220 words.
- **Structure:** a table:

  | Gating choice (fully gated, partial, ungated plus optional, ungated) | Fields | What is previewed before the ask | Product step after the result | Where the lead goes |
  |---|---|---|---|---|

  followed by the reason this choice fits the goal.
- **Voice notes:** the minimum fields needed. The reason names the trade-off accepted (capture against usage).

## 5. Search and distribution

- **Purpose:** the owner knows how people will find and link to the tool.
- **Length:** 100 to 220 words.
- **Structure:** a table:

  | Target query | Supporting content | Who would link to it | Where it is shared | Source of the query data |
  |---|---|---|---|---|

- **Voice notes:** queries come from Search Console, Treg or the person; otherwise the cell says "unmeasured". Link prospects are named by type of site, not invented names.

## 6. Cost and value

- **Purpose:** the approver sees whether the tool is worth building.
- **Length:** 100 to 220 words.
- **Structure:** a table:

  | Build cost | Yearly maintenance | Security and input risks | Lead value (source) | Leads needed to break even | Evidence for the lead estimate |
  |---|---|---|---|---|---|

- **Voice notes:** lead value is multiplied by expected leads and compared to build plus maintenance. Estimates are labelled estimates. A benchmark from another company appears only with its source, cohort and denominator.

## 7. Measurement

- **Purpose:** the owner knows what proves the tool works.
- **Length:** 60 to 160 words.
- **Structure:** a table:

  | Metric | Definition | Source | Review date |
  |---|---|---|---|

  covering leads, qualification rate and trial or signup conversion measured in the workspace's own funnel.
- **Voice notes:** visitors and usage are tracked and never reported as success.

## Open decisions

- **Purpose:** what a person has to choose before this spec is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
