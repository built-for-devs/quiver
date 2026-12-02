# Battlecard template

The skeleton every run of `battlecards` fills. Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do). Sections 2 to 9 repeat once per competitor under the heading `## Card: <Competitor>`.

## Title block

- **Purpose:** tells a seller in one glance which competitors this covers, for which buyer and how fresh the intel is.
- **Length:** 20 to 50 words.
- **Structure:** `# Battlecards: <competitors>`, then one line: audience slug, date, owner, oldest intel date, Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. Overview

- **Purpose:** a seller picks the right card in ten seconds and knows how to approach each competitor.
- **Length:** 80 to 200 words plus the table.
- **Structure:**

  | Competitor | Comes up in | Our stance | Buyer evidence | Intel date | Card |
  |---|---|---|---|---|---|

  Our stance is one of win, contest, avoid. Card is `yes` or `no, <reason>`.
- **Voice notes:** the stance is a fact from lost and won deals, not a wish. Competitors with no card say why.

## 2. Snapshot

- **Purpose:** the seller knows what the competitor is and how buyers see it.
- **Length:** 80 to 180 words plus the table.
- **Structure:** two sentences on what it is and who buys it, then:

  | Fact | Value | Source | Date |
  |---|---|---|---|

  Facts: category, who buys, pricing as published, how it describes itself, notable customers named publicly.
- **Voice notes:** every row has a source link and a date. Unsourced facts are written `unknown`. No adjectives about the competitor.

## 3. Where we win

- **Purpose:** the seller leads with the situations where the product is the better choice.
- **Length:** 100 to 250 words plus the table.
- **Structure:**

  | Buyer situation | Why we win | Proof | How to show it |
  |---|---|---|---|

- **Voice notes:** situations are phrased as the buyer would. Proof is a `proofPoints` entry or research entry. How to show it is a demo step, a doc page or a number with its method.

## 4. Where we don't win

- **Purpose:** the seller knows when to concede, reframe or step away.
- **Length:** 100 to 250 words plus the table.
- **Structure:**

  | Buyer situation | Why they win | Response type | What to say or do | Evidence |
  |---|---|---|---|---|

  Response type is concede, reframe or disqualify.
- **Voice notes:** at least one row. Honest and plain. Evidence is a lost-deal entry or a sourced competitor strength.

## 5. Lines to use

- **Purpose:** the seller has words ready for each moment.
- **Length:** 100 to 300 words plus the table.
- **Structure:**

  | If they say | You say | Proof |
  |---|---|---|

  Three to eight rows.
- **Voice notes:** each "you say" is 25 words or fewer, in `brandVoice`, states what the product does and does not insult the competitor. No word from `wordsToAvoid`.

## 6. Traps and landmines

- **Purpose:** the seller sets up fair comparisons and is ready for what the competitor will say.
- **Length:** 100 to 300 words plus the tables.
- **Structure:** two tables.

  | Question to ask | What a buyer would answer | The fact behind it | Source |
  |---|---|---|---|

  | What they will say about us | Response | Proof |
  |---|---|---|

- **Voice notes:** each trap has a true answer that holds without a misunderstanding. Landmine responses state facts. No row without a source or proof.

## 7. Qualifying questions and disqualifiers

- **Purpose:** the seller learns early whether the buyer fits.
- **Length:** 60 to 180 words.
- **Structure:** a list of questions, each with the answer that signals fit, and a short list of disqualifiers with the anti-persona or objection each comes from.
- **Voice notes:** questions are ones a seller can ask in a call. Disqualifiers are signals, not opinions.

## 8. Switching from them

- **Purpose:** the seller can describe what moving costs and what makes buyers do it.
- **Length:** 60 to 180 words.
- **Structure:** a short paragraph, then a list: what the buyer leaves, what it costs, what makes them switch anyway, the migration guide link when one exists.
- **Voice notes:** costs are the buyer's, stated in their terms, sourced from `switchingDynamics` or research.

## 9. Sources and freshness

- **Purpose:** the seller and the next editor see what the card stands on.
- **Length:** 40 to 150 words plus the table.
- **Structure:**

  | Source | Type | Date | Used in |
  |---|---|---|---|

  Type is competitor page, intel record, research entry, quote or proof point.
- **Voice notes:** state intel older than 90 days as stale and link the refresh decision.

## Open decisions

- **Purpose:** what a person has to choose before the cards are final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer. The first line is the release decision. A refresh decision follows for each stale competitor.
- **Voice notes:** leave out any item that is not a real choice. Never pad it.
