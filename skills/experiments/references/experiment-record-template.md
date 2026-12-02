# Experiment record template

The skeleton every run of this skill fills. Each section has four parts: **Purpose**, **Length**, **Structure** and **Voice notes**. Sections 1 to 5 are written at design; sections 6 and 7 are added at read-out.

## Title block

- **Purpose:** identifies the experiment and its state.
- **Length:** 20 to 40 words.
- **Structure:** `# Experiment: <change>`, then one line: audience, status (design, running, read out), owner, dates, Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. Hypothesis

- **Purpose:** the owner and reviewers see what is expected and why.
- **Length:** 30 to 90 words.
- **Structure:** one sentence in the form "Changing X for audience will move measure from baseline by at least minimum effect, because reason", then the evidence link.
- **Voice notes:** the reason cites a research entry, quote or learning. A guess is labelled "guess".

## 2. Variants and set-up

- **Purpose:** the builder knows exactly what to ship and where the event is recorded.
- **Length:** 60 to 180 words.
- **Structure:** a table:

  | Variant | What it is | Traffic share | Where recorded | Builder |
  |---|---|---|---|---|

- **Voice notes:** describes the change in concrete terms (the exact headline, the exact step removed). No adjectives.

## 3. Measures

- **Purpose:** fixes the one primary measure before data exists.
- **Length:** 40 to 120 words.
- **Structure:** a table:

  | Role | Measure | Slug | Baseline | Usual range | Minimum effect |
  |---|---|---|---|---|---|

- **Voice notes:** one primary row, at most one guardrail row. Exploratory measures are listed by name only.

## 4. Sample and duration

- **Purpose:** shows the test can see the effect at the traffic available.
- **Length:** 40 to 120 words.
- **Structure:** a short paragraph with the formula inputs and result, then a table:

  | Per-variant sample | Weekly eligible traffic | Weeks | Planned start | Planned end |
  |---|---|---|---|---|

- **Voice notes:** states the weeks rounded up. States "not worth running" when over eight weeks.

## 5. Decision rule

- **Purpose:** the rule applied at read-out, written first.
- **Length:** 30 to 100 words.
- **Structure:** three lines: ship if, keep control if, inconclusive if.
- **Voice notes:** states the interval level and the guardrail limit as numbers.

## 6. Result

- **Purpose:** the reader sees what happened without opening analytics.
- **Length:** 80 to 250 words.
- **Structure:** a table:

  | Variant | Sample | Events | Rate | Lift vs control | 95% interval | p-value |
  |---|---|---|---|---|---|---|

  then a line for the guardrail and a line for the sample ratio check.
- **Voice notes:** "not run" when design only. Numbers carry units. Exploratory metrics in one sentence, labelled exploratory.

## 7. Call and next step

- **Purpose:** the owner acts.
- **Length:** 40 to 150 words.
- **Structure:** the call (ship, keep control, inconclusive), what the number allows and does not, the learning proposed to context, the task with owner and the measure to watch.
- **Voice notes:** no "winner" or "loser". State the interval.

## Open decisions

- **Purpose:** what a person has to choose before the record is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
