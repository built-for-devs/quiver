# Open-source program plan template

The skeleton every run of this skill fills. Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do).

## Title block

- **Purpose:** tells a reader in one glance which company's program this is, for whom and who owns it.
- **Length:** 20 to 40 words.
- **Structure:** `# Open-source program: <company>`, then one line: audience, date, owner, Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. Stance

- **Purpose:** the owner and leadership use it to agree what the company is doing in open source and why.
- **Length:** 100 to 220 words.
- **Structure:** a short paragraph, then a table:

  | Mode | Goal | Owner | Capacity (funds, hours) | Chosen |
  |---|---|---|---|---|

- **Voice notes:** goals are in the audience's terms. State each unchosen mode and why.

## 2. Inventory

- **Purpose:** the owner uses it to see what exists and what was unreadable.
- **Length:** 120 to 300 words.
- **Structure:** two tables:

  | Repository | License | Last release | Open issues | Oldest open PR | CONTRIBUTING | CoC | SECURITY | Templates | Governance |
  |---|---|---|---|---|---|---|---|---|---|

  | Dependency | Used in | Direct or indirect | Maintainers | Last release | Funding file |
  |---|---|---|---|---|---|

- **Voice notes:** every cell comes from the `repo` read. Mark unreadable cells "not readable".

## 3. Projects to support

- **Purpose:** the budget holder uses it to approve who gets support and how.
- **Length:** 150 to 320 words.
- **Structure:** one table, ranked by score:

  | Project | Score | Why (criticality, health, overlap) | Form of support | Amount or hours | Owner | Maintainer status |
  |---|---|---|---|---|---|---|

- **Voice notes:** cite the manifest or repository for each score. Amounts and hours are the person's. List excluded projects with the reason.

## 4. Guidelines for the company's own repos

- **Purpose:** the repo owner uses it to see which files to add or change.
- **Length:** 120 to 280 words.
- **Structure:** one table:

  | Repository | File or setting | Current state | Proposal | Pull request decision |
  |---|---|---|---|---|

- **Voice notes:** propose only for gaps found in the inventory. A response-time commitment names its owner. Sign-off approach is flagged for counsel.

## 5. Maintainer relations

- **Purpose:** the person writing to maintainers uses it to approach them on their terms.
- **Length:** 150 to 320 words.
- **Structure:** the principles in a short list, then a table with each draft below it:

  | Maintainer | Project | What we use it for | What we offer | Their stated preferences | Decision |
  |---|---|---|---|---|---|

- **Voice notes:** contribute first, ask second. No conditions, logos or quotes requested. Employees disclose their employer.

## 6. Public posture

- **Purpose:** the person approving uses it to see what is said publicly and who consented.
- **Length:** 80 to 180 words.
- **Structure:** one table:

  | Item | Channel | Names or sums included | Consent | Owner | Carried out by |
  |---|---|---|---|---|---|

- **Voice notes:** no maintainer or sum is named without consent. Never claim another project's work.

## 7. Risks and flags

- **Purpose:** the owner and counsel use it to see what could go wrong.
- **Length:** 100 to 220 words.
- **Structure:** one table:

  | Risk | How it shows up | Check | Owner | Needs counsel |
  |---|---|---|---|---|

- **Voice notes:** legal items are flagged and never drafted.

## 8. Measures

- **Purpose:** the owner uses it to read the program's results.
- **Length:** 60 to 140 words.
- **Structure:** one table:

  | Measure | Source | Owner | Read |
  |---|---|---|---|

- **Voice notes:** every measure has a source the `repo` adapter or research provides.

## Open decisions

- **Purpose:** what a person has to choose before this plan is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
