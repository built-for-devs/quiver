# Example: Research entry for Brackenbill

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Brackenbill is an invented company that sells a log-search CLI for backend teams.

## Title block

# Research entry: Call with a platform lead on log search during incidents

Audience: backend-engineer · Source class: call · Source date 2025-03-11 · Ingested 2025-03-12 · Speaker: staff engineer, 40-person fintech, Go and Postgres · Quiver: research/entry-0412

## 1. Source and coverage

The 38-minute transcript was read in full from the workspace's meetings adapter. The last four minutes cover a pricing question for another team and were skipped.

| Item | Detail |
|---|---|
| Source reference | meetings transcript 2025-03-11-call-07 |
| Class | call |
| Read | full, except minutes 34 to 38 (pricing for another team) |
| Weight | high: first-hand, matches the backend-engineer audience |

## 2. Themes

| Theme | Job or pain in one sentence | Evidence | Mentions | Status |
|---|---|---|---|---|
| "grep at 3am" | When paged, find the failing request without opening three dashboards | Q1, Q2 | 4 | repeated |
| "can't replay it" | After finding a failed request, re-run it locally without rewriting the payload | Q3 | 2 | single source |
| "our logs are a bill" | Keep retention long enough for audits without paying for hot storage | Q4 | 1 | single source |

## 3. Quotes

1. "At 3am I do not want a query language, I want to paste the request id and see what happened." Q1 | staff engineer | 06:42
2. "We have grep aliases older than the company's current CTO." Q2 | staff engineer | 09:15
3. "Finding it is fine. Replaying it means I hand-copy the body out of the log." Q3 | staff engineer | 17:30
4. "Retention is the thing finance asks me about, every quarter." Q4 | staff engineer | 26:08

## 4. Sentiment

Overall: mixed. Q3 and Q4 are costs; Q1 states a clear goal with intent to adopt a tool that meets it.

| Subject | Sentiment | Deciding quote id |
|---|---|---|
| "grep at 3am" | negative | Q2 |
| "can't replay it" | negative | Q3 |
| Competitor: Loghaven | neutral | Q1 (named as the current dashboard) |

## 5. Hypothesis signals

| Hypothesis | Signal | Quote id | Note |
|---|---|---|---|
| H1: engineers prefer a CLI to a web dashboard during incidents | supports | Q1 | wants paste-and-see, no query language |
| H2: pricing by ingest volume is the main objection | contradicts | Q4 | retention, not volume, is the cost concern |
| H3: security teams block log tools in the first month | silent | none | not raised |

## 6. Proposed context updates

None clears the threshold. Q3 narrows `coreProblem` but comes from one speaker. Q4 contradicts H2 but H2 lives in `activeHypotheses`, which changes through the next review, not through a single call.

## 7. Gaps and follow-ups

- Does replay matter to engineers on the on-call rota at other companies? Ask two staff engineers at companies under 100 people. Task created: "Ask two backend leads about replaying failed requests", owner Dana Ortiz.
- The speaker did not say how many dashboards they open in an incident. Add to the next interview guide.

## Open decisions

1. File Q4 as a counter-signal to H2 in the hypothesis review? Recommend: yes, because it is the first first-hand contradiction in the audience's research.
