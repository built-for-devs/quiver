# Method detail

## Noise rule

For a source skill S with N decisions raised in the window:

```
rejected   = decisions answered no
ignored    = decisions unanswered at the end of the window
noise_rate = (rejected + ignored) / N
```

S is noisy when `N >= 5` and `noise_rate >= 0.6`. Show `rejected` and `ignored` separately; the cause differs. Many rejected: the skill proposes things the team does not want, so look at its threshold or rubric. Many ignored: the decision is not worth a person's attention, or it is in the wrong place, so look at whether it should be a task or a line in a report.

Worked example: `competitor-watch` raised 9 decisions, 2 yes, 3 no, 4 unanswered. noise_rate = (3 + 4) / 9 = 0.78. Noisy. Reading the last five, four are price changes below 5%. Proposed fix: raise the price-change threshold to 10%.

## Silent jobs

A job is flagged "produced nothing" only when all of these hold:

1. It ran on its schedule at least four times in the window.
2. Every run ended "nothing new" or produced no artifact.
3. A measure it serves, from the Strategy artifact, moved outside its usual range during the window (the weekly-report rule).

Otherwise a quiet job is correct.

## Failed jobs

| Record | Meaning |
|---|---|
| Performance log entry with `failed_step` set | the run failed at that step |
| Open `answer` decision naming "failed: auth <service>" | the job is paused while the service is broken, and resumes when it is fixed or the decision is answered |
| Open `answer` decision naming "lock expired" | a run died without finishing |
| A successful entry after the failure for the same job | recovered |

Report failures per job, not per run: job, runs, failures, failed steps, last success.

## Unused skills

A skill counts as used in the last 90 days if any one of these names it: an artifact's `skill_used`, a decision's `action.skill` or source, a task created by it, a performance entry. A skill is listed as unused when none does. Exclude platform skills and any skill whose only job is to run on request in an event that has not occurred (for example `hackathon`), which are listed separately as "no occasion".

## Fix types

| Finding | Proposed fix |
|---|---|
| paused job | the owner restores the connection and re-runs `artemis doctor` for that service |
| repeated failure at one step | a task to the owner to open the failing step with the error text |
| noisy source, many rejected | raise the threshold, or edit the rubric with `/artemis:rubric` |
| noisy source, many ignored | turn the decision into a line in the weekly report |
| quiet job, measures moving | review the job's inputs |
| unused skill | the owner either schedules a use or switches it off in the workspace's settings |
