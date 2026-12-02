# Strategy template

The skeleton every run of this skill fills. It produces two artifacts: the strategy (sections 1 to 6) and the playbook (sections P1 and P2). Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do).

## Title block

- **Purpose:** tells a reader which period and stage this strategy covers and who owns it.
- **Length:** 20 to 40 words.
- **Structure:** `# Strategy: <subject>`, then one line: audience, stage, period, owner, Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. Where we are

- **Purpose:** the approver sees the facts the strategy rests on and the stage's biggest risk.
- **Length:** 150 to 350 words.
- **Structure:** a paragraph naming the stage and its failure mode with the supporting fact, then a table:

  | Fact | Value | Source |
  |---|---|---|

  Rows: the previous measures and results, active hypotheses, the largest learning, current campaigns.
- **Voice notes:** facts with links; a previous measure with no result reads "unmeasured".

## 2. Objectives and measures

- **Purpose:** the team and every reporting skill read what success is.
- **Length:** 150 to 400 words.
- **Structure:** a table:

  | Objective | Key result | Metric slug | Baseline | Target | Source | Owner |
  |---|---|---|---|---|---|---|
- **Voice notes:** one to three objectives; two to four key results each; proposed targets are labelled with their basis.

## 3. Bets

- **Purpose:** the owners see what will be done and when it stops.
- **Length:** 200 to 500 words.
- **Structure:** a table:

  | Bet | Hypothesis | Key result | Owner | Cost | Kill criterion |
  |---|---|---|---|---|---|
- **Voice notes:** three to five bets, at most two new; money is marked "needs approval".

## 4. Not doing

- **Purpose:** the team stops relitigating rejected options.
- **Length:** 80 to 250 words.
- **Structure:** a table:

  | Option | Reason | What would change the answer |
  |---|---|---|
- **Voice notes:** the last column names a fact, never a date.

## 5. Review rhythm

- **Purpose:** each measure has a reader.
- **Length:** 50 to 150 words.
- **Structure:** a table:

  | Measure | Read by | Compared against | Reported in |
  |---|---|---|---|
- **Voice notes:** uses skill names exactly.

## 6. Context proposals

- **Purpose:** the approver sees what will be proposed to context.
- **Length:** 50 to 200 words.
- **Structure:** the proposed `activeHypotheses` items, one per bet, with the evidence for each.
- **Voice notes:** none repeat existing items.

## P1. Stage failure modes (Playbook)

- **Purpose:** the team reads what to watch at this stage.
- **Length:** 80 to 200 words.
- **Structure:** a title block `# Playbook: <subject>`, then a table:

  | Failure mode | Sign in the data | What to do |
  |---|---|---|
- **Voice notes:** evergreen; no period names.

## P2. Tactics by journey stage (Playbook)

- **Purpose:** an owner picks a tactic when a condition holds.
- **Length:** 300 to 700 words.
- **Structure:** a table:

  | Journey stage | Tactic | Use when | Skill | Evidence |
  |---|---|---|---|---|
- **Voice notes:** at most four tactics per stage; no dates or targets; evidence reads "no evidence in this workspace" when that is true.

## Open decisions

- **Purpose:** what a person has to choose before this strategy is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
