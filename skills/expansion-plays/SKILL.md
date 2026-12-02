---
name: expansion-plays
description: "When the person wants to know which customer accounts are ready for more (seats, a higher plan, a new team, an add-on), with the play and a draft for each. Also use when they say 'who is ready to upgrade', 'expansion list', 'accounts outgrowing their plan', 'upsell candidates', 'which customers should we talk to about more seats', 'run the expansion check', or, casually, 'anyone ready to buy more'. For accounts going quiet, see churn-watch. For turning product-qualified accounts over to sales, see pql. For pricing and packaging, see pricing."
metadata:
  artemis-inputs: "audience (optional), threshold (optional, default 2 signals), lookback in days (optional, default 28)"
  artemis-reads: "positioning, audience, voice, proof, learnings"
  artemis-pulls: "research, quotes"
  artemis-writes: "artifact, decision, metrics, run-state"
  artemis-adapters: "crm, analytics"
  artemis-output-type: "expansion-plays"
  artemis-public: "true"
  artemis-decision: "per-item yes_no"
---

# Expansion plays

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, the audience entry, `brandVoice`, `wordsToUse`, `wordsToAvoid`, `customerLanguage`, `proofPoints`, and `learnings` when present (earlier expansion plays that worked or did not).
2. **Adapters.** The workspace's `crm` adapter supplies accounts: stage, owner, plan, plan limits, seats, renewal date, contacts, open deals and last contact. The workspace's `analytics` adapter supplies usage by account. Both are required. When either is missing, stop at the step that needs it: "This step needs crm (Attio, HubSpot, Airtable, Folk or a Notion database) and analytics (PostHog, GA4 or Plausible). Connect them and run again."
3. **Run state.** Keep the `run_id` `get_skill` returned, if any (conventions section 11b). `last_seen("expansion-plays")` returns the account and signal pairs already raised, so the same pair is not raised twice.
4. **Memory.** `recall(query: "expansion plays", scope: "me")` and `recall(query: "expansion plays", scope: "workspace")` when the memory tools exist.
5. **Rubric.** Look up the workspace rubric for `expansion-plays` (conventions, section 5). When there is none, offer the shipped one in `references/expansion-plays-rubric.md`.
6. **Questions.** Ask only what Quiver, the CRM and analytics don't answer: how plan limits are stored in the CRM, and which analytics event counts as an active user. Confirm the rest: "Using the last 28 days against the 28 before, threshold 2 signals, customers past onboarding. Right?"

## Method

Load `references/method.md` for the signal definitions, the play list and the draft rules.

1. **Pull the accounts.** From `crm`: customers past onboarding, with owner, plan, seats, limit fields, renewal date, open deals and last contact. Exclude accounts in onboarding (inside the first 30 days), accounts with an open expansion deal, and accounts whose last contact was a complaint note. Record the count read.
2. **Pull usage.** From `analytics`: per account, active users, the key-event count and limit consumption for the lookback period and the period before it. If an account has no usage data, it is skipped and counted in the coverage line.
3. **Score the signals.** Five signals, each 0 or 1: capacity (consumption at or above 80 percent of a plan limit), breadth (active users up at least 30 percent and at least three more), depth (use of a feature that belongs to a higher plan or an add-on), momentum (key events up at least 25 percent over the prior period), advocacy (a recorded promoter score or a case-study yes in research). An account is ready at or above the threshold with at least one usage signal among them.
4. **Remove what does not belong.** Take out any account `churn-watch` raised in the same period, any pair already in `last_seen`, and any account whose owner has marked it do-not-contact. Record each exclusion with its reason.
5. **Choose the play.** One of: seats, plan upgrade, new team or use case, add-on or integration, term change. The play follows the strongest signal: capacity points to plan upgrade, breadth to seats, depth to add-on. Say why the other plays were not chosen when two are close.
6. **Write the draft.** A short note from the account owner to the named champion: what the account is doing in their terms, the next step that fits (a quick review of limits, a conversation about a second team), and a single ask. It offers help and states the facts; it does not pressure, mention discount unless the person gave one, or cite other customers without an allowed `proofPoints` entry.
7. **Prioritize.** Rank by signals met, then by the share of limit consumed, then by renewal proximity. Cap the list at the number the owners can work, default 10; the rest go in a short "also ready" table.
8. **Apply the silent rule.** When no account meets the threshold, print only `expansion-plays: nothing new (threshold <n>).` and save nothing, raise nothing.
9. **Record.** `record_metrics` with `expansion_ready_accounts` (source `crm`, period `point`). `mark_seen("expansion-plays", [<account id>:<signal>])` for every account raised. When `get_skill` returned a `run_id`, finish that run with `run_finished(run_id, status, summary)`; with no `run_id`, skip run records (conventions section 11b), and print it.

## Output

- **Deliverable.** Follows `references/expansion-plays-template.md`, every section in order and within its word range. Match the specificity of `references/example-tinderbox.md`, not its lengths, channels or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Expansion plays <YYYY-MM-DD>", skill_used: "artemis:expansion-plays", tags: ["artemis", "expansion-plays", "<audience slug>"])`. A same-day rerun uses `update_artifact`.
- **Score.** Against the rubric, routed by conventions section 6.
- **Ends with.** One `yes_no` decision per ready account: "Send the <play> note to <champion> at <account> as drafted?", each with the score, the biggest reason (the strongest signal with its numbers), and the evidence link (the analytics query or CRM record). A yes hands the draft to the account owner, who sends it; the skill sends nothing.

## Pitfalls

- Treating high usage as intent to buy. Capacity is a signal to talk, not a reason to push.
- Raising an account that is going quiet in a different part of the product. Check `churn-watch` output first.
- Quoting a number without its period.
- Writing a draft that lists every signal. Pick the one the champion would recognize.
- Offering a discount the person never authorized.
- Re-raising an account whose owner already declined this play.

## Related

- `artemis:churn-watch`: accounts going quiet or down; runs beside this one.
- `artemis:pql`: product-qualified accounts handed to sales with context.
- `artemis:pricing`: plan limits and packaging that define the plays.
- `artemis:nps`: promoter scores that feed the advocacy signal.
- `artemis:case-study`: for promoters willing to be a story.
