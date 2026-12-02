# Product marketing context template

The skeleton every run of `product-marketing` fills. Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do). It replaces the upstream local document structure; each section maps to the Quiver context fields named in its Structure line, and the voice section builds on `brand-voice.md`. The draft is saved as a positioning artifact; the fields travel as `propose_context_update` calls.

## Title block

- **Purpose:** tells a reader in one glance which context version this draft starts from and what it proposes to change.
- **Length:** 30 to 60 words.
- **Structure:** `# Product marketing context: <product>`, then one line: date, owner, Quiver artifact link, base context version (from `get_context_history`), rubric score, count of proposals.
- **Voice notes:** no tagline, no adjectives.

## 1. Product overview

- **Purpose:** every skill that drafts anything reads this first to know what the product is.
- **Length:** 80 to 160 words.
- **Structure:** fields `positioningStatement`, `productCategory`, `businessModel`:

  | Field | Proposed value | Current value | Evidence |
  |---|---|---|---|

- **Voice notes:** the one-liner uses the words customers use; must not use category words nobody in the audience says.

## 2. Audience and personas

- **Purpose:** drafting skills pick the right reader.
- **Length:** 120 to 300 words.
- **Structure:** fields `icpDefinition`, `audiences`. One table per audience slug is replaced by:

  | Audience slug | Who they are | Measured on | Fears | Their words | Buying role |
  |---|---|---|---|---|---|

  Buying roles (user, champion, decision maker, financial buyer, technical influencer) are included for B2B only; a consumer product leaves the column out and says so.
- **Voice notes:** must not list a persona with no evidence; mark one that rests on a guess as a hypothesis.

## 3. Problem and pain

- **Purpose:** copy and campaigns open from the problem, so it has to be specific.
- **Length:** 80 to 180 words.
- **Structure:** field `coreProblem` as a paragraph, then a short table:

  | What it costs them | Measure | Source |
  |---|---|---|

  Rows: time, money, missed opportunity; one line on emotional tension.
- **Voice notes:** a cost with no source is labelled "stated".

## 4. Competitive landscape and differentiation

- **Purpose:** comparison, positioning and sales skills decide what to claim.
- **Length:** 150 to 350 words.
- **Structure:** fields `competitiveLandscape`, `whyAlternativesFallShort`, `keyDifferentiators`, `messagingPillars`:

  | Alternative | Type (direct, secondary, indirect) | How it falls short | Why customers still pick it |
  |---|---|---|---|

  Then differentiators as a list, each paired with the proof point that backs it.
- **Voice notes:** must not name a differentiator that has no proof point; mark it "claim, unproven".

## 5. Objections and switching dynamics

- **Purpose:** sales and email skills answer what the buyer worries about and why they would move.
- **Length:** 150 to 320 words.
- **Structure:** fields `objections` and `switchingDynamics`:

  | Objection | Anti-persona it comes from | Answer | Evidence |
  |---|---|---|---|

  | Force | What it is | Evidence |
  |---|---|---|

  Forces are push, pull, habit and anxiety. One line names who is not a good fit.
- **Voice notes:** objections are written as the buyer says them; must not soften them.

## 6. Customer language and voice

- **Purpose:** every drafting skill writes in this voice and this vocabulary.
- **Length:** 150 to 350 words.
- **Structure:** fields `customerLanguage`, `brandVoice`, `wordsToUse`, `wordsToAvoid`:

  | Voice attribute | Means | Does not mean | Example line from real copy |
  |---|---|---|---|

  Then verbatim phrases (how they describe the problem, how they describe the product), words to use, words to avoid with the reason for each, and a term glossary.
- **Voice notes:** example lines come from copy that exists; must not invent a line to fit an attribute.

## 7. Proof points

- **Purpose:** drafting skills may cite only what is here.
- **Length:** 100 to 250 words.
- **Structure:** field `proofPoints`:

  | Claim | Evidence | Source and date | Where it may be used |
  |---|---|---|---|

- **Voice notes:** a customer name appears only with permission recorded; must not round a number up.

## 8. Goals

- **Purpose:** skills choose the call to action and the metric.
- **Length:** 40 to 100 words.
- **Structure:** a short list: business goal, key conversion action, current metrics with source. Paid-ad targets (target CPA or ROAS, hard floor, budget and variance, conversion truth, what the agent may and may not do) are added only when the workspace runs ads.
- **Voice notes:** this section lives in the artifact; Quiver context has no goals field, so it is not proposed.

## 9. Learnings

- **Purpose:** drafting skills start from what shipping has already taught.
- **Length:** 0 to 200 words.
- **Structure:** field `learnings`:

  | Learning | Evidence | Applies to | Status (active, watch, retired) |
  |---|---|---|---|

- **Voice notes:** one specific sentence per learning; leave the section empty when nothing has shipped.

## 10. Proposals

- **Purpose:** the approver sees exactly what will change in context.
- **Length:** 40 to 120 words.
- **Structure:**

  | Field group | Change (add, replace, retire) | Rationale | Evidence link | Decision |
  |---|---|---|---|---|

- **Voice notes:** one row per `propose_context_update`; the rationale is the changelog line and names the sections touched and the reason.

## Open decisions

- **Purpose:** what a person has to choose before this draft is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
