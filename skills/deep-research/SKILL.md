---
name: deep-research
description: "When the person wants multi-source, multi-step research on a topic: competitor research before a sales call, market research for a new business idea, positioning angles, due diligence on a partnership or podcast guest, a tech decision (which database, which auth), or any 'I need to actually understand X'. Plans the sources, runs discovery passes, checks for contradictions and gaps, and returns a cited brief saved to Quiver. Also use when they say 'research X', 'investigate X', 'do a deep dive on X', 'look into X', 'what's actually happening with X', 'due diligence on X', 'validate this market', or the casual 'can you dig into this for me'. Differs from a one-shot search: this is multi-pass with verification. For public developer signals filed as research entries, see signal-mining. For one transcript or document, see research-ingest."
metadata:
  version: "0.2.0"
  artemis-inputs: "question, decision it informs (optional), sources to prioritize or avoid (optional)"
  artemis-reads: "positioning, audience, competitors, hypotheses"
  artemis-pulls: "research, competitors, artifacts"
  artemis-writes: "artifact, research, context-proposal"
  artemis-adapters: "browser (optional), listening (optional), treg (optional)"
  artemis-output-type: "research-brief"
  artemis-public: "false"
  artemis-decision: "none"
  artemis-source: "coreyhaines31/makerskills skills/deep-research @1868b81"
  artemis-license: "MIT"
---

# /deep-research — Multi-source research with archive

> Vendored from [coreyhaines31/makerskills](https://github.com/coreyhaines31/makerskills) (`skills/deep-research`, MIT, Corey Haines). Intake and output rewritten for Quiver; method kept as published.

Load `artemis:conventions` first.

Plans, executes, and synthesizes research from multiple sources. Archives the output so the corpus compounds.

## Intake

Where this skill's method mentions memory under `~/.claude/memory/`, Notion, `/last30days`, `agent-browser` or the archive under `~/.config/makerskills/deep-research/archive/`, use the Quiver and adapter equivalents below. Never read or write a local file.

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, `productCategory`, `coreProblem`, the audience entry (`audiences.<slug>`, else `icpDefinition`), `competitiveLandscape`, `whyAlternativesFallShort`, `activeHypotheses`. These frame the question; they are never cited as findings about the outside world.
2. **Lists.** `list_research_entries` and `list_competitors` for what the workspace already knows on the topic, and `list_artifacts` for earlier research briefs (type `other`, tagged `deep-research`). These replace the "Memory" and "Research archive" rows of the source menu in Step 2. An earlier brief on the same question is read first, and the new brief says what changed.
3. **Memory.** `recall(query: <the question>, scope: "me")` and `recall(query: <the question>, scope: "workspace")` when the memory tools exist. Apply what comes back to how the research is run (sources the person distrusts, length), never as a finding.
4. **Rubric.** Look up the workspace rubric for `research-brief` (conventions, section 5). When there is none, offer the shipped one in `references/research-brief-rubric.md`.
5. **Adapters.** The source menu maps to: web search and fetch from the session's own tools; the `browser` adapter (optional) for auth-walled or JavaScript-heavy pages in place of `agent-browser`; the `listening` adapter or `treg` (both optional) for recent Reddit, X, YouTube and Hacker News talk in place of `/last30days`. Notion is read only when the session has a Notion connector. A missing optional source is named in the brief's Sources section, never guessed around.
6. **Questions.** Ask only what Quiver and the message did not answer, per Step 1 below. Confirm in one line when context already names the decision ("Context lists Bolt Runners as the main competitor. Researching them for the pricing call?").

## Step 1 — Frame the question

Restate the research question in one tight sentence. If ambiguous, ask the user:
- What's the decision this research will inform?
- What's the minimum useful answer? (Saves over-researching.)
- Any sources to prioritize or avoid?

Output: `**Research question:** <one sentence>`

## Step 2 — Plan the sources

Pick from this menu based on the question type. Note which sources you'll hit and why.

| Source | When to use | Tool |
|---|---|---|
| Web search (Google) | Authoritative articles, docs, official statements | `WebSearch` |
| `/last30days` | What people are *actually saying* right now — Reddit, X, YouTube, HN, web recency | `Skill({skill: "last30days", args: "<topic>"})` |
| Specific URLs | When the user hands over starting URLs | `WebFetch` |
| Browsable pages (auth-walled, JS-heavy) | Pricing pages, product tours, profiles | `agent-browser` via the `compound-engineering:agent-browser` skill |
| Memory | Prior research / decisions / context the user already captured | grep `~/.claude/memory/` |
| Notion | If the topic touches a known Notion workspace | Direct Notion API (key in `$NOTION_API_KEY`, see `reference_notion_api.md`) |
| Research archive | Prior `/deep-research` runs that touched this topic | grep `${MAKERSKILLS_CONFIG:-$HOME/.config/makerskills}/deep-research/archive/` |

Run discovery passes **in parallel** where possible. Sequential only when one source needs another's output (e.g., agent-browser a URL discovered by WebSearch).

## Step 3 — Execute discovery

Run each chosen source. For each result, capture:
- The source (URL or system)
- 1–3 sentence summary of what was said
- Date / recency
- Confidence in the source (high/medium/low)

Don't synthesize yet — just collect.

## Step 4 — Synthesize

1. **Group findings** by theme or sub-question
2. **Contradiction check** — flag anywhere sources disagree. Don't average them; surface the disagreement.
3. **Confidence**: high (multiple independent sources agree), medium (one strong source or several weak), low (single anecdote or speculation)
4. **Gaps**: what would change the answer? What's NOT in the corpus?

## Step 5 — Output the brief

Use this template:

```markdown
# Research: <question>

**Date:** <YYYY-MM-DD>
**Decision this informs:** <one line>
**Confidence overall:** high / medium / low

## TL;DR
<2–4 sentences with the answer>

## Key findings

### 1. <Finding>
<2–4 sentences>. Sources: [1], [3], [5]

### 2. <Finding>
...

## Contradictions / uncertainty
- <where sources disagree, with each side cited>

## Gaps
- <what's missing from the corpus>
- <what to research next to close the gap>

## Recommended next steps
1. <action>
2. <action>

## Sources
[1] <Title> — <URL or system> (<date>) — <confidence>
[2] ...
```

## Output

- **Deliverable.** Follows `references/research-brief-template.md`, which is the brief from Step 5 with each section specified. Match the specificity of `references/example-quarry-ledger.md`, not its topic, sources or lengths.
- **Becomes.** One artifact in place of the archive file and `INDEX.md`: `save_artifact(type: "other", title: "Research: <question slug> <YYYY-MM-DD>", skill_used: "artemis:deep-research", tags: ["artemis", "deep-research", "<topic slug>"])`. The tags are what make past briefs searchable with `list_artifacts`. A same-day rerun on the same question is `update_artifact`.
- **Research entries.** A finding about the workspace's own audience, market or competitors with high confidence also goes to `save_research_entry` (`source_type: "other"`, `raw_notes` with the finding, its sources and dates), so it feeds the other skills. Tech-decision or due-diligence findings stay in the artifact only.
- **Context proposals.** When a high-confidence finding contradicts or adds to context (a competitor's pricing changed, a new alternative the audience uses), call `propose_context_update` with the evidence, per conventions section 2. Never write context directly.
- **Score.** Against the `research-brief` rubric, routed by conventions section 6. A claim with no source pointer, or a contradiction averaged away instead of surfaced, is an automatic low. When the score falls between the lines, the run raises one `yes_with_changes` decision on the brief.
- **Ends with.** The artifact link, the coverage line (sources run, sources skipped and why), the score. No decision otherwise: the brief informs a decision the person or another skill makes. The recommended next steps name the skill that acts on them (`artemis:decide`, `artemis:positioning-memo`, `artemis:battlecards`, `artemis:decide`).

## Notes on quality

- **Always cite.** Every claim in the brief needs a source pointer.
- **Recency matters** — note dates on each source. For fast-moving topics (AI, startups), de-weight sources >12 months old.
- **Don't trust a single source** for high-stakes claims. Re-search until you have at least 2 independent corroborations or surface the uncertainty.
- **No padding.** If the answer is one paragraph, return one paragraph. The template is a maximum, not a minimum.

## Related

- `artemis:decide`: when the research feeds a decision; the brief answers its evidence questions.
- `artemis:signal-mining`: public developer signals filed as research entries.
- `artemis:research-ingest`: one transcript, document or recording into a research entry.
- `artemis:competitor-teardown`: a hands-on, scored walk of one competitor.
- `artemis:decide`: turning the brief into a call.
