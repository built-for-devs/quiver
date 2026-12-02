---
name: signal-mining
description: "When the person has a question about developers and wants public signals on it: forum threads, GitHub issues, review sites, job posts, answered into research entries. Also use when they say 'what are developers saying about', 'mine hacker news and reddit for', 'look through github issues for', 'what do job posts say about this stack', 'research this market without calls', or the casual 'is anyone actually complaining about this'. For continuous monitoring and reply drafts, see listening. For a transcript you already have, see research-ingest."
metadata:
  artemis-inputs: "question, audience, sources to include, period"
  artemis-reads: "positioning, audience, competitors, voice, hypotheses"
  artemis-pulls: "research, competitors"
  artemis-writes: "artifact, research, task"
  artemis-adapters: "listening (optional), treg (optional)"
  artemis-output-type: "signal-report"
  artemis-public: "false"
  artemis-decision: "none"
---

# Signal mining

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, `coreProblem`, the audience entry (`audiences.<slug>`, else `icpDefinition`), `competitiveLandscape`, `customerLanguage`, `activeHypotheses`.
2. **Lists.** `list_research_entries` for the audience and the question's topic, so a signal that repeats an existing entry is counted once. `list_competitors` for names to search beside the brand.
3. **Memory.** `recall(query: "signal mining", scope: "me")` and `recall(query: "signal mining", scope: "workspace")` when the memory tools exist.
4. **Rubric.** Look up the workspace rubric for `signal-report` (conventions, section 5). When there is none, offer the shipped one in `references/signal-report-rubric.md`.
5. **Seen.** `last_seen("signal-mining")` when the run-state tools exist, so a thread already mined is skipped.
6. **Questions.** Ask only what Quiver doesn't answer: the question to answer, the sources to include or avoid, and the period. Restate the question as one sentence and confirm it. Confirm the audience in one line.

## Method

Load `references/method.md` for the source list, the query patterns and the weighting.

1. **Sharpen the question.** One question that a public post could answer ("what do developers use to replay failed webhooks, and what do they complain about?"). If the question is about opinion of the brand, say so; that is listening, not mining.
2. **Pick sources by where the audience talks.** Match the audience profile to places: forums and aggregators (Hacker News, Reddit), Q and A (Stack Overflow), repositories (GitHub issues and discussions of the competitors and adjacent tools), review sites, job posts (what a company asks for shows what it is building), changelogs and docs of alternatives. Skip a source when the audience is not there and say why.
3. **Collect.** Use the workspace's `listening` adapter for mentions and pain signals when connected. With Treg connected, use it for scraping, web monitoring and review-site pages. Without either, read public pages with the session's own search and fetch tools. Record each item's URL and date. Respect robots.txt and site terms; do not log in, and do not collect personal data beyond the public handle.
4. **Filter.** Keep items that state a first-hand experience (what they did, what happened). Drop questions with no answer, promotion, and posts older than the period. Keep the dropped count.
5. **Extract.** For each kept item: the job or pain, the alternative named, the quoted words, the sentiment and the source type. Quotes verbatim with the URL and the handle's role if stated, never the handle itself in the artifact.
6. **Cluster.** Group by what the developer is trying to do. Count distinct authors, not posts. A cluster needs three or more distinct authors to be reported as a pattern; fewer are `weak signals`.
7. **Weight.** First-hand over second-hand; recent over old; items with replies or reactions confirming the experience over solitary ones. Record the weight rule, not a blended number.
8. **Bias note.** Say which sources skew the sample (review sites skew negative or incentivised; aggregators skew senior and opinionated; job posts show wish lists). Say what the sample cannot tell.
9. **Check hypotheses and context.** Mark `activeHypotheses` as supported, contradicted or silent. A context change is not proposed from public signals alone; the signal report names the research that would confirm it, and `research-ingest` applies the threshold.
10. **File.** `save_research_entry` per pattern, up to five, titled `Signal: <pattern>`, each with quotes and URLs. Research entries have no tags; the title prefix finds it. `create_task` for each question the signals raise that calls for a conversation ("ask three Fastify users whether they replay at all"). `mark_seen("signal-mining", [<item urls>])` after the entries save.

When a step needs an adapter that is missing, stop at that step and name what unlocks it, per conventions section 3.

## Output

- **Deliverable.** Follows `references/signal-report-template.md`, every section in order and within its word range. Match the specificity of `references/example-tern-metrics.md`, not its lengths or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Signal report: <question> <YYYY-MM-DD>", skill_used: "artemis:signal-mining", tags: ["artemis", "signal-mining", "<audience slug>"])`; up to five research entries.
- **Score.** Against the rubric, routed by conventions section 6.
- **Ends with.** No decision. The run ends with the artifact link, the coverage line (sources read, items kept and dropped, Treg or listening connected or not), and the score. When the question yields fewer than three distinct authors across all sources, the run says so in one line and files nothing.

## Pitfalls

- Counting posts, not authors. One angry thread is one voice.
- Reading review sites as the market. They hold the extremes.
- Quoting a handle or a profile in the artifact.
- Treating a job post as what a company has built, not what it wants.
- Answering a question about the brand's reputation with a mining run; that is listening.
- Proposing context from public signals alone.

## Related

- `artemis:listening`: continuous watching and reply drafts.
- `artemis:research-ingest`: file a transcript or a single source.
- `artemis:competitor-teardown`: a hands-on walk of one competitor.
- `artemis:interview-guide`: follow up a signal with conversations.
