# Enrichment profile template

The skeleton every run of this skill fills. Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do).

## Title block

- **Purpose:** tells a reader in one glance which batch this is, for whom and which sources were used.
- **Length:** 20 to 40 words.
- **Structure:** `# Enrichment: <batch name>`, then one line: audience, date, score, Quiver artifact link.
- **Voice notes:** no adjectives.

## 1. Batch and sources

- **Purpose:** the reader sees what was asked, what resolved and what it cost.
- **Length:** 60 to 140 words.
- **Structure:** one table:

  | Item | Value |
  |---|---|
  | Contacts supplied | |
  | After cleaning | |
  | Resolved to a company | |
  | Resolved to a person | |
  | Not found | |
  | Sources used | |
  | Paid calls made and cap | |

- **Voice notes:** counts only. Name Treg as connected or not.

## 2. Profiles

- **Purpose:** the next skill and the person read each profile and its fit.
- **Length:** 40 to 80 words per contact.
- **Structure:** one table, one row per contact:

  | Contact id | Company | What it does | Engineering size | Role | Seniority | Stack | Country | Fit | Confidence |
  |---|---|---|---|---|---|---|---|---|---|

- **Voice notes:** every cell with a value is covered by a row in section 3 for the same contact id. Empty cells read "not found". No names beyond what the supplied list contained.

## 3. Sources and footprint

- **Purpose:** the reader checks every claim against a public URL.
- **Length:** 40 to 120 words per contact.
- **Structure:** one table:

  | Contact id | Fields | Value | Source URL | Read on | Confidence |
  |---|---|---|---|---|---|

  Then the public footprint, at most three items per contact:

  | Contact id | Item | URL | Why it matters to the audience |
  |---|---|---|---|

- **Voice notes:** one row per source page; a row lists every field that page supports. URLs are public. An inferred field states its inference in the Value column.

## 4. Fit

- **Purpose:** the person deciding what to do next uses it to separate the audience from the rest.
- **Length:** 60 to 160 words.
- **Structure:** one table:

  | Contact id | Fit | Role | Stack | Company size | Reasons |
  |---|---|---|---|---|---|

- **Voice notes:** fit is a match to the audience entry, not a judgment of the person. Reasons are short clauses with the matching field.

## 5. Gaps

- **Purpose:** the reader sees what is unknown and why.
- **Length:** 40 to 120 words.
- **Structure:** one table:

  | Contact id | Field | Why empty | What would fill it |
  |---|---|---|---|

- **Voice notes:** "not found" is a result. Name Treg where it would add the field.

## 6. Handling

- **Purpose:** the person confirms what was collected, what was excluded and how long it stays.
- **Length:** 40 to 100 words.
- **Structure:** a short list: fields collected, fields never collected, retention, who can read the artifact.
- **Voice notes:** state the retention the person chose. Never invent one.

## Open decisions

- **Purpose:** what a person has to resolve before the profiles are used.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one item per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
