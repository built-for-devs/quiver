# Method detail

## Question rules

| Rule | Wrong | Right |
|---|---|---|
| One idea | "How easy and fast is setup?" | "How long did setup take?" with time bands |
| Neutral | "How much do you love the CLI?" | "How do you rate the CLI?" 1 to 5, labelled ends |
| Behaviour over intent | "Would you use replay?" | "In the last 3 months, did you replay a failed request?" |
| Complete options | bands that skip a range | bands that cover all values, plus "Other" and "None" |
| Mutually exclusive | "1 to 5" and "5 to 10" | "1 to 4" and "5 to 10" |
| Anchored time | "often" | "in the last 30 days" |

## Instrument shape

| Order | Content |
|---|---|
| 1 | Screener: role and stack, to confirm audience |
| 2 | Facts: what they use, how often, team size |
| 3 | Behaviours: what they did in a recent period |
| 4 | Ratings: a small number, scales labelled |
| 5 | Open: at most two ("what is the hardest part of X?") |
| 6 | Optional: follow-up consent |

Five minutes means about ten closed questions and one open one.

## Sample size

Margin of error at 95 percent confidence for a proportion, worst case: about 0.98 divided by the square root of n.

| Responses (n) | Margin of error |
|---|---|
| 100 | about 10 points |
| 400 | about 5 points |
| 1,000 | about 3 points |

This holds for a random sample. A self-selected sample has an unknown bias; state it and report the margin as an indication only.

Invitations needed = responses wanted divided by the expected response rate. Cold developer lists commonly respond at a low single-digit rate; a list of active users at ten to thirty percent. State the guess and its basis.

## Subgroups

Compare subgroups only when each has 30 or more responses. Report others as `thin`.

## Open answers

Read every answer. Code each to a theme in the respondent's words. Count authors per theme. Keep three to five verbatim quotes per theme with the stated role. Report the share of respondents who gave any answer, so empty answers do not inflate a theme's share.

## Cleaning

| Remove | Report |
|---|---|
| incomplete (under half answered) | count |
| failed screener | count |
| duplicate (same email) | count |
| straight-lining (same option on every rating) | count |

Never remove answers for disagreeing with the hypothesis.

## Worked example

Goal: how many SDK users have hit a crash on first run? 600 invitations, 14 percent response, 84 responses; margin about 11 points. 31 of 84 (37 percent) report a first-run crash. Report: "37 percent (31 of 84, margin about 11 points)". Subgroup Android users: 22 responses, thin, no comparison with iOS (62 responses).

## Distribution notes

- Send mid-week morning in the recipients' time zone.
- One reminder, to non-respondents only, a few days after the first send.
- Close on a stated date.
- State anonymity honestly: if responses carry an email, say so.
