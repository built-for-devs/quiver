---
name: content-performance
description: "When the person wants per-piece, per-channel results for published content, recorded in Quiver, with a ranked list of what to recycle. Also use when they say 'content performance', 'how did our posts do', 'which content works', 'what should we recycle', 'log the metrics for the blog', or, casually, 'how did last month's content do'. For the weekly scorecard, see weekly-report. For turning a top piece into new formats, see content-recycle."
metadata:
  artemis-inputs: "period (default the last 28 days), channel (optional), content ids (optional)"
  artemis-reads: "voice"
  artemis-pulls: "content, calendar, campaigns, metrics"
  artemis-writes: "artifact, content-metrics, metric-snapshot"
  artemis-adapters: "analytics"
  artemis-output-type: "content-performance"
  artemis-public: "false"
  artemis-decision: "none"
---

# Content performance

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

This skill records what each published piece did on each channel, compares it with pieces of the same type, and ranks the pieces worth recycling. Its numbers go into Quiver's content metrics, so `content-recycle` and `weekly-report` read the same figures.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `brandVoice`, `wordsToAvoid`.
2. **Lists.** `list_content(status: "published")`, keeping rows whose `published_at` falls in the period; `get_content` for each piece to read its distributions (the channels and URLs recorded with `add_distribution`); `get_content_metrics` for each piece to see what is already logged; `get_content_calendar` for planned dates; `list_campaigns` for campaign names; `get_metrics(source, metric, since)` for the same metrics over the last eight periods.
3. **Adapters.** The workspace's `analytics` adapter supplies page results by UTM, events and funnels. If it is not connected, stop at step 3 of the method with: "This step needs analytics (PostHog, GA4 or Plausible). Connect one and run again." Nothing below that step can be filled without it.
4. **Memory.** `recall(query: <the task>, scope: "me")` and `recall(query: <the task>, scope: "workspace")` when the memory tools exist.
5. **Rubric.** `get_rubric(output_type: "content-performance")`; else offer `references/content-performance-rubric.md` (conventions, section 5).
6. **Questions.** None when Quiver answers. If the period was not given, use the last 28 full days and say so in one line. If a piece has no recorded distribution, ask for its channel and URL once, then record it with `add_distribution`.

## Method

Load `references/method.md` for the attribution rules, the same-type baseline and the recycle priority formula.

1. **Fix the window.** The period, and the same-length period before it. A piece is measured from its publish date for the length of the period, so a piece published eight days ago is reported for eight days and marked "partial".
2. **List the pieces.** Every published piece in the window, with type, publish date, channels and the UTM campaign string on each distribution. A piece with no UTM string on a channel cannot be attributed on that channel; mark it "unattributed" and do not estimate.
3. **Read the numbers.** For each piece and channel, the analytics adapter's page results filtered by that UTM: views, unique visitors, engaged time if the tool has it, and the goal events the Strategy artifact names (signup, docs visit, install). Channel-native numbers the person pastes (impressions, reactions) are recorded as given, with their source labelled "pasted". Never mix pasted and measured numbers in one column.
4. **Log to Quiver.** Call `get_content_metrics` on one piece to see the shape, then `log_content_metrics` for each piece and channel in that shape. Do not overwrite a reading already logged for the same piece, channel and day. Write the totals by channel with `record_metrics(rows)`, one row per measure.
5. **Compare with its own kind.** Rank each piece against the median of pieces of the same `type` in the last 180 days, not against all content. A changelog and a case study are not compared. With fewer than five same-type pieces, show the numbers and mark the comparison "not established".
6. **Rank recycle candidates.** Apply the priority in `references/method.md`. List at most ten, each with the reason it ranks and the format the data suggests (update and republish, cut into a thread, turn into a doc page). The skill does not recycle anything; `content-recycle` does.
7. **Name the gaps.** Pieces with no attribution, channels with no export, and measures the adapter returned empty. Each with what would fill it.
8. **Write, score, save.** Fill `references/content-performance-template.md`, score against the rubric, save the artifact.

## Output

- **Deliverable.** Follows `references/content-performance-template.md`, every section in order and within its word range. Match the specificity of `references/example-harbourlight.md`, not its lengths, channels or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Content performance: <period start> to <period end>", skill_used: "artemis:content-performance", tags: ["artemis", "content-performance"])`. A same-day rerun uses `update_artifact`. The per-piece numbers also live in content metrics and metric snapshots, written in step 4.
- **Score.** Against the rubric, routed by conventions section 6. This skill raises no decision of its own. Only when the redraft still scores below the low line does it raise one `answer` decision with the score and the biggest reason.
- **Ends with.** The artifact link, a coverage line (pieces read, channels with numbers, channels without), the score.

## Pitfalls

- Ranking a four-day-old piece against a ninety-day-old one. Mark partial windows and rank them separately.
- Crediting a channel for visits that came through an untagged link.
- Comparing across content types.
- Treating pasted channel numbers as measured ones.
- Recommending a recycle for a piece whose last 28 days are above its first 28.
- Writing a verdict ("top performer") instead of the number and the baseline it beat.

## Related

- `artemis:content-recycle`: acts on the ranked list.
- `artemis:weekly-report`: reads the totals this skill records.
- `artemis:distribution`: where pieces go and with which UTM strings.
- `artemis:content-strategy`: uses the same-type results to choose what to write.
- `artemis:revenue-influence`: carries content through to pipeline.
