# Example: Skill package for Lanternfish

> Match its specificity (rules traced to the chat, every file listed, checks reported, the PR decision), not its skill, mode or files.

One finished skill package, filled to `skill-package-template.md`, for an invented company: Lanternfish, an error-monitoring SDK. The team ran a docs-gap review by hand twice in one session and asked to make it a skill for their own plugin layer.

## Title block

# Skill: sdk-gap-review (create)

from-chat · target `lanternfish/marketing-skills` (custom layer) · 2026-11-30 · Quiver: artifact "Skill: sdk-gap-review (create) 2026-11-30"

## 1. Source

This session: the person walked the Python and Go SDK READMEs against the API reference twice ("check every public method has an example", message 4; "flag deprecated calls still in examples", message 9). Gaps asked: which SDKs (Python, Go, Node), where results go (a research entry per gap). Answers from the person.

## 2. Files

| Path | New or changed | Holds |
|---|---|---|
| `skills/sdk-gap-review/SKILL.md` | new | contract, intake (`audience`, `proof`), method from messages 4 and 9, output, pitfalls |
| `skills/sdk-gap-review/references/sdk-gap-report-template.md` | new | five sections, four-part spec each |
| `skills/sdk-gap-review/references/sdk-gap-report-rubric.md` | new | `output_type: sdk-gap-report`, five dimensions, high 8, low 5 |
| `skills/sdk-gap-review/references/example-tidepool.md` | new | one finished report, invented company |
| `skills/sdk-gap-review/evals/evals.json` | new | 3 evals, one casual |

Contract: `artemis-reads: "audience, proof"`, `artemis-pulls: "research"`, `artemis-writes: "artifact, research, decision"`, `artemis-adapters: "repo"`, `artemis-output-type: "sdk-gap-report"`, `artemis-public: "false"`, `artemis-decision: "per-item yes_no"`. Not recurring, so no `schedule.md`. Custom layer, so no `skill-groups.json` entry.

(file contents follow in fences)

## 5. Checks

| Check | Result |
|---|---|
| `npm test` | pass (structural checks in the custom layer's copy of `scripts/check.mjs`) |
| `npm run catalog` | not run: the custom layer has no catalog doc |
| `artemis eval sdk-gap-review` | 3 of 3 cases passed |

## 6. Memory and context

- `remember("Lanternfish SDK reviews cover Python, Go and Node", scope: "me")` was declined: it is a fact about the product, so a context proposal adds "SDKs: Python, Go, Node" to `proofPoints` instead.

## Decisions
- D1 | yes_no | skillify | Open a pull request in lanternfish/marketing-skills adding sdk-gap-review as drafted? | recommend: yes | reason: full shape, checks pass, rules traced to messages 4 and 9 | score: 8.7/10 | evidence: this session | artifact: Skill: sdk-gap-review (create) 2026-11-30
