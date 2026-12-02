# Example: Test plan for Brambleforge

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Brambleforge is an invented company that sells a remote build cache for CI pipelines.

## Title block

# Test plan: Quickstart page signup prompt

Audience: platform-engineers · 2026-03-10 · Owner: Dana Whitcombe (growth engineer) · Test type: A/B · Quiver: artifact link added on save

## 1. Hypothesis

Because 7 of 11 interview notes in the "ci-evaluation" research tag say engineers copy the install command and leave without an account, we believe moving the signup prompt above the install snippet and naming the cache hit rate it unlocks will raise quickstart-to-signup conversion by 20% or more for platform engineers evaluating a cache. We'll know this is true when signup start rate from quickstart page views rises, with no drop in first-build completion.

| Evidence | Source | Link |
|---|---|---|
| 7 of 11 interviews: "I copied the command and tried it locally" | Research entries, contact segment ci-evaluation | quiver research link |
| Quickstart-to-signup rate 3.1% over 28 days | analytics adapter, funnel query | query link |
| Scroll depth: 62% of views never reach the signup block | analytics adapter, scroll event | query link |

## 2. Design

| Item | Value | Why |
|---|---|---|
| Test type | A/B | One change; traffic supports two arms |
| Variable | Signup prompt position and one line of copy | Position is the hypothesis; copy names the benefit |
| Allocation | 50/50 | No technical risk to the page |
| Implementation | Server-side, flag in the docs app | Avoids flicker on a code-heavy page |
| Baseline | 3.1% | analytics, last 28 days |
| Smallest effect worth detecting | 20% relative (3.1% to 3.7%) | Below that, the team will not change the page layout |
| Sample size | 14,000 per variant | `sample-size-guide.md`, 3% baseline row |
| Weekly traffic | 9,200 views | analytics, last 4 weeks |
| Duration | 4 weeks | 28,000 views needed, 3.1 weeks of traffic, rounded up to whole weeks |

## 3. Metrics

| Tier | Metric | Definition | Source | Stop rule |
|---|---|---|---|---|
| Primary | Signup start rate | Signup form opened per quickstart view | analytics | None |
| Secondary | Install command copy rate | Copy events per view | analytics | None |
| Secondary | Scroll depth to install block | Share of views reaching it | analytics | None |
| Guardrail | First build completed within 7 days | Of new signups, share with one cached build | product events | Stop if down more than 10% relative with 95% confidence |
| Guardrail | Docs search exits | Exits to search per view | analytics | Review at weekly check |

First build completion has a 7-day window, so the readout waits 7 days after the last signup.

## 4. Variants

| Variant | What the visitor sees | What changed | Screenshot link |
|---|---|---|---|
| Control | Signup block below the install snippet | Nothing | screenshot link |
| B | Signup block above the snippet: "Create a free cache to see your hit rate" | Position and one line | screenshot link |

## 5. Readout rule

**Analysis:** fixed-horizon, two-sided, alpha 0.05, run at 14,000 per variant. Report effect size and the confidence interval with the p-value.
**Stop:** no peeking at significance. Weekly checks look at technical faults and the first-build guardrail only.
**Segments:** only device type, planned in advance. Anything else found is exploratory and goes to a new test.
**If no difference:** report the interval, keep control, do not extend the test.

## 6. Pre-launch checks

- [x] Hypothesis documented
- [x] Primary metric defined
- [x] Sample size calculated
- [ ] Variants implemented. Owner: Dana Whitcombe, 2026-03-12
- [ ] Tracking verified. Owner: Mateo Ruiz, 2026-03-12
- [ ] QA on both variants. Owner: Mateo Ruiz, 2026-03-13

## 7. Backlog

| Hypothesis | Impact | Confidence | Ease | ICE | Source |
|---|---|---|---|---|---|
| Add a hit-rate calculator to the quickstart | 8 | 5 | 3 | 5.3 | interview notes |
| Rename the primary button "Create cache" | 4 | 4 | 9 | 5.7 | support themes |
| Test button color | 2 | 2 | 9 | 4.3 | none |

Skipped: button color, because no research or analytics points to it and a small change needs far more traffic than the page has. The hit-rate calculator waits for design capacity.

## Open decisions

1. Run for 4 weeks or ship B to everyone on the strength of the interviews? Recommend: run the test; the page gets enough traffic to settle it.
2. Include the 7-day first-build guardrail in the stop rule? Recommend: yes, a prompt that lifts signups and lowers activation is a loss.
