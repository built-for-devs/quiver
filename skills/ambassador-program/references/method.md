# Method detail

## Criteria format

Each criterion has four parts: the fact, how a reviewer checks it, the evidence base, and how many current members meet it.

| Criterion | How checked | Evidence base | Meeting it now |
|---|---|---|---|
| Gave 10 or more answers to other members in the last 90 days | forum or channel history | community-health reports | 6 |
| Published one post, talk or example about the product | a public link | `list_content` and the application | 4 |
| Uses the product in a work project | stated in the application | none; asserted by the applicant | not counted |

A criterion with "not counted" is allowed only when a reviewer can ask a follow-up question. Criteria that no current member meets are too strict for a first cohort; loosen the threshold and say so.

## Cohort size

```
cohort size = min(members meeting the criteria now, owner hours per week * 60 / minutes per ambassador per week)
```

Minutes per ambassador per week covers replies, review of their work and the monthly call. Use 20 minutes unless the person supplies a different figure.

Worked example. 6 members meet the criteria; the owner has 5 hours a week.

```
5 * 60 / 20 = 15
min(6, 15) = 6
```

The first cohort is 6. Applications beyond that wait for review; the response commitment doesn't change.

## Benefit costing

| Benefit | Cost basis |
|---|---|
| Early access to betas | no direct cost; engineering time to support testers counted under the direct channel |
| Direct channel with an engineer | engineer hours per week, named person |
| Named listing on the site | consent per person; no cost |
| Conference ticket or travel | budget per year from the person divided by the number of tickets |
| Swag | unit cost times cohort size, from the person |
| Credits | handled by `artemis:credits-program`; reference it |

Never include a benefit without a stated source of money or hours.

## Disclosure line

An ambassador who receives benefits discloses it when posting about the product. A line the program supplies, for example: "I'm an Oakline Steward and receive early access to features." Platforms and advertising rules in many jurisdictions expect disclosure of a material connection; the person confirms the wording with whoever advises the company.

## Welcome message structure

1. Why they were chosen, one specific thing they did.
2. What happens in the first week, three items.
3. Who their contact is.
4. The disclosure line and where the rules are.
5. How to leave.

## Review test

Quarterly, per role: keep when 60 percent or more of ambassadors in the role met their commitment; change when 30 to 59 percent did; stop when under 30 percent. The thresholds are the person's to set. Sources: community adapter counts through `community-health`, `list_content` for published pieces, `list_tasks` or feedback records for filed items.

## Skipped options

| Option | Why left out |
|---|---|
| Points and leaderboards | turn help into a score; members optimize for points |
| Per-post or per-answer payments | reward volume and weaken trust in answers |
| Open applications with no criteria | the reviewer has nothing to apply and the owner's hours run out |
| A tiered ladder of ranks | adds status work for the owner before a single cohort has shown results |
