---
name: social-pipeline
description: "When the person wants a week of LinkedIn and X posts drafted from the content calendar, in the brand's voice, each one tied to a source in Quiver. Also use when they say 'draft this week's social', 'what are we posting on LinkedIn and X', 'fill the social calendar', 'weekly social batch', or 'need posts for next week'. For approved posts going out, see social-publish. For turning one live post into per-channel drafts with UTMs, see distribution."
metadata:
  artemis-inputs: "audience, week_start, platforms, posts_per_platform"
  artemis-reads: "positioning, audience, messaging, voice, proof, hypotheses, learnings"
  artemis-pulls: "calendar, content, research, quotes, content-metrics"
  artemis-writes: "artifact, decision"
  artemis-adapters: "none"
  artemis-output-type: "social-week"
  artemis-public: "true"
  artemis-decision: "per-item yes_no"
---

# Social pipeline

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

This skill drafts. It never posts and never schedules. Each draft becomes one decision; `artemis:social-publish` carries out the ones answered yes.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, `productCategory`, `coreProblem`, the audience entry, `messagingPillars`, `keyDifferentiators`, `brandVoice`, `wordsToUse`, `wordsToAvoid`, `customerLanguage`, `proofPoints`, `activeHypotheses`, `learnings` when present.
2. **Lists.**
   - `get_content_calendar` for the week starting `week_start` (Monday). The slots marked social, and any piece publishing that week, are the anchors.
   - `list_content` for pieces published or drafted in the last 14 days, with their distributions.
   - `list_research_entries` and `list_quotes` filtered to the audience.
   - `get_content_metrics` for recent social items, to see which angles and slots performed.
3. **Memory.** `recall(query: "weekly social drafts", scope: "me")` and `recall(query: "weekly social drafts", scope: "workspace")` when the memory tools exist. Apply posting-time preferences, length preferences and platform rules from what comes back.
4. **Rubric.** Look up the workspace rubric for `social-week` (conventions, section 5). When there is none, offer the shipped one in `references/social-week-rubric.md`.
5. **Questions.** Ask only what Quiver didn't answer.
   - Week: default is the Monday after the run date. Confirm in one line.
   - Platforms: default LinkedIn and X. Confirm.
   - Posts per platform: take it from the calendar slots. If the calendar has no social slots for the week and no `content_strategy` artifact states a cadence, ask for a number per platform.
   - Timezone: take it from the audience entry or workspace memory. If neither has it, ask.
   - Confirm context rather than re-asking: "Context says the audience is platform engineers who own CI. Still right for this week?"

## Method

Load `references/method.md` for the post types, platform limits and the slot rules.

1. **Fix the week.** Write down the dates, the platforms and the post count per platform before drafting. The count comes from the calendar. Do not add posts the calendar does not have unless the person asks.
2. **Collect sources.** List every candidate anchor from Quiver: calendar slots, content published in the last 14 days, a customer quote, a research finding, a shipped change, an active hypothesis worth testing in public. A post with no anchor in Quiver is not drafted.
3. **Pick an angle per post.** One source, one idea, one reader. Choose a post type from `references/method.md` (teach, report, ask, show, proof, announce). Judgment calls:
   - At most one in three posts announces or promotes the product directly. When the calendar forces more, say so in the plan and keep the extra ones specific (what changed, who it changes things for).
   - Two posts in the week must not make the same point. Merge them or drop the weaker one.
   - A hypothesis in `activeHypotheses` can be tested with an `ask` post. Name the hypothesis in the source column.
   - If `learnings` records an angle that failed, skip it and list it under skipped options with the learning cited.
4. **Draft natively per platform.** A LinkedIn post and an X post for the same source are different pieces. Respect the limits in `references/method.md`. One link per post, with UTMs, on the last line.
5. **Source every claim.** Each factual statement in a draft gets a row in the claims table: the claim, and where it comes from (`proofPoints` entry, context field, research entry, content URL). A claim with no source is cut or rewritten as a question. Never invent a figure, a customer or a quote.
6. **Voice pass.** Sweep for every word in `wordsToAvoid`. Prefer `wordsToUse`. Use `customerLanguage` for how the reader says the problem. No em dashes, no hype, no closing aphorism.
7. **Propose slots.** From `get_content_metrics`, pick the days and times where this audience's posts did best. When there is no history, use the audience entry's working hours and mark the slot "proposed, no history".
8. **Record what was skipped.** Angles considered and dropped, each with a reason. This is a required section, not decoration.
9. **Score.** Against the rubric, routed by conventions section 6. Redraft once on the lowest dimensions when below `low`.

## Output

- **Deliverable.** Follows `references/social-week-template.md`, every section in order and within its word range. Match the specificity of `references/example-lantern-ci.md`, not its lengths, channels or numbers.
- **Becomes.** One artifact: `save_artifact(type: "social_content", title: "Social week: <audience> <YYYY-MM-DD>", skill_used: "artemis:social-pipeline", tags: ["artemis", "social-pipeline", "<audience slug>"])`, where the date is the Monday of the week. A rerun for the same week and audience calls `update_artifact` on it.
- **Score.** Against the rubric, routed by conventions section 6. The artifact carries the batch score; each decision carries the same score and the post's own source.
- **Ends with.** One `yes_no` decision per post, in slot order. The question names the platform, the slot and the opening line, for example: "Schedule the LinkedIn post 'Our CI reruns 14% of jobs' for Tue 1 Dec 09:00 UTC as drafted?" Each carries `recommend`, `reason`, `score`, `evidence_url` (the source piece, quote or research entry) and this action:

```json
{
  "skill": "social-publish",
  "params": {
    "artifact_id": "art_41c9e2",
    "post_id": "p1",
    "platform": "linkedin",
    "mode": "schedule",
    "scheduled_at": "2026-12-01T09:00:00Z"
  }
}
```

When `create_decision` does not exist, end the artifact with the Decisions block from conventions section 9, one line per post.

## Pitfalls

- Drafting from the brand's last post instead of from a source. Every post starts at a Quiver object.
- The same text on both platforms with a trimmed length.
- A link without UTMs, or two links in one post.
- Counting a claim as sourced because it sounds like something the team said. It needs a row in the claims table.
- Filling empty calendar slots with filler. An empty slot is reported as empty.
- Proposing a slot that is already in the past in the audience's timezone.

## Related

- `artemis:social-publish`: carries out each approved post.
- `artemis:distribution`: per-channel drafts for one live post, with UTMs.
- `artemis:content-strategy`: the pillars and cadence the calendar comes from.
- `artemis:content-draft`: the long piece a social post points to.
- `artemis:image`: cover and social images from the brand template.
- `artemis:decisions`: answering and carrying out the decisions this run raises.
