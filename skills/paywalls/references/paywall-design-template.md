# Paywall design template

The skeleton every run of `paywalls` fills. Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do). The principles, trigger types and screen components are in `../SKILL.md`; experiment ideas are in `experiments.md` and store-app notes in `mobile-subscription-paywalls.md`.

## Title block

- **Purpose:** tells a reader in one glance which paywall this is, for whom and who owns it.
- **Length:** 20 to 40 words.
- **Structure:** `# Paywall design: <trigger>`, then one line: audience, date, owner, platform (web, iOS, Android), Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. Upgrade context

- **Purpose:** the owner confirms what is being upgraded and from what.
- **Length:** 80 to 180 words.
- **Structure:** a table:

  | Item | Value | Source |
  |---|---|---|
  | Upgrade type (freemium to paid, trial to paid, tier upgrade, feature upsell, usage limit) | | |
  | What is free | | |
  | What is behind the paywall | | |
  | Pricing model (per seat, usage, flat) | | |
  | Aha moment | | |
  | Current conversion from this screen | | |

- **Voice notes:** every value names its source or says "supplied by the person". Prices are copied from context, never invented.

## 2. Trigger and timing

- **Purpose:** the owner agrees when the prompt appears and when it never does.
- **Length:** 100 to 250 words.
- **Structure:** a table:

  | Trigger | Condition | User's state at that moment | Shown after | Never shown when | Frequency cap | Cool-down after dismiss |
  |---|---|---|---|---|---|---|

  Trigger types: feature gate, usage limit, trial expiration (with warnings at 7, 3 and 1 days), time-based prompt.
- **Voice notes:** value comes before the ask: the trigger fires after the aha moment, not before it. Cool-downs are in days, not hours. The user's emotional state at the trigger is named in a sentence.

## 3. The screen

- **Purpose:** design and engineering build the screen, and copy is ready to paste.
- **Length:** 200 to 450 words.
- **Structure:** a table with all seven components in order:

  | Component | Content | Copy | Why |
  |---|---|---|---|
  | Headline | | | |
  | Value demonstration | | | |
  | Feature comparison | | | |
  | Pricing | | | |
  | Social proof | | | |
  | CTA | | | |
  | Escape hatch | | | |

- **Voice notes:** the headline names what the user gets. The value demonstration previews the actual feature or shows what the user made. Social proof uses only `proofPoints`. Copy follows `brandVoice` and avoids `wordsToAvoid`. The escape hatch is visible and says "Not now" or "Continue with Free".

## 4. Upgrade flow

- **Purpose:** the owner sees the shortest path from the screen to a paid account.
- **Length:** 80 to 180 words.
- **Structure:** a table:

  | Step | What happens | Friction removed | After payment |
  |---|---|---|---|

- **Voice notes:** in-context where possible, known information pre-filled. After payment: immediate access, confirmation and receipt, a guide to what unlocked.

## 5. Anti-pattern check

- **Purpose:** the owner sees that nothing in the design tricks or traps.
- **Length:** 80 to 180 words.
- **Structure:** a table:

  | Pattern | Present in this design | Fix or confirmation |
  |---|---|---|

  with rows for hidden close button, confusing plan selection, guilt-trip copy, fake countdown or limited offer, asking before value, too frequent prompts, blocking a critical flow, and a complicated upgrade process.
- **Voice notes:** every row has an answer. "No" is a confirmation with the reason.

## 6. Platform notes

- **Purpose:** store-app owners see what is specific to iOS and Android.
- **Length:** 0 to 200 words.
- **Structure:** a table:

  | Item | Decision | To verify |
  |---|---|---|
  | Placement in the app | | |
  | Plan order and billed amount | | |
  | Trial and pre-renewal reminder | | |
  | Store fee rates | | |
  | Revenue per download (net of fees) | | |

- **Voice notes:** leave the section out for web-only products. Store fee rates and policies are stated with the date checked and marked to verify.

## 7. Metrics and tests

- **Purpose:** the owner knows how the paywall will be judged and what to test.
- **Length:** 100 to 220 words.
- **Structure:** two tables:

  | Metric | Definition | Baseline | Source |
  |---|---|---|---|

  | Test | Hypothesis | Primary metric | Owner |
  |---|---|---|---|

- **Voice notes:** metrics: paywall impression rate, click-through to upgrade, completion rate, revenue per user, and churn after upgrade. One change per hypothesis. Test design belongs to `ab-testing`.

## Open decisions

- **Purpose:** what a person has to choose before the paywall is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer. The first is the `yes_no` approval of the design.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
