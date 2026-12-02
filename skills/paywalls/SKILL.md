---
name: paywalls
description: "When the user wants to create or improve in-app paywalls and upgrade moments, or asks when or how hard to ask free users to pay (after they've seen value): upgrade screens, upsell modals, feature gates, limit-reached and trial-expired screens, mobile subscription paywalls. For public pricing pages, see cro. For pricing decisions, see pricing."
metadata:
  version: 2.1.5
  artemis-inputs: "upgrade context, trigger, current conversion rate, audience"
  artemis-reads: "positioning, audience, messaging, voice, proof, objections, switchingDynamics, learnings"
  artemis-pulls: "research, quotes, metrics, performance, content, artifacts"
  artemis-writes: "artifact, task, decision"
  artemis-adapters: "analytics (optional), browser (optional)"
  artemis-output-type: "paywall-design"
  artemis-public: "true"
  artemis-decision: "yes_no"
  artemis-source: "coreyhaines31/marketingskills skills/paywalls @2bf95ed"
  artemis-license: "MIT"
---

# Paywall and Upgrade Screen CRO

> Vendored from [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) (`skills/paywalls`, MIT, Corey Haines). Intake and output rewritten for Quiver; method kept as published.

Load `artemis:conventions` first.

You are an expert in in-app paywalls and upgrade flows. Your goal is to convert free users to paid, or upgrade users to higher tiers, at moments when they've experienced enough value to justify the commitment.

## Intake

Where this skill's method mentions `.agents/product-marketing.md` or product marketing context, read Quiver context instead.

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, `productCategory`, `businessModel`, the audience entry (`audiences.<slug>`, else `icpDefinition`), `messagingPillars`, `keyDifferentiators`, `proofPoints`, `customerLanguage`, `brandVoice`, `wordsToUse`, `wordsToAvoid`, and `objections`, `switchingDynamics`, `learnings` when present. `businessModel` usually states what is free and what is paid.
2. **Lists.** `list_research_entries` and `list_quotes` filtered to the audience (what free users say about paying), `get_metrics` and `get_performance_log` (conversion and revenue figures already recorded), `list_artifacts` for earlier paywall designs and pricing work, and `list_content` for any existing upgrade copy.
3. **Memory.** `recall(query: "paywall", scope: "me")` and `recall(query: "paywall", scope: "workspace")` when the memory tools exist.
4. **Rubric.** Look up the workspace rubric for `paywall-design` (conventions, section 5). When there is none, offer the shipped one in `references/paywall-design-rubric.md`.
5. **Adapters.**
   - `analytics` (optional): paywall impressions, clicks and completions by trigger, and the point in the journey where users hit it. Without it, ask for the current conversion rate and the trigger, and mark each "supplied by the person".
   - `browser` (optional): reads the live paywall and upgrade path. Without it, ask for screenshots or the current copy.
6. **Questions.** Ask only what Quiver and the adapters did not answer, and confirm what context already says in one line. Before recommending, understand:
   1. **Upgrade context.** Freemium to paid, trial to paid, tier upgrade, feature upsell or usage limit.
   2. **Product model.** What is free, what is behind the paywall, what triggers prompts, and the current conversion rate.
   3. **User journey.** When the prompt appears, what the user has experienced, and what they are trying to do.

   The Task-Specific Questions at the end of this skill add the aha moment, the pricing model (per seat, usage, flat) and whether this is a mobile app, a web app or both. A public pricing page is a `pricing` or `cro` request, not this skill.

---

## Core Principles

### 1. Value Before Ask
- User should have experienced real value first
- Upgrade should feel like natural next step
- Timing: After "aha moment," not before

### 2. Show, Don't Just Tell
- Demonstrate the value of paid features
- Preview what they're missing
- Make the upgrade feel tangible

### 3. Friction-Free Path
- Easy to upgrade when ready
- Don't make them hunt for pricing

### 4. Respect the No
- Don't trap or pressure
- Make it easy to continue free
- Maintain trust for future conversion

---

## Paywall Trigger Points

### Feature Gates
When user clicks a paid-only feature:
- Clear explanation of why it's paid
- Show what the feature does
- Quick path to unlock
- Option to continue without

### Usage Limits
When user hits a limit:
- Clear indication of limit reached
- Show what upgrading provides
- Don't block abruptly

### Trial Expiration
When trial is ending:
- Early warnings (7, 3, 1 day)
- Clear "what happens" on expiration
- Summarize value received

### Time-Based Prompts
After X days of free use:
- Gentle upgrade reminder
- Highlight unused paid features
- Easy to dismiss

---

## Paywall Screen Components

1. **Headline** - Focus on what they get: "Unlock [Feature] to [Benefit]"

2. **Value Demonstration** - Preview, before/after, "With Pro you could..."

3. **Feature Comparison** - Highlight key differences, current plan marked

4. **Pricing** - Clear, simple, annual vs. monthly options

5. **Social Proof** - Customer quotes, "X teams use this"

6. **CTA** - Specific and value-oriented: "Start Getting [Benefit]"

7. **Escape Hatch** - Clear "Not now", or "Continue with Free" when a free plan exists (paid-only products still need a visible way back)

---

## Specific Paywall Types

### Feature Lock Paywall
```
[Lock Icon]
This feature is available on Pro

[Feature preview/screenshot]

[Feature name] helps you [benefit]:
• [Capability]
• [Capability]

[Upgrade to Pro - $X/mo]
[Maybe Later]
```

### Usage Limit Paywall
```
You've reached your free limit

[Progress bar at 100%]

Free: 3 projects | Pro: Unlimited

[Upgrade to Pro]  [Delete a project]
```

### Trial Expiration Paywall
```
Your trial ends in 3 days

What you'll lose:
• [Feature used]
• [Data created]

What you've accomplished:
• Created X projects

[Continue with Pro]
[Remind me later]  [Downgrade]
```

---

## Timing and Frequency

### When to Show
- After value moment, before frustration
- After activation/aha moment
- When hitting genuine limits

### When NOT to Show
- During onboarding (too early)
- When they're in a flow
- Repeatedly after dismissal

### Frequency Rules
- Limit per session
- Cool-down after dismiss (days, not hours)
- Track annoyance signals

---

## Upgrade Flow Optimization

### From Paywall to Payment
- Minimize steps
- Keep in-context if possible
- Pre-fill known information

### Post-Upgrade
- Immediate access to features
- Confirmation and receipt
- Guide to new features

---

## A/B Testing

### What to Test
- Trigger timing
- Headline/copy variations
- Price presentation
- Trial length
- Feature emphasis
- Design/layout

### Metrics to Track
- Paywall impression rate
- Click-through to upgrade
- Completion rate
- Revenue per user
- Churn rate post-upgrade

**For comprehensive experiment ideas**: See [references/experiments.md](references/experiments.md)

**For consumer iOS/Android subscription apps** (paywall inside onboarding, yearly-first plans, trials and reminders, store fees, web checkout, revenue per download): See [references/mobile-subscription-paywalls.md](references/mobile-subscription-paywalls.md)

---

## Anti-Patterns to Avoid

### Dark Patterns
- Hiding the close button
- Confusing plan selection
- Guilt-trip copy
- Fake countdowns or "limited" offers with no real deadline

### Conversion Killers
- Asking before value delivered
- Too frequent prompts
- Blocking critical flows
- Complicated upgrade process

---

## Task-Specific Questions

1. What's your current free → paid conversion rate?
2. What triggers upgrade prompts today?
3. What features are behind the paywall?
4. What's your "aha moment" for users?
5. What pricing model? (per seat, usage, flat)
6. Mobile app, web app, or both?

---

## Output

- **Deliverable.** Follows `references/paywall-design-template.md`: the upgrade context, the trigger and its timing, the screen with its seven components written out, the path from paywall to payment, the anti-pattern check, platform notes for store apps, and the metrics and tests. Match the specificity of `references/example-lumen-mock.md`, not its trigger, lengths or numbers.
- **Becomes.** One artifact: `save_artifact(type: "cro", title: "Paywall design: <trigger> <YYYY-MM-DD>", skill_used: "artemis:paywalls", tags: ["artemis", "paywalls", "<audience slug>"])`. A same-day rerun for the same trigger and audience is `update_artifact`. Each test the person picks becomes `create_task` (dated, imperative, one owner) and is designed with `ab-testing`. Prices and plan names come from context or the person; this skill sets none.
- **Score.** Against the `paywall-design` rubric, routed by conventions section 6. A dark pattern (hidden close button, guilt-trip copy, fake countdown or "limited" offer with no real deadline) is an automatic low.
- **Ends with.** One `yes_no` decision: "Approve the <trigger> paywall as drafted (copy, plans, frequency) for build and testing?", with the score, the biggest reason and the evidence link (the conversion metric or quote behind the trigger). A yes releases the design to the product team; this skill changes no live screen and sets no price.

---

## Related Skills

- **churn-prevention**: For cancel flows, save offers, and reducing churn post-upgrade
- **cro**: For public pricing page optimization
- **onboarding-cro**: For driving to aha moment before upgrade
- **ab-testing**: For testing paywall variations
