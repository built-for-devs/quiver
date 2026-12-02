# Method detail

## The five pillars

| Pillar | Covers | Typical measures |
|---|---|---|
| community | forums, chat, events, moderation, ambassadors | active members, unanswered threads, community-sourced issues |
| education | docs, tutorials, quickstarts, code examples, talks | docs visits, time to first value, example pass rate |
| feedback | research, support insights, surveys, routing to product | feedback items routed, time to route, themes closed |
| GTM | positioning, launches, content, campaigns, sales support | signups, pipeline influenced, launch reach |
| partnerships | integrations, co-marketing, directories, marketplaces | integration listings, partner-sourced signups |

## Demand estimate

For each pillar, per strategy bet and per open task group, the person gives hours per week. Sum, divide by the working week the person states (default 40).

```
demand_pillar   = sum(hours per week) / working week hours
coverage_pillar = sum(person share * their working week) / working week hours
gap             = demand_pillar - coverage_pillar
```

Worked example: education demand 24 hours of a 40-hour week = 0.6. Dara Okafor gives 10 hours, the docs contractor 8 hours. Coverage = 18 / 40 = 0.45. Gap = 0.15, within 0.2, so not "short"; but two people split it, so the handoff trigger is checked.

A pillar is "short" when gap exceeds 0.2.

## Specialise triggers

Count how many are met. Two or more means specialise.

1. Demand over 0.6 of one person for two measurement periods.
2. An owned measure outside its usual range in the wrong direction for two periods, with no recorded cause other than time.
3. The pillar needs a skill the team lacks (moderation, technical writing at depth, partner negotiation), named by the person.
4. A handoff between two people on the pillar takes over a week on average, from task records.

## Range rule

- First hire: a generalist working at a competent level in at least three pillars and leading in one. Placed on the short pillar with the most strategy weight.
- Second hire: a specialist in the pillar with the most triggers met.
- A third hire is not planned; the plan says it is decided after reading the next plan.
- Agencies and contractors fill a gap while a trigger is not met; they do not replace the pillar's owner.

## Skipped options

For each hire, name the options passed over and why: an agency (cost, handoff, scope), extending a contractor (single point), training someone (time cost on their own pillar), no change (measure outside range).

## Conditions, not dates

Write what must be true before a hire makes sense: an owner for the quickstart, a measure with a reading, budget approved through `budget-proposal`.
