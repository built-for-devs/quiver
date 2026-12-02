# Method detail

## Attribution

| Group | Rule | Why it stays separate |
|---|---|---|
| Sourced | the CRM contact was created with the event as its source value, between the event start and the collection window end | the event is the reason the contact exists |
| Influenced | the contact was created before the event start and has a recorded event touch | the event may have moved the contact; the CRM can't say it caused the move |

The source value and the stage names come from Quiver's `integrations` config. If the config doesn't name a source field, ask which field marks the event and say in the coverage line that the answer came from the person.

Default window end: 14 days after the event. The person can set another date. The report states the date and the "as of" date of the read.

## Matching contact

A contact matches when it meets the criteria in `audiences.<slug>`: role or seniority, stack, company size, use case. Apply only criteria the CRM holds. When a criterion is not in the CRM, say so in the "How counted" column and count on the criteria that are.

## Ratios

```
cost per contact          = total cost / sourced contacts
cost per matching contact = total cost / sourced matching contacts
cost per stage move       = total cost / sourced contacts that reached the first-value stage
cost per opportunity      = total cost / sourced opportunities
open pipeline per cost    = sourced open pipeline / total cost
```

Total cost is money only. When staff days have no day rate, report days beside the total and note that ratios exclude them.

Worked example. Sponsorship 4,000 USD, travel 1,640 USD actual, materials 600 USD, 6 staff days at 450 USD. 142 sourced contacts, 61 matching, 9 reached trial, 2 opportunities, 38,400 USD open.

```
total cost                = 4000 + 1640 + 600 + 6 * 450 = 8940 USD
cost per contact          = 8940 / 142 = 62.96 USD
cost per matching contact = 8940 / 61  = 146.56 USD
cost per stage move       = 8940 / 9   = 993.33 USD
cost per opportunity      = 8940 / 2   = 4470.00 USD
open pipeline per cost    = 38400 / 8940 = 4.30
```

## Sample rule

Fewer than five opportunities or zero closed-won: do not rank the event on pipeline. Rank on cost per matching contact and stage moves, and write the sentence "pipeline sample too small to rank."

## Verdict rule

| Finding | Verdict |
|---|---|
| cost per matching contact at or under the brief's ceiling and the stage-move count meets the brief's goal | go again in the same mode |
| cost per matching contact over the ceiling, or another mode in the earlier brief scored within 0.5 of this one | go again in a different mode, naming it |
| cost per matching contact over the ceiling twice, or no matching contacts | skip |

When the brief set no ceiling, state that, and base the verdict on the goal alone.

## Follow-up count

Follow-up tasks use counts from the CRM: sourced, matching, with no recorded outreach. One task per batch, owner from the brief.
