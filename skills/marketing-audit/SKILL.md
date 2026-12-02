---
name: marketing-audit
description: "When the person wants one scored audit of the whole marketing surface: website, SEO, AI visibility, AI readiness, social and paid, each channel scored 0 to 100 (AI readiness as N of M) with the checks and evidence behind the number, and the top fixes as decisions. Any one channel can be re-run alone and re-scored. Also use when they say 'audit our marketing', 'score our channels', 'where are we weakest', 'marketing health check', 're-score SEO', or the casual 'how bad is our marketing right now'. For SEO alone in depth, see seo-audit. For the AEO checks alone, see agent-readiness."
metadata:
  artemis-inputs: "site, channel (optional: website, seo, ai-visibility, ai-readiness, social, paid), audience"
  artemis-reads: "positioning, audience, messaging, competitors, voice, proof, aiVisibility"
  artemis-pulls: "competitors, visibility-history, aeo-history, metrics, artifacts, tasks"
  artemis-writes: "artifact, metrics, task, decision"
  artemis-adapters: "analytics, search-console, ai-visibility, social, browser, treg (optional), magister (optional)"
  artemis-output-type: "marketing-audit"
  artemis-public: "false"
  artemis-decision: "per-item yes_no"
---

# Marketing audit

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, `productCategory`, `coreProblem`, the audience entry, `messagingPillars`, `keyDifferentiators`, `competitiveLandscape`, `brandVoice`, `wordsToAvoid`, `proofPoints`, and `aiVisibility` (its `brand_terms` split branded from non-branded search queries).
2. **Lists.** `list_competitors`. `get_visibility_history` for each set and `get_aeo_history(site)` for the AI channels. `get_metrics(since: <56 days back>)` for the numbers `daily-review` already recorded. `list_artifacts` filtered to the tag `marketing-audit` for the last audit to compare against. `list_tasks` so a top fix that already has an open task is not raised again.
3. **Memory.** `recall(query: "marketing audit", scope: "me")` and `recall(query: "marketing audit", scope: "workspace")` when the memory tools exist. Apply working preferences (owners per channel, channels the team does not run), never facts about the market.
4. **Rubric.** Look up the workspace rubric for `marketing-audit` (conventions, section 5). When there is none, offer the shipped one in `references/marketing-audit-rubric.md`.
5. **Scope.** All six channels, unless `channel` names one. Paid is audited only when analytics shows paid traffic or a public ad library shows running ads; otherwise it is "not running" and left out of the overall.
6. **Questions.** Ask only what Quiver didn't answer: which social accounts are the brand's when context and the integrations config don't list them, and an owner per channel when memory has none. Confirm rather than re-ask: "Context lists LinkedIn and X as the brand accounts. Audit both?"

## Method

Load `references/method.md` for the checks per channel, their points and their evidence.

1. **Each channel is a list of checks with points that sum to 100.** A check passes or fails with evidence (URL, query, metric and value, or matched line), or is not run when its adapter is missing. Channel score = points earned divided by points available, times 100, rounded. A not-run check leaves the available points and is named in the coverage line.
2. **Website** with the `browser` adapter (home and key pages, desktop and a 375 px mobile viewport) and the `analytics` adapter (signup event in the last 28 days). Messaging checks compare page copy with `messagingPillars`, `proofPoints` and `wordsToAvoid`.
3. **SEO** with the `search-console` adapter (indexed pages, clicks, queries, positions) and `analytics`. Non-branded means a query with no term from `brand_terms`. With Treg connected, referring domains and keyword difficulty add a check; without it, that check is not run and the coverage line says Treg would add backlink and difficulty data.
4. **AI visibility** from the latest `ai-visibility` run: the channel score is that run's set score, weighted by prompts across sets, with the rollups as the checks behind it. When no run exists, or the person re-runs this channel, run `artemis:ai-visibility` in `run` mode first and use its result.
5. **AI readiness** from the latest `agent-readiness` audit, reported as "passes N of M" and never converted to 0 to 100. When none exists, or the person re-runs this channel, run `artemis:agent-readiness` first. Its fix decisions stay with that skill; this audit links them.
6. **Social** with the `social` adapter for post and follower numbers where the tool exposes them, the `browser` adapter for the public profile, and `analytics` for traffic from social sources. With Treg connected, follower data comes through Treg when the social tool does not expose it.
7. **Paid** from `analytics` (paid sessions by UTM, conversion events on paid landing pages) and the public ad libraries through `browser`. The audit never reads or changes budgets or spend.
8. **Missing adapters.** A required adapter that is missing stops that channel's step: the channel is "not scored" with the line "This channel needs <category> (<tools>). Connect one and run again." The other channels still run. Never estimate a number a missing tool would have supplied.
9. **Overall.** The mean of the channels scored 0 to 100. AI readiness sits beside it as N of M and is not averaged. Channels not scored or not running are left out and named.
10. **Compare** each channel with the last audit: score then, score now, checks that changed.
11. **Top fixes.** Rank every failed check by points lost, then by how many other checks it blocks. Take at most five. Drop any that has an open task or a pending decision, and any AI readiness fail (agent-readiness raised its own). Each fix names an owner and a due date.
12. **Record.** `record_metrics` with one row per scored channel (`source: "custom"`, `metric: "audit_<channel>_score"`, `period: "point"`) and the AI readiness pair (`aeo_passes`, `aeo_applicable`) when this run produced the audit.

### Re-running one channel

With `channel` set: run that channel's checks only, then `update_artifact` on the latest audit with that channel's section replaced and its date shown, the scorecard row updated and the overall recomputed. The other channels keep their scores and dates. Top fixes are re-ranked across all channels.

## Output

- **Deliverable.** Follows `references/marketing-audit-template.md`: scorecard, the six channel sections, top fixes, coverage. Match the specificity of `references/example-burrowcache.md`, not its channels or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Marketing audit: <site> <YYYY-MM-DD>", skill_used: "artemis:marketing-audit", tags: ["artemis", "marketing-audit", "<audience slug>"])`. A single-channel re-run is `update_artifact` on that artifact.
- **Score.** The audit against the rubric, routed by conventions section 6.
- **Ends with.** One `yes_no` decision per top fix, at most five: "Create the task '<fix>' for <owner>, due <date>?", with the points lost as the reason and the check's evidence as the link, and the action `{ "skill": "marketing-audit", "params": { "carry": "create-task", "title": "<fix>", "owner": "<owner>", "due": "<YYYY-MM-DD>" } }`. A yes is carried out with `create_task`, then `complete_decision(id, result_url)` with the task link, or `complete_decision(id, error)`.

## Pitfalls

- Turning AI readiness into a percentage. It is N of M.
- Scoring a channel with a missing adapter by estimating. Not scored is the honest result.
- Counting a not-run check as a fail. It leaves the available points.
- Averaging a channel the team does not run (paid with no paid traffic) into the overall.
- Re-running every channel when the person asked for one.
- Raising more than five fixes, or raising a fix that already has a task.
- Treating branded clicks as SEO performance. The non-branded split is the one that says whether search finds the brand.
- Judging messaging by taste. A messaging check passes when the page uses a pillar from context and no word from `wordsToAvoid`.

## Related

- `artemis:seo-audit`: the full SEO audit behind a weak SEO score.
- `artemis:ai-visibility`: the run behind the AI visibility channel.
- `artemis:agent-readiness`: the twenty checks behind AI readiness.
- `artemis:cro`, `artemis:copywriting`: fixes for a weak website score.
- `artemis:social`: fixes for a weak social score.
- `artemis:daily-review`: the numbers this audit reads from metric snapshots.
