# Migration guide template

The skeleton every run of `migration-guide` fills. Each section has four parts: **Purpose**, **Length**, **Structure** and **Voice notes**.

## Title block

- **Purpose:** tells the approver what the guide moves, from what, for whom.
- **Length:** 20 to 40 words.
- **Structure:** `# Migration guide: <alternative> to <product>`, then one line: audience slug, alternative version range, product minimum version, date, owner, Quiver content link.
- **Voice notes:** no tagline, no adjectives.

## 1. Who this is for

- **Purpose:** a reader decides in one minute whether this guide is theirs.
- **Length:** 60 to 150 words.
- **Structure:** a short paragraph with what the guide covers and what it leaves out, then why people move (two to four sentences from `switchingDynamics` and switcher quotes), then a "do not use this guide if" list of one to three items.
- **Voice notes:** must state the reasons people give, with the source; must not argue that the reader should switch.

## 2. Concept map

- **Purpose:** the reader translates what they know into the product's terms.
- **Length:** 100 to 300 words.
- **Structure:**

  | Alternative term | Product term | Relationship | Difference | Source |
  |---|---|---|---|---|

- **Voice notes:** one concept per row; the Difference column is empty only for `same`.

## 3. Before you start

- **Purpose:** the reader gathers what the steps need.
- **Length:** 60 to 150 words.
- **Structure:** a checklist of prerequisites (accounts, versions, access) and one command that inventories what the reader uses on the alternative.
- **Voice notes:** every item checkable; every command runs as written.

## 4. Steps

- **Purpose:** the reader performs the move.
- **Length:** 300 to 900 words.
- **Structure:** numbered steps. Each has one action or command, then "Expected:" with what the reader should see. Commands in code blocks.
- **Voice notes:** one action per step; objections that concern a step are answered under that step in one or two sentences.

## 5. Verification

- **Purpose:** the reader proves the move before cutting over.
- **Length:** 80 to 250 words.
- **Structure:**

  | Check | Command or action | Expected result |
  |---|---|---|

- **Voice notes:** results the reader can compare, not "it works".

## 6. Cutover and rollback

- **Purpose:** the reader switches traffic and knows how to go back.
- **Length:** 120 to 300 words.
- **Structure:** the cutover pattern and its one risk; ordered cutover steps; ordered rollback steps; what data written after cutover must be exported first.
- **Voice notes:** name the exact commands for rollback.

## 7. What does not carry over

- **Purpose:** the reader finds every gap before starting.
- **Length:** 60 to 250 words.
- **Structure:**

  | Alternative capability | Status in the product | Workaround | Source |
  |---|---|---|---|

  Status is `none`, `partial` or `different`.
- **Voice notes:** state gaps as behaviour; no softening.

## 8. Sources

- **Purpose:** the approver checks each statement about the alternative and each command.
- **Length:** 40 to 200 words.
- **Structure:**

  | Statement or command | Source | Read on |
  |---|---|---|

- **Voice notes:** ids and URLs, not "docs".

## Open decisions

- **Purpose:** what a person has to choose before the guide is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
