# Audience profile template

The skeleton every run of `audiences` fills. Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do).

## Title block

- **Purpose:** tells a reader which audience this is, what changed and how well it is evidenced.
- **Length:** 20 to 50 words.
- **Structure:** `# Audience: <audience name>`, then one line: slug, date, owner, job (create, revise, split or merge), number of research entries used, Quiver artifact link.
- **Voice notes:** no adjectives. The job is stated as a fact.

## 1. What changed

- **Purpose:** the approver sees the scale of the change before reading the evidence.
- **Length:** 60 to 150 words.
- **Structure:** one paragraph stating the job and the reason, then a table:

  | Field | Current | Proposed | Grade |
  |---|---|---|---|

  Only fields that change. For a new audience, the Current column reads `none`.
- **Voice notes:** state whether a split or merge changes other audiences' entries. No claim here that the sections below do not support.

## 2. Evidence base

- **Purpose:** a reader checks the sources and sees how independent they are.
- **Length:** 80 to 200 words plus the table.
- **Structure:** one paragraph on coverage (sources used, people represented, what is missing), then:

  | Source | Type | Person or role | Independent | Supports | Link |
  |---|---|---|---|---|---|

  Type is research entry, quote, win-loss note or context field. Independent is `yes` for a person not already counted.
- **Voice notes:** count people, not documents. State gaps ("no interview with a buyer outside engineering").

## 3. Profile

- **Purpose:** writers and sellers know who they are talking to.
- **Length:** 150 to 350 words plus the table.
- **Structure:**

  | Field | Statement | Grade | Evidence |
  |---|---|---|---|

  Fields in order: role and seniority, stack, company size and team shape, how they find tools, measured on, fears.
- **Voice notes:** one specific statement per row. Grade is A, B or C. No row without evidence; rows graded C are marked and moved to section 8.

## 4. Jobs, triggers and switching

- **Purpose:** shows why they look, what they are trying to do and what moving costs them.
- **Length:** 120 to 300 words plus the table.
- **Structure:**

  | Trigger | Job they hire the product for | What they leave | What the switch costs | What makes them do it anyway | Evidence |
  |---|---|---|---|---|---|

- **Voice notes:** triggers are events, not moods. Costs are the buyer's, stated in their terms.

## 5. The words they use

- **Purpose:** gives every writer the audience's language.
- **Length:** 80 to 250 words plus the table.
- **Structure:**

  | Phrase | About | Source | Seen in n sources |
  |---|---|---|---|

  About is the problem, an alternative or the outcome.
- **Voice notes:** verbatim phrases only, with the link. Company paraphrases are not allowed in this table.

## 6. How they evaluate and buy

- **Purpose:** tells sales, docs and content who needs what.
- **Length:** 100 to 250 words plus the table.
- **Structure:**

  | Role | What they do in the evaluation | Can block | Evidence |
  |---|---|---|---|

  Roles include the evaluator, the decider, the blocker and any budget holder.
- **Voice notes:** actions, not titles alone. Evidence or `to validate`.

## 7. Anti-personas

- **Purpose:** keeps outreach and copy from aiming at people who get little value.
- **Length:** 60 to 200 words plus the table.
- **Structure:**

  | Who | Looks like the audience because | Differs on | Objection they raise | Evidence |
  |---|---|---|---|---|

- **Voice notes:** defined by what they need, not by dislike. Link the objection entry when one exists.

## 8. Not proposed, to validate

- **Purpose:** keeps hypotheses out of context while keeping them visible.
- **Length:** 40 to 200 words plus the table.
- **Structure:**

  | Claim | Why not proposed | Task |
  |---|---|---|

- **Voice notes:** every row has a concrete validation task. The Task column holds the `create_task` link after the decision, empty before.

## 9. Proposed context block

- **Purpose:** shows exactly what will be proposed after the decision is answered yes.
- **Length:** 80 to 300 words including the block.
- **Structure:** a JSON code block with the audience entry (`slug`, `name`, `who`, `measuredOn`, `fears`, `words`), then one line saying whether the proposal targets `audiences` (complete map) or `icpDefinition`, and a list of entries unchanged.
- **Voice notes:** the JSON parses as written. Key names match the existing entries in context. Only grade A and B statements appear, with grade B marked in the text as single source.

## Open decisions

- **Purpose:** what a person has to choose before this profile is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer. The first line is the `yes_no` decision to propose the block to context.
- **Voice notes:** leave out any item that is not a real choice. Never pad it.
