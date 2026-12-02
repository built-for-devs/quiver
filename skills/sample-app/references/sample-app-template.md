# Sample app template

The skeleton every run of this skill fills. Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do).

## Title block

- **Purpose:** tells a reader which sample this is, for whom and where it will live.
- **Length:** 20 to 40 words.
- **Structure:** `# Sample app: <name>`, then one line: audience, date, owner, target repo and path, Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. Audience and first project

- **Purpose:** the reviewer sees why this project was chosen over the others.
- **Length:** 80 to 180 words.
- **Structure:** a table.

  | Candidate | Job | Stack | Shows of the product | Chosen | Reason |
  |---|---|---|---|---|---|

- **Voice notes:** three candidates, one chosen. Reasons name the research entry or the audience field.

## 2. Scope

- **Purpose:** the reviewer sees what the sample does and what it leaves out.
- **Length:** 60 to 150 words.
- **Structure:** a table.

  | In scope | Out of scope | Why |
  |---|---|---|

  Rows include the core loop, the one production concern, and each exclusion.
- **Voice notes:** every exclusion has a reason.

## 3. Stack

- **Purpose:** the reviewer sees each choice and the alternatives skipped.
- **Length:** 50 to 150 words.
- **Structure:** a table.

  | Choice | Value | Why | Skipped |
  |---|---|---|---|

  Rows: language and runtime, framework, package manager, test runner, CI.
- **Voice notes:** versions from the product's manifests or the verification run.

## 4. Files

- **Purpose:** the contents of the sample, ready to commit.
- **Length:** at most 15 files; 150 to 700 words of code and text.
- **Structure:** a code block with the tree, then each file as a heading with its path and a fenced block.
- **Voice notes:** no stubs. `.env.example` has placeholders only.

## 5. Run it

- **Purpose:** a developer clones and sees the first success.
- **Length:** 40 to 120 words.
- **Structure:** a fenced block of at most three commands, then the expected output in a second block.
- **Voice notes:** the same text as the README's first success.

## 6. Verification

- **Purpose:** the reviewer knows what was run and what happened.
- **Length:** 50 to 150 words.
- **Structure:** a table.

  | Check | Command | Result | Evidence |
  |---|---|---|---|

  Result is passed, failed or not run with the reason.
- **Voice notes:** paste commands as run; evidence is output text.

## 7. Maintenance

- **Purpose:** the SDK team knows which releases can break the sample.
- **Length:** 30 to 100 words.
- **Structure:** a table.

  | Product surface | Used in | Check by |
  |---|---|---|

- **Voice notes:** one row per symbol, endpoint or flag the sample uses.

## Open decisions

- **Purpose:** what a person has to choose before this deliverable is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
