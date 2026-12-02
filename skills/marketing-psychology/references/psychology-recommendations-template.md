# Psychology recommendations template

The skeleton every run of `marketing-psychology` fills. Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do). The models and their mechanisms are in `../SKILL.md`; the Quick Reference table there maps a challenge to candidate models.

## Title block

- **Purpose:** tells a reader in one glance which behavior the recommendations target, for whom and who owns them.
- **Length:** 20 to 40 words.
- **Structure:** `# Psychology recommendations: <behavior>`, then one line: audience, date, owner, Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. Behavior and barrier

- **Purpose:** the owner confirms the behavior being influenced and what stands in its way.
- **Length:** 80 to 180 words.
- **Structure:** a table:

  | Question | Answer | Source |
  |---|---|---|
  | Behavior to influence | | |
  | What the customer believes before meeting the marketing | | |
  | Journey stage (awareness, consideration, decision) | | |
  | What prevents the action | | |
  | Tested with real customers? Result | | |

- **Voice notes:** beliefs and barriers use `customerLanguage` and quotes, cited by research entry. A row with no evidence says "supplied by the person" or "unknown".

## 2. Models that apply

- **Purpose:** the owner sees why each model fits this behavior and what it predicts.
- **Length:** 100 to 250 words (three to five rows).
- **Structure:** a table:

  | Model | Category | Why it applies here | Evidence | What it predicts |
  |---|---|---|---|---|

  Categories are those in the skill: foundational thinking, buyer psychology, persuasion, pricing, design and delivery, growth and scaling.
- **Voice notes:** each model is explained in one or two sentences of mechanism, in plain words. A model with no evidence from the audience is marked "assumption" and goes to the test plan, not the lead recommendation.

## 3. Applications

- **Purpose:** whoever changes the page, flow or message knows exactly what to change.
- **Length:** 60 to 140 words per application.
- **Structure:** for each model, `### <Model>: <where it applies>`, then a table:

  | Where | Current | Change | Copy or design detail |
  |---|---|---|---|

  followed by one line on the metric the change should move.
- **Voice notes:** specific to this product's pages, prices and words. Copy follows `brandVoice` and avoids `wordsToAvoid`. No generic advice such as "add social proof".

## 4. Ethics check

- **Purpose:** the owner sees that every application is honest and reversible.
- **Length:** 60 to 150 words.
- **Structure:** a table:

  | Application | Claim is true (source) | Customer can say no easily | Could it mislead? | Verdict (keep, change, drop) |
  |---|---|---|---|---|

- **Voice notes:** scarcity and urgency use only real limits with a source. No fake counters, no hidden costs, no shaming opt-outs. A dropped application stays in the table with its reason.

## 5. Test plan

- **Purpose:** the owner can hand each application to `ab-testing`.
- **Length:** 80 to 200 words.
- **Structure:** a table:

  | Application | Hypothesis | Primary metric | Where it runs | Owner |
  |---|---|---|---|---|

- **Voice notes:** one change per hypothesis. A hypothesis states the behavior, the model, and the expected direction. No sample-size or duration math here; that belongs to `ab-testing`.

## Open decisions

- **Purpose:** what a person has to choose before the recommendations are final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer. The first is the `pick_one` decision on which application to test first.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
