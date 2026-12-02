# Positioning memo template

The skeleton every run of `positioning-memo` fills. Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do).

## Title block

- **Purpose:** tells a reader in one glance what is being decided, for whom and why now.
- **Length:** 20 to 50 words.
- **Structure:** `# Positioning memo: <audience name>`, then one line: audience slug, date, owner, trigger, Quiver artifact link.
- **Voice notes:** no tagline, no adjectives. The trigger is a fact ("three lost deals cite in-house scripts"), not a mood.

## 1. Decision

- **Purpose:** the approver reads this first and can answer the decision from it alone.
- **Length:** 60 to 120 words.
- **Structure:** a short paragraph stating the question, the recommended option and its score, then:

  | Option | Statement in one line | Total score |
  |---|---|---|

- **Voice notes:** name the recommendation in the first sentence. State when a second audience exists and gets its own memo. No hedging words.

## 2. Evidence base

- **Purpose:** a reader checks that the memo rests on real sources and sees what is thin.
- **Length:** 80 to 200 words plus the table.
- **Structure:** one paragraph on coverage (how many research entries, quotes, competitors, and what was missing), then:

  | Source | Type | What it says | Link |
  |---|---|---|---|

  Type is one of research entry, quote, competitor intel, context field, proof point, earlier memo.
- **Voice notes:** every row is a source in Quiver or a cited external page. State gaps plainly ("no research entry from the last two quarters"). No source, no row.

## 3. Alternatives buyers use

- **Purpose:** the reader sees what the product is really compared with.
- **Length:** 100 to 250 words plus the table.
- **Structure:** a short paragraph naming the most common alternative, then:

  | Alternative | Kind | Evidence buyers use it | What buyers like | Where it falls short |
  |---|---|---|---|---|

  Kind is one of do nothing, script or spreadsheet, in-house build, open source, platform feature, adjacent tool, named competitor.
- **Voice notes:** order rows by how often buyers named them. A competitor with no buyer evidence says "listed, no buyer evidence" in the evidence column. Quote customers in their words, with the link.

## 4. What the product has that the alternatives don't

- **Purpose:** separates attributes that can carry a claim from those that cannot.
- **Length:** 100 to 250 words plus the table.
- **Structure:**

  | Attribute | Alternatives that lack it | Value to the audience, in their words | Proof point | Status |
  |---|---|---|---|---|

  Status is `proven` or `needs proof`.
- **Voice notes:** the value column uses `customerLanguage` or a quote. No attribute marked `proven` without a `proofPoints` entry or research entry id in the Proof point column.

## 5. Options

- **Purpose:** the reader compares complete positions side by side.
- **Length:** 200 to 450 words.
- **Structure:** one table with a column per option (A, B, C, Keep current when a statement exists):

  | Field | A | B | C | Keep current |
  |---|---|---|---|---|
  | Positioning statement | | | | |
  | Category | | | | |
  | For whom | | | | |
  | Leading alternative | | | | |
  | Differentiator | | | | |
  | Proof | | | | |
  | Who it loses | | | | |

- **Voice notes:** the statement is one sentence a buyer could repeat. Options differ in category, audience slice or leading alternative. "Who it loses" names the buyer or deal type the option gives up.

## 6. Scoring

- **Purpose:** the reader sees why one option ranks above the rest and can disagree with a specific score.
- **Length:** 150 to 350 words plus the table.
- **Structure:**

  | Option | True | Different | Valued | Provable | Winnable | Total |
  |---|---|---|---|---|---|---|

  Then one evidence sentence per score, grouped by option.
- **Voice notes:** every score has a sentence naming its evidence. Same criteria for every option, including Keep current. No score justified by "feels".

## 7. Recommendation

- **Purpose:** the approver sees the reasoning in one place.
- **Length:** 100 to 220 words.
- **Structure:** the recommended statement in a quote block, then three short paragraphs: why it wins on the scores, what it costs (the buyers it gives up), and what the audience hears first.
- **Voice notes:** when the recommendation is not the top score, the first paragraph says why. No "we believe", no superlatives.

## 8. Options not taken, and why

- **Purpose:** keeps the next reader from reopening a closed question.
- **Length:** 80 to 250 words plus the table.
- **Structure:**

  | Skipped option or variant | Why skipped | Evidence |
  |---|---|---|

  Includes ruled-out frames, categories named and rejected, and earlier positions found in `get_context_history`.
- **Voice notes:** every row has a reason and a source. "Not a fit" alone is not a reason.

## 9. Claims that need proof, and what would change the pick

- **Purpose:** turns open questions into owned work.
- **Length:** 80 to 220 words plus the tables.
- **Structure:**

  | Claim | Evidence that would settle it | Owner | Task |
  |---|---|---|---|

  Then a short list: the signals that would move the pick to another option (a metric, a lost-deal pattern, a competitor change), each with the option it favors.
- **Voice notes:** owners are named people or roles from context. Signals are observable facts. Task is the `create_task` link after the pick, empty before.

## 10. Context changes if picked

- **Purpose:** shows exactly what the context proposal will contain.
- **Length:** 60 to 180 words plus the table.
- **Structure:**

  | Context field | Current value | Proposed value | Evidence |
  |---|---|---|---|

  Fields: `positioningStatement`, `productCategory`, `coreProblem`, and any additions to `objections` or `switchingDynamics`.
- **Voice notes:** proposed values are complete, final text. Existing list items are not repeated. A proposal is filed only after the decision is answered.

## Open decisions

- **Purpose:** what a person has to choose before this memo is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer. The first line is always the `pick_one` decision with its options.
- **Voice notes:** leave out any item that is not a real choice. Never pad it.
