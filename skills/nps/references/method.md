# Method detail

Loaded when a step in `SKILL.md` needs the working rules.

## Score formula

Valid responses are those with a score from 0 to 10. Blank scores and non-numeric entries are excluded and counted.

- Promoters: scores 9 and 10.
- Passives: scores 7 and 8.
- Detractors: scores 0 to 6.
- NPS = (promoters / valid) * 100 - (detractors / valid) * 100, rounded to a whole number. The range is -100 to 100.

Worked example. 112 valid responses: 58 promoters, 31 passives, 23 detractors.

- Promoters: 58 / 112 = 51.8 percent.
- Detractors: 23 / 112 = 20.5 percent.
- NPS = 51.8 - 20.5 = 31.3, reported as 31.

Report the counts beside the score: "NPS 31 (58 promoters, 31 passives, 23 detractors; 112 valid of 140 sent, 80 percent response)."

## Whether a change is movement

With n valid responses, the NPS has a standard error of about sqrt((p + d - (p - d)^2) / n) * 100, where p is the promoter share and d the detractor share as fractions. Two scores differ with reasonable confidence when their difference exceeds about 1.96 times the square root of the sum of their squared standard errors. When the earlier sample size is not known, use twice the current standard error as a rough bound.

Worked example. p = 0.518, d = 0.205, n = 112.

- p + d = 0.723; (p - d)^2 = 0.313^2 = 0.098.
- (0.723 - 0.098) / 112 = 0.00558; square root 0.0747; times 100 = 7.5 points.
- Twice that is 15 points. A move from 34 to 31 is inside it; the report says the change is within what this sample can show.

## Survey wording

| Part | Text |
|---|---|
| Score question | "How likely are you to recommend <product> to a colleague?" 0 (not at all likely) to 10 (extremely likely) |
| Open question | "What is the main reason for your score?" |
| Optional second | "What is one thing we should change?" |
| Contact | "May we follow up with you about your answer?" yes or no |

Keep the wording the same from one run to the next. When a change is needed, record it in the artifact and do not compare the new score with the old without saying so.

## The email

Under 90 words. Sent from a named person at the company.

> Subject: One question about <product>
>
> Hi <first name>,
>
> I'm <sender>, from <company>. We ask the people who use <product> one question a few times a year so we know where it falls short. It takes under a minute: <link>
>
> Your answer goes to the team that builds the product, not to a mailing list. Reply "stop" and I will not ask again.
>
> <sender>

No incentive is offered. The link goes to the form or the score links the workspace's tool provides.

## Recipients

| Rule | Detail |
|---|---|
| Segment | one audience entry or one customer segment |
| Exclude | surveyed in the last 90 days; account younger than 30 days; do-not-contact list |
| Count | stated in the decision |
| Sample | all in the segment up to the person's cap; no sampling method is invented |

## Synthesis rules

- Read every comment before tagging. Themes come from the comments, written as short phrases ("slow cold starts", "docs for the Python client").
- Count comments per theme, split by promoter, passive and detractor.
- A theme needs 3 or more comments. Fewer are "single mentions" listed apart.
- One verbatim quote per theme, with the respondent's group and segment. Add a name only when the survey told respondents they would be named.
- Cuts by segment need 10 or more responses; otherwise the segment is merged and the report says so.
- A theme that contradicts a `messagingPillars` claim goes to `propose_context_update` as a `learnings` entry.

## The metric rows

```json
{"rows": [{"source": "custom", "metric": "nps_score", "value": 31, "unit": "score", "period": "point", "captured_at": "2026-11-27"}, {"source": "custom", "metric": "nps_responses", "value": 112, "unit": "count", "period": "point", "captured_at": "2026-11-27"}]}
```

## Detractor follow-up draft

Under 80 words: thanks, name what they said in their words, one question, the sender's name. No fix is promised and no discount is offered.

> Hi Ravi, thanks for the 4 and for the note about cold-start time on large projects. That is useful to know. Which command is slowest for you: init, build or deploy? Rhea
