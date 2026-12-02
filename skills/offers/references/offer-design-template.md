# Offer design template

The skeleton every run of `offers` fills. Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do). The value equation is in `value-equation.md`, the six components in `offer-anatomy.md`, guarantees in `guarantee-design.md`, bonuses in `bonus-stacking.md`, scarcity in `scarcity-urgency.md`, and playbooks by business type in `offer-formats.md` and `saas-offers.md`.

## Title block

- **Purpose:** tells a reader in one glance which offer this is, for whom and who owns it.
- **Length:** 20 to 40 words.
- **Structure:** `# Offer design: <offer name>`, then one line: audience, date, owner, business type, Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. The current offer

- **Purpose:** the owner confirms what is being sold, written once in plain language.
- **Length:** 80 to 160 words.
- **Structure:** a table:

  | Component | Current |
  |---|---|
  | Name | |
  | Core deliverable | |
  | Bonuses | |
  | Guarantee | |
  | Scarcity or urgency | |
  | Price and payment structure | |
  | Current conversion rate and source | |

- **Voice notes:** state what exists, including "none". The conversion rate names its source or says "supplied by the person". For self-serve SaaS with tiers, one line says `pricing` handles tier structure.

## 2. The value equation

- **Purpose:** the owner sees which lever is the binding constraint.
- **Length:** 120 to 250 words.
- **Structure:** a table, then one sentence naming the lowest lever:

  | Lever | Score (1 to 10) | Evidence | Source |
  |---|---|---|---|
  | Dream outcome | | | |
  | Perceived likelihood of achievement | | | |
  | Time delay | | | |
  | Effort and sacrifice | | | |

- **Voice notes:** the evidence is a quote, research entry, metric or competitor offer, in `customerLanguage`. A score with no evidence is marked an assumption. Price is not a lever.

## 3. Anatomy audit

- **Purpose:** the owner sees which of the six components is missing or weak.
- **Length:** 100 to 220 words.
- **Structure:** a table:

  | Component | Present | Strength (weak, adequate, strong) | Gap |
  |---|---|---|---|

  with rows for core deliverable, bonus stack, guarantee, scarcity or urgency, name, and price and payment structure.
- **Voice notes:** the audit names the weakest component first. Do not rewrite every component; the next section changes one.

## 4. The change

- **Purpose:** whoever writes the page or runs the test knows exactly what changes.
- **Length:** 150 to 350 words.
- **Structure:** one sentence naming the lever fixed and why it is the biggest, then:

  | Component changed | Before | After | Cost to deliver | Why it moves the lever |
  |---|---|---|---|---|

  followed by the drafted wording of the component in `brandVoice`.
- **Voice notes:** one lever per iteration. A discount to acquire is never the change; discounts are only for upgrades, cross-sells or real seasonal windows. Names real deliverables and real timelines.

## 5. Honesty check

- **Purpose:** the owner sees that the guarantee, the bonuses and the scarcity are true and affordable.
- **Length:** 80 to 180 words.
- **Structure:** a table:

  | Element | Claim | True because (source) | Cost or risk if it fails | Banned-vocabulary check |
  |---|---|---|---|---|

- **Voice notes:** scarcity names a real constraint (capacity, a queue, a calendar window) with its source. A guarantee names its conditions and what refunds would cost at the current volume. Bonuses are additive, with no inflated "value" figure without a comparable.

## 6. Projected lift and test

- **Purpose:** the owner knows what to expect and how it will be measured.
- **Length:** 80 to 180 words.
- **Structure:** a short table of arithmetic, then the test:

  | Step | Relative lift | Rate after | Percentage points |
  |---|---|---|---|

  followed by: the metric, where it runs, and the handoff to `ab-testing`.
- **Voice notes:** plan on 10 to 40 percent relative lift from one component change. Lifts multiply, they do not add. The arithmetic is a scenario, never a promise, and a combined effect is confirmed only by a test.

## Open decisions

- **Purpose:** what a person has to choose before the offer is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer. The first is the `yes_no` approval of the drafted offer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
