# Method detail

## Site score

Five criteria, each 0 to 5. The score is the average to one decimal. Choose sites at or above 3.5, at most four.

| Criterion | 5 | 3 | 0 |
|---|---|---|---|
| **R** audience presence | two or more research entries or quotes say the audience reads or posts there | one entry says so | no evidence |
| **I** buying influence | evaluators say it shaped a choice, or a champion uses it to justify one | evaluators visit it but don't cite it | no evidence |
| **G** competitor gap | a competitor holds a recorded review count the workspace could close | competitor listed with few reviews | no competitor present |
| **E** effort and cost | free to list and the listing form is under an hour | paid tier or a long form | cost not stated and form not seen |
| **P** policy fit | vendor invitations allowed, no gating rule conflict, no incentive needed | policy partly stated | policy not stated or conflicts with the plan |

An "I" of 0 caps the site at 3.0 whatever the other scores. A site where the person has not supplied the policy page scores P no higher than 2.

## Ask rules

- Ask every customer in the segment the same way.
- Define the segment by a product event ("deployed a schema to production") and the person names the event.
- Include one direct link, the time it takes, and why the review helps another engineer.
- Leave out suggested wording and any request for a rating.
- Keep volume to what the owner can answer. A reply window is part of the plan.
- Use an incentive only when the site's policy allows it, the person confirms, and the ask discloses it.

## Reply rules

| Review | Reply |
|---|---|
| Positive | thank the reviewer for the specific thing named, no upsell |
| Neutral | answer the open question in the review, link the doc if one exists |
| Negative about a product issue | acknowledge the issue, say what is true now, say what the team is doing if anything; route to `artemis:feedback-capture` |
| Negative about a misunderstanding | give the correct fact once, with a doc link; no argument |

Replies stay under 90 words. The next evaluator reads them.

## Listing copy order

1. What the product does for the audience, in the audience's words.
2. The mechanism, in one sentence.
3. Two to four features, each tied to a job.
4. A proof point with its source.
5. Pricing and trial line only as the site's field requires, matching the live pricing page.

## Targets

```
gap = competitor count - workspace count
target = a number the person sets
asks needed = target - workspace count, divided by the expected response share the person gives
```

When the person has no response share, state the asks needed as "not computed" and ask for it.
