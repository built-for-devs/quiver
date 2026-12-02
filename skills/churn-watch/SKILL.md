---
name: churn-watch
description: "When the person wants to know which customer accounts are going quiet or down, the reason if it is known, and a draft for each. Also use when they say 'who might churn', 'accounts going quiet', 'usage drop', 'at-risk customers', 'check on accounts before renewal', 'run the churn check', or, casually, 'anyone slipping away'. For cancel flows, save offers and failed-payment recovery, see churn-prevention. For accounts ready for more, see expansion-plays. For survey scores, see nps."
metadata:
  artemis-inputs: "audience (optional), threshold (optional, default 2 signals), lookback in days (optional, default 28)"
  artemis-reads: "positioning, audience, voice, proof, learnings"
  artemis-pulls: "research, quotes"
  artemis-writes: "artifact, task, decision, metrics, run-state"
  artemis-adapters: "crm, analytics"
  artemis-output-type: "churn-watch"
  artemis-public: "true"
  artemis-decision: "per-item yes_no"
---

# Churn watch

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, the audience entry, `brandVoice`, `wordsToUse`, `wordsToAvoid`, `customerLanguage`, `proofPoints`, and `learnings` when present (what earlier check-ins found).
2. **Adapters.** The workspace's `crm` adapter supplies accounts: owner, plan, annual value, renewal date, contacts with titles, last contact and notes. The workspace's `analytics` adapter supplies usage by account. Both are required. When either is missing, stop at the step that needs it: "This step needs crm (Attio, HubSpot, Airtable, Folk or a Notion database) and analytics (PostHog, GA4 or Plausible). Connect them and run again."
3. **Run state.** Keep the `run_id` `get_skill` returned, if any (conventions section 11b). `last_seen("churn-watch")` returns the account and signal pairs already raised.
4. **Reasons on record.** `list_research_entries` and `list_quotes` mentioning the account, so a reason the account gave earlier is used and attributed.
5. **Memory.** `recall(query: "churn watch", scope: "me")` and `recall(query: "churn watch", scope: "workspace")` when the memory tools exist.
6. **Rubric.** Look up the workspace rubric for `churn-watch` (conventions, section 5). When there is none, offer the shipped one in `references/churn-watch-rubric.md`.
7. **Questions.** Ask only what Quiver, the CRM and analytics don't answer: which event stands for real use of the product, and where the CRM records a customer's planned pause. Confirm the rest: "Using the last 28 days against each account's own usual range, threshold 2 signals, accounts older than 8 weeks. Right?"

## Method

Load `references/method.md` for the signal definitions, the usual-range rule and the draft rules.

1. **Pull the accounts.** From `crm`: paying accounts older than 8 weeks, with owner, annual value, renewal date, contacts and last-contact notes. Skip accounts with a recorded pause or planned wind-down; list them as excluded with the note.
2. **Pull usage.** From `analytics`: weekly active users, key events and last admin activity per account, for the 8 weeks before the lookback plus the lookback. An account with under 8 weeks of data is skipped and counted in the coverage line.
3. **Compare each account to itself.** The usual range runs from the second-lowest to the second-highest of the account's own eight weekly points that precede the two weeks under test. A reading below the range for both of those weeks is a drop. Never compare an account to the average account.
4. **Score the signals.** Six signals, each 0 or 1: usage drop (active users or key events below the usual range for two weeks), breadth loss (a feature or team that was active in the prior 8 weeks has no events for 21 days), idle seats (at least half of paid seats inactive for 28 days), champion change (the named contact left or the CRM shows a new owner on their side), silence (no contact in either direction for 45 days), renewal pressure (renewal inside 90 days with any other signal present). An account is flagged at or above the threshold.
5. **Remove what does not belong.** Take out seasonal accounts (the same weeks last year were also low, when a year of data exists), accounts already in a conversation the owner logged in the last 14 days, pairs in `last_seen`, and accounts `expansion-plays` raised in the same period.
6. **State the reason, if known.** From a source: a research entry, a quote, a CRM note, an owner statement. Write it with the source. If no source, write `reason unknown` and the draft becomes a check-in that asks. Never infer a reason from the usage shape alone.
7. **Write the draft.** A short note from the owner to the named contact. It notes the change in their terms, offers one specific help (a walk-through of the part they stopped using, a call with someone who knows their setup), and asks one question. It does not lead with renewal, discount or cancellation, and does not claim what the product will do for them.
8. **Prioritize and create owner tasks.** Rank by annual value at risk, then days to renewal, then signals met. Cap at the number owners can work, default 10. Each flagged account gets a `create_task` for its owner ("Call Ansel Park at Corvid Health about the drop in teardown events, by 2 Dec") that applies whether or not the draft is sent.
9. **Apply the silent rule.** When no account meets the threshold, print only `churn-watch: nothing new (threshold <n>).` and save nothing, raise nothing.
10. **Record.** `record_metrics` with `accounts_flagged_churn` (source `crm`, period `point`). `mark_seen("churn-watch", [<account id>:<signal>])` for each account raised. When `get_skill` returned a `run_id`, finish that run with `run_finished(run_id, status, summary)`; with no `run_id`, skip run records (conventions section 11b), and print it.

## Output

- **Deliverable.** Follows `references/churn-watch-template.md`, every section in order and within its word range. Match the specificity of `references/example-lumen-relay.md`, not its lengths, channels or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Churn watch <YYYY-MM-DD>", skill_used: "artemis:churn-watch", tags: ["artemis", "churn-watch", "<audience slug>"])`, plus one `create_task` per flagged account. A same-day rerun uses `update_artifact`.
- **Score.** Against the rubric, routed by conventions section 6.
- **Ends with.** One `yes_no` decision per flagged account: "Send the check-in to <contact> at <account> as drafted?", each with the score, the biggest reason (the strongest signal with its numbers and period), and the evidence link (the analytics query or CRM record). A yes hands the draft to the account owner, who sends it; the skill sends nothing.

## Pitfalls

- Comparing accounts to each other. A small team with steady use is not at risk because a large team uses more.
- Naming a reason the usage cannot show. A drop has many causes.
- Leading the note with the renewal date. It reads as a sales call.
- Raising an account in the middle of a conversation its owner already has.
- Flagging seasonal dips.
- Offering a discount or a save offer. Those belong to `artemis:churn-prevention` and need a person's approval.

## Related

- `artemis:expansion-plays`: accounts ready for more; runs beside this one.
- `artemis:churn-prevention`: cancel flows, save offers, failed-payment recovery.
- `artemis:nps`: survey scores that explain a drop.
- `artemis:customer-research`: interviews with accounts that left.
