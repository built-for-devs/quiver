# Method detail

## Stage failure modes

| Stage | What marketing is for | Failure modes | What the strategy must show |
|---|---|---|---|
| Pre-PMF | finding the audience and the words that make them say yes | counting signups instead of retained users; a broad audience; scaling a channel before one repeats; measures nobody can read | one audience, one repeatable channel being tested, retention or activation as a key result, a research cadence |
| Series A | turning one working channel into a repeatable motion | too many channels at once; hiring ahead of the motion; reporting activity not pipeline; no owner for each measure | at most two channels, an owner per key result, pipeline or activated accounts as the result |
| Series B+ | adding channels and segments without losing the message | messaging that splits by segment; teams disputing attribution; channels that saturate; process outgrowing signal | one source for definitions, messaging per segment from one positioning, marginal return per channel |
| Enterprise | winning accounts with long cycles and several buyers | measures that lag by quarters; user love mistaken for buyer budget; security and procurement blockers; sales enablement gaps | leading measures with a lag stated, buyer-side proof, objection handling, a security and trust page |

Stage comes from the person. The evidence check: the strategy cites at least one fact from step 1 that supports the named failure mode.

## Objective format

| Objective | Key result | Metric slug | Baseline | Target | Source | Owner |
|---|---|---|---|---|---|---|

- Objective: a result in the audience's terms, one line.
- Key result: a measure that can be read from a connected source.
- Metric slug: lowercase snake case with the period, such as `sessions_28d`, `search_clicks_28d`, `pipeline_open`. Use slugs `get_metrics` returns. A measure with no recorded slug gets a new one, and `daily-review` records it once its source is connected.
- Baseline: the latest recorded value and its date, or "baseline to establish".
- Target: the person's number, or a proposed number with its basis. The basis is the change the metric made across its last eight points, shown beside it.

Worked example: `search_clicks_28d` has eight weekly readings from 410 to 520. The proposal is "proposed: 560, the top of the last eight readings plus the largest weekly gain". The person confirms or replaces it.

## Bet format

| Bet | Hypothesis | Key result | Owner | Cost | Kill criterion |
|---|---|---|---|---|---|

- Hypothesis: "If we <do X> for <audience>, <measure> moves by <amount>."
- Kill criterion: the reading and the review point at which the bet stops. A bet with no kill criterion is not a bet.
- Cost: hours per week or money; money is marked "needs approval" and changes only when the person confirms.

## Not doing

One line per option: option, the reason (capacity, stage, no audience evidence, cost), and what would change the answer in terms of a fact, not a date.

## Playbook rules

1. Evergreen: no dates, no campaign or period names, no targets.
2. Organised by the seven journey stages: Discovery, First Impression, Onboarding Setup, First Value, Adoption, Expansion, Advocacy.
3. Each tactic: what it is, the condition for using it, the Artemis skill that does it, and the evidence it works (a learning, a research entry, or "no evidence in this workspace").
4. Stage-matched: a tactic that fails at the workspace's stage is omitted, not listed with a warning.
5. At most four tactics per journey stage.

## Review rhythm table

| Measure | Read by | Compared against | Reported in |
|---|---|---|---|
| each key result | daily-review | its usual range | weekly-report |
| each objective | weekly-report | the target | leadership-report |
