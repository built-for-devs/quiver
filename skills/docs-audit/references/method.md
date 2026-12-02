# Method detail

## The five measures

Each measure is scored 0 to 5. The docs score is the sum, out of 25.

| Measure | How it is measured | 0 | 2 | 4 | 5 |
|---|---|---|---|---|---|
| Coverage | Mean of the seven stage scores, rounded down | Mean under 1 | Mean 2 | Mean 4 | Mean 5 |
| Accuracy | Verified claims over sampled claims | Under 60% | 80% | 95% | 100% and no wrong claim in the quickstart |
| Time to first working result | Clock from first command to first expected output, run as written | Not reachable | Over 15:00 | 5:00 to 10:00 | Under 5:00, or the time the proof point states, whichever is lower |
| Freshness | Share of pages not stale | Under 50% | 70% | 90% | 100% |
| Findability | Share of key pages within two clicks, and audience phrases matched | Under 50% | 70% | 90% | 100% and all five phrases matched |

Intermediate values score 1, 3. When time is `not measured`, score the measure 0 for the docs score and show it as `not measured`; do not substitute an estimate.

## Stage score guide

| Score | Meaning |
|---|---|
| 0 | No page serves the stage's jobs |
| 1 | A page mentions the job in passing |
| 2 | A page exists but the job is buried, split across pages or in the product's terms |
| 3 | A page serves the job; no output shown or no next link |
| 4 | A page serves the job with output and a next link; minor gaps |
| 5 | Every job at the stage served, with output, next link and an error path |

## Sampling rules for accuracy

1. Quickstart: every command, flag, default, endpoint, response field and version requirement.
2. Every other page in Get started: the first five checkable claims.
3. Every other section: the two pages earliest in navigation order, the first five claims each.
4. Cap at 60 claims. When the sample would exceed 60, take the quickstart in full and spread the rest evenly across sections.
5. A claim is checkable when the source can confirm it. Claims about behaviour that only a run can confirm are listed as unverified, not wrong.

## Quickstart run protocol

1. Scratch directory outside the repo, removed afterwards.
2. Sandbox key from the environment variable the person named. Production keys are refused.
3. Commands run in the order the page gives, unedited. A command that fails is a finding and the run stops at that step; the time is reported to the stop.
4. Clock starts at the first command, not at reading the page.
5. Record the expected output stated by the page and the output seen.

## Worked example

Quickstart has 7 steps and 5 commands. Run with the sandbox key: step 4 fails with `Error: unknown option '--region'`. The page names `--region`; the source at `src/cli/init.ts:41` names `--zone`. Time to the stop: 3:55. Accuracy sample 41 of 48 verified (85%), scoring 3. Time to first working result: not reached, scoring 0.
