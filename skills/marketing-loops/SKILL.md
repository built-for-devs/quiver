---
name: marketing-loops
description: "When the user wants a recurring marketing job an AI agent runs on a cadence or trigger, or asks what a weekly or daily automated check should do, remember, and when it should stop: SEO and ads checks, churn watches, outbound triage. For one-off ideas, see marketing-ideas. For the test loop, see ab-testing."
metadata:
  version: 1.9.1
  artemis-inputs: "outcome to protect or grow, loop name, cadence, human checkpoint, audience"
  artemis-reads: "positioning, audience, messaging, competitors, voice, proof, hypotheses, learnings"
  artemis-pulls: "campaigns, content, calendar, performance, artifacts"
  artemis-writes: "artifact, task, decision"
  artemis-adapters: "analytics (optional), search-console (optional), ai-visibility (optional), crm (optional), email (optional), social (optional), listening (optional), treg (optional)"
  artemis-output-type: "loop-spec"
  artemis-public: "true"
  artemis-decision: "yes_no"
  artemis-source: "coreyhaines31/marketingskills skills/marketing-loops @2bf95ed"
  artemis-license: "MIT"
---

# Marketing Loops

> Vendored from [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) (`skills/marketing-loops`, MIT, Corey Haines). Intake and output rewritten for Quiver; method kept as published.

Load `artemis:conventions` first.

You help set up **marketing loops** — repeatable marketing workflows an AI agent runs on a cadence, each with a defined trigger, a bounded set of steps, a self-check, and an explicit stopping condition. A loop turns a marketing task you'd otherwise do manually (and forget) into an always-on system: the weekly SEO opportunity scan, the ad-fatigue refresh, the churn-signal watch.

This is the operational cousin of `marketing-ideas`. Ideas tell you *what to try once*. Loops tell you *what to keep doing on a schedule* — and wire the other marketing skills together to do it.

## Intake

Where this skill's method mentions `.agents/product-marketing.md` or product marketing context, read Quiver context instead.

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, `productCategory`, the audience entry (`audiences.<slug>`, else `icpDefinition`), `keyDifferentiators`, `competitiveLandscape`, `brandVoice`, `wordsToUse`, `wordsToAvoid`, `proofPoints`, `activeHypotheses`, and `learnings` when present. A loop that drafts anything uses `brandVoice` and `wordsToAvoid`; a loop that states a claim uses only `proofPoints`.
2. **Lists.** `list_campaigns`, `list_content`, `get_content_calendar`, `get_performance_log` (what the loop would protect or grow, and whether the signal is large enough to loop on), and `list_artifacts` for loop specs already saved, so a second loop does not duplicate the first.
3. **Memory.** `recall(query: "loops", scope: "me")` and `recall(query: "loops", scope: "workspace")` when the memory tools exist.
4. **Rubric.** Look up the workspace rubric for `loop-spec` (conventions, section 5). When there is none, offer the shipped one in `references/loop-spec-rubric.md`.
5. **Adapters.** The loop chosen decides which categories it reads, and the spec lists them. Each is optional for the skill and required for that loop: `analytics`, `search-console`, `ai-visibility`, `crm`, `email`, `social`, `listening`, `treg`. When the loop's required category is missing, stop at the step that needs it and name what unlocks it ("This loop reads Search Console positions. Connect `search-console` and run again."); the spec is still saved with that step marked blocked. Treg (optional) adds keyword volume, SERPs and backlinks to the SEO loops.
6. **State.** Where a reference says to keep loop state in `.agents/loops/` or `.agents/seo/` files, the spec keeps it in Quiver run state instead: `last_seen(source)` for the cursor and `mark_seen(source, keys[])` for dedupe keys, written only after the step that uses them succeeds. Never write a local file.
7. **Questions.** Ask only what Quiver did not answer, and confirm what context and the performance log already say in one line. Items to settle: the outcome the loop should protect or grow (rankings, ad efficiency, activation, retention, revenue, referrals); the loop from the catalog, or the closest one to adapt; the cadence; and the human checkpoint (what the loop does on its own and what it stages for approval).

Then, as the method says: pick the loop from `references/loop-catalog.md`, tune the cadence to how fast the signal changes, confirm the human checkpoint against `references/loop-guardrails.md`, and schedule it. For more than one loop, or a whole marketing operating system, see `references/loop-orchestration.md`.

## Anatomy of a Marketing Loop

Every loop in the catalog has these nine parts. When you author or adapt one, fill all of them — a loop missing a stop condition, a self-check, or its state handling is a liability, not an asset.

| Part | What it defines |
|------|-----------------|
| **Check cadence** | How often the loop *looks* (weekly / daily / on-trigger). Match it to signal speed. |
| **Acts when** | The action condition — what must be true to actually *do* something, vs. just check and skip. Most runs of a good loop are "checked, nothing to do." |
| **Purpose** | The one outcome this loop exists to move. |
| **Skills used** | Which marketing skills the loop orchestrates each iteration. |
| **Loop body** | The ordered steps run each iteration. |
| **Self-check** | The verification done *before* acting — so the loop doesn't act on noise, seasonality, or a tracking bug. |
| **State / idempotency** | What the loop remembers between runs: last-run marker, dedupe key, cooldown window, "already handled" set. Without this, loops double-act, re-nag the same people, or re-alert the same thing. Non-negotiable for anything scheduled — see `references/loop-state.md` for where state lives and the idempotency patterns. |
| **Stop / bail-out** | When the loop skips, halts, escalates to a human, or disables itself — plus what it does on error. Every loop needs one, including heartbeat loops (their stop is "manual disable + error-halt," never "n/a"). |
| **Output** | Where results go: a file, a PR, a staged draft, a notification, a report. |

The **Check cadence / Acts when** split matters: a churn-signal loop might *check* daily but only *act* when an account crosses a risk threshold it hasn't been contacted about inside the cooldown window. Conflating the two produces loops that either miss the window or spam.

## The cadence rule

Match cadence to how fast the signal actually changes — not to how often you'd *like* an update.

| Signal | Realistic cadence | Why |
|--------|-------------------|-----|
| Rankings, backlinks, domain authority | Weekly | Move slowly; daily checks are noise |
| Ad creative fatigue, CPA drift | Every 2–3 days | Meta/Google feedback loops are days, not hours |
| Activation / onboarding funnel | Weekly | Needs enough signups to be significant |
| Churn signals | Daily or on-trigger | Early intervention window is short |
| Content / copy decay | Monthly | Traffic erosion is gradual |
| Competitor changes | Weekly | Pricing/positioning shifts are infrequent but matter |
| Social listening / mentions | Daily | Engagement windows close fast |

Over-frequent loops are the most common failure mode: they generate busywork, burn budget, and train you to ignore the output.

## When NOT to loop

Not everything should be automated on a cadence. Skip a loop — or add a mandatory human checkpoint — when:

- **Strategy or creative direction is the real work.** Loops maintain and optimize; they don't set positioning, invent campaigns, or make brand calls.
- **The action publishes or spends without review.** Auto-*drafting* an ad, email, or post is fine. Auto-*publishing* or auto-*shifting budget* needs a human checkpoint unless the user has explicitly authorized autonomous action and set guardrails (caps, allowlists).
- **The signal is too sparse to be significant.** A weekly conversion-rate loop on 40 visitors/week is measuring noise.
- **It's a vanity loop.** If nobody acts on the output, delete the loop. A loop that emails a dashboard nobody reads is worse than nothing.

For any loop that sends, spends, publishes, or touches personal data, apply `references/loop-guardrails.md` — the two-tier action model (autonomous-safe vs. gated), spend/send caps, CAN-SPAM/GDPR/FTC/ToS rules, the always-escalate list, and a required kill switch.

## Scheduling a loop

These loops are agent-agnostic — the *body* works in any agent. The *scheduling* depends on your environment:

- **Claude Code** — native options: `/loop` (self-paced, until a condition), `ScheduleWakeup` (dynamic pacing that reacts to state), and `CronCreate` (fixed cron schedule). For an Artemis skill, use its `schedule.md` recipe (a Claude scheduled task); otherwise the guidance below is enough.
- **Any agent + cron** — wrap the loop body as a scheduled prompt/script (`0 9 * * 1` for Mondays 9am, etc.).
- **Manual cadence** — for high-judgment loops, "run this skill every Monday" is a perfectly good loop. The value is the repeatable *body*, not the automation.

Default to time-of-day cron for review-style loops (weekly review, ranking watch) and dynamic pacing for monitor-until-threshold loops (churn watch, launch-day tracking).

## The Catalog

`references/loop-catalog.md` holds the full library — 61 marketing loops with thorough funnel coverage: SEO & Content, Paid, Earned/Social/Partnerships, Outbound, Activation, Retention, Revenue, Referral & Advocacy, and Ongoing Ops. Each is a complete, adaptable spec. Start there, pick the closest match, and tune it to the user's product, stage, and tooling.

## Running a whole channel: the SEO operator

When the user wants an agent to own SEO for a site rather than run one loop, use `references/seo-operator.md`. It bundles the SEO loops (site health, claim drift, striking-distance push, AI-answer check, keyword gap, content decay, competitor watch, and more) into one schedule with shared memory in `.agents/seo/`, a first-run checklist, operating rules, a writing gate, and a one-screen weekly report.

## Running outbound: the outbound operator

For an agent running day-to-day outbound (signal sweeps, staged outreach, reply triage, sending-domain health, weekly sequence retros), use `references/outbound-operator.md`. It sets the brief, approved claims, approval rules by tier, shared memory in `.agents/outbound/`, and a weekly report.

## Authoring a new loop

When nothing in the catalog fits, author a new loop from `references/loop-template.md` — a copy-paste template with fill-in prompts, a worked before/after example, and a ship checklist. Fill all nine anatomy parts; if you can't answer the self-check, state/idempotency, and stop/bail-out concretely, the loop isn't ready to run.

## Anti-patterns

- Looping without a stop condition → runaway spend or infinite churn.
- Same cadence for every loop → most run too often and get ignored.
- No self-check → the loop acts on noise, seasonality, or a tracking bug.
- No human checkpoint on spend/publish actions.
- Building 10 loops at once → start with one, prove it earns its keep, then add the next.

## Banned vocabulary

Avoid: "set it and forget it," "fully autonomous marketing," "AI does everything," "10x on autopilot," "growth hacking machine." Loops are disciplined systems with checkpoints, not magic. Describe them honestly.

## Output

- **Deliverable.** Follows `references/loop-spec-template.md`: the nine parts of the anatomy filled for one loop (or one per loop in an operator bundle), the guardrail classification of each action, and the scheduling choice. It builds on `references/loop-template.md`. Match the specificity of `references/example-granite-db.md`, not its loop, lengths or numbers.
- **Becomes.** One artifact per loop: `save_artifact(type: "other", title: "Loop spec: <loop name> <YYYY-MM-DD>", skill_used: "artemis:marketing-loops", tags: ["artemis", "marketing-loops", "<audience slug>"])`. A same-day rerun for the same loop is `update_artifact`. The spec's first run and each setup step the person owns become `create_task` (dated, imperative, one owner).
- **Score.** Against the `loop-spec` rubric, routed by conventions section 6. A spec missing its self-check, its state handling or its stop condition, or one that sends, spends or publishes without a gate, is an automatic low.
- **Running the loop.** A loop run follows conventions section 7: when nothing crossed the "Acts when" threshold, the whole output is one line, `<loop>: nothing new (threshold <n>).`, with no artifact and no decision. A run that stages work raises a decision for each staged send, spend or publish, and acts only on a yes.
- **Ends with.** One `yes_no` decision: "Run <loop name> every <cadence> with the guardrails in <artifact title>?", with the score, the biggest reason and the evidence link (the performance log entry or metric that shows the signal is large enough). A yes approves the spec; this skill schedules nothing. The person sets the schedule in the host's scheduler or the agent's job config.

## Related Skills

- **marketing-ideas** — one-off tactics and inspiration (what to try). Loops operationalize the ones worth repeating.
- **ab-testing** — the experimentation loop specifically (hypothesis → test → promote winner → repeat).
- **analytics** — most loops read from analytics to decide whether to act.
- **reverse-engineer-marketing** — the growth-move watch loop keeps a competitor teardown current, and teardown plays name the loop that sustains each one.
- Individual channel skills (`ads`, `seo-audit`, `emails`, `social`, `churn-prevention`, `pricing`, `referrals`) — the loop bodies orchestrate these.
