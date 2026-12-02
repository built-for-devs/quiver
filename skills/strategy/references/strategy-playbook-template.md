# Strategy playbook template

The skeleton for the playbook `strategy` saves beside each strategy, output type `strategy-playbook`. It is its own artifact: evergreen tactics the team picks from whatever the period. The rules are in `method.md` (Playbook rules). Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do).

## Title block

- **Purpose:** tells a reader which workspace and stage this playbook serves and which strategy it sits beside.
- **Length:** 15 to 40 words.
- **Structure:** `# Playbook: <subject>`, then one line: audience, stage, owner, the strategy artifact's link.
- **Voice notes:** no tagline, no adjectives, no period name.

## 1. Stage failure modes

- **Purpose:** the team reads what to watch at this stage.
- **Length:** 80 to 200 words.
- **Structure:** a table:

  | Failure mode | Sign in the data | What to do |
  |---|---|---|
- **Voice notes:** evergreen; no period names.

## 2. Tactics by journey stage

- **Purpose:** an owner picks a tactic when a condition holds.
- **Length:** 300 to 700 words.
- **Structure:** a table:

  | Journey stage | Tactic | Use when | Skill | Evidence |
  |---|---|---|---|---|
- **Voice notes:** at most four tactics per stage; no dates or targets; evidence reads "no evidence in this workspace" when that is true.
