# Example: Video summary for a competitor demo

> Match its specificity (every moment timestamped and grounded, quotes verbatim, routing hints with the follow-up skill), not its video, moments or lengths.

One finished `visual` run, filled to `video-summary-template.md`, on an invented video: a 14-minute product demo from Lumen Queue, a competitor of the invented workspace's background-jobs product.

# Summary: Lumen Queue 3.0 walkthrough

https://www.youtube.com/watch?v=xxxxxxxxxxx · 00:14:06 · watched 2026-11-21 · mode: visual

## 1. Metadata

- Channel: Lumen Queue
- Uploaded: 2026-11-19
- Chapters: Setup (00:00), Retries (03:40), Dashboard (07:55), Pricing (12:10)
- Transcript source: YouTube auto-subs, cleaned
- Words: 2,180
- Frames: 1 every 5s (screen share), plus 14 scene changes

## 2. TL;DR

Lumen Queue 3.0 adds per-job retry policies set in the dashboard, a dead-letter view with one-click replay, and a free tier raised to 1 million jobs a month. Setup is shown with their Node SDK in under three minutes; the dashboard replaces their CLI for most of the demo.

## 3. Key moments

- 00:01:12: `npm install @lumen/queue`, then a 6-line worker; the first job runs at 00:02:41.
- 00:03:58: retry policy set per job in the dashboard: max 8 attempts, exponential backoff, no code change.
- 00:08:20: dead-letter view; replay of 40 failed jobs with one click.
- 00:12:25: pricing slide: free to 1M jobs a month, then $0.40 per 10k.

## 4. Action items flagged

- Check our quickstart against their 2:41 to first job [00:02:41]: Quiver task.

## 5. Decisions flagged

- None raised in the video.

## 6. Quotes worth keeping

- "You shouldn't need a deploy to change how a job retries." [00:04:05]
- "Replay is the feature people actually pay for." [00:08:44]

## 7. Open questions

- Does replay keep the original payload or the latest version of the job?
- Is the 1M free tier per account or per project?

Follow-up offered: `competitor-teardown` with this artifact as the source.

Score: 18/20 (9.0/10). Shape: strong on grounding and quotes; the pricing claims need the pricing page to confirm, so routing hints is the dimension to fix first.
