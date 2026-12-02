---
name: ai-visibility
description: "When the person wants to know whether AI assistants (ChatGPT, Claude, Gemini, Perplexity, Google AI Overviews and Google AI Mode) name, cite and recommend the brand, who they name instead, and which pages to publish or fix. Runs the workspace's prompt sets, scores every answer, keeps the history in Quiver and reports gaps as decisions. Also use when they say 'AI visibility', 'are we showing up in ChatGPT', 'share of voice in AI answers', 'write our prompt set', 'who does Perplexity recommend', or the casual 'does chatgpt even know we exist'. For the site checks that decide what assistants can read, see agent-readiness. For page-level AI search advice, see ai-seo."
metadata:
  artemis-inputs: "set, mode (run or write-set), engines (optional), audience"
  artemis-reads: "positioning, audience, messaging, competitors, voice, proof, aiVisibility"
  artemis-pulls: "competitors, visibility-history, calendar, decisions"
  artemis-writes: "artifact, visibility-run, metrics, content, context-proposal, decision"
  artemis-adapters: "ai-visibility, treg (optional), magister (optional)"
  artemis-output-type: "ai-visibility-report, ai-visibility-prompt-set"
  artemis-public: "false"
  artemis-decision: "per-item yes_no"
---

# AI visibility

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

The skill has two modes. `write-set` drafts a prompt set and ends with one `yes_with_changes` decision. `run` (the default) runs an approved set against the engines, scores every answer, records the run in Quiver and saves the report, ending with one `yes_no` decision per gap.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, `productCategory`, `coreProblem`, the audience entry (`audiences.<slug>`, else `icpDefinition`), `messagingPillars`, `keyDifferentiators`, `competitiveLandscape`, `customerLanguage`, `wordsToAvoid`, `proofPoints`, and `aiVisibility`. When `aiVisibility` is absent, say so in one line and switch to `write-set`.
2. **Lists.** `list_competitors` for the names that become `competitor_terms`. `get_visibility_history(set, runs: 5)` for the previous run and the run four weeks back. `get_content_calendar` and `list_decisions(status: "pending")` so a gap that already has a slot or a pending decision is not raised again.
3. **Memory.** `recall(query: "ai visibility run", scope: "me")` and `recall(query: "ai visibility run", scope: "workspace")` when the memory tools exist. Apply how the person wants the run and report handled (which engines to skip, which day to run), never facts about the market.
4. **Rubrics.** Look up the workspace rubric for the mode's output type (conventions, section 5): `ai-visibility-report` for `run`, `ai-visibility-prompt-set` for `write-set`. When there is none, offer the shipped one: `references/ai-visibility-report-rubric.md` for `run`, `references/prompt-set-rubric.md` for `write-set`. The per-answer scoring rubric in `references/answer-scoring-rubric.md` is fixed: every workspace scores answers the same way so runs compare.
5. **Engines.** Check which path is available, in this order: the `magister` adapter (read its rounds instead of running), the `treg` connector (Treg's AI-search tools for ChatGPT, Claude, Gemini and Perplexity; Treg's DataForSEO catalog entries for Google AI Overviews and Google AI Mode), then the workspace's own model keys (OpenAI, Anthropic, Google, Perplexity, xAI, Mistral, DeepSeek). With none of the three, stop: "This step needs an engine: connect Treg, or add a model key for at least one assistant to the workspace, and run again."
6. **Questions.** Ask only what Quiver didn't answer. When context already holds a set, confirm rather than re-ask: "Context has the set `mobile-crash-reporting`, 32 prompts, weekly on Mondays. Run that one?"

## Method

Load `references/method.md` for the engine calls, the scoring procedure, the rollup formulas and the set-writing rules.

### Mode `write-set`

1. **One set per category.** A category is a phrase a buyer would use for the job (`productCategory` is the first candidate). Ask which categories the workspace wants to own only when context names more than one.
2. **Draft 10 to 50 prompts in three groups.** `problem_aware`: the job in the audience's words from `coreProblem` and `customerLanguage`, no product named. `comparison`: alternatives to and "vs" each competitor in `list_competitors`. `branded`: the brand by name ("What does <brand> do?", "Is <brand> worth it?"). Weight the set toward `problem_aware`, about half, because those are the prompts that count for discovery.
3. **Check every problem-aware prompt** for any brand term or competitor term and rewrite the ones that contain one.
4. **Write the match lists.** `brand_terms`: the product name, the company name, the domain, and the spellings an assistant might use. `competitor_terms`: the names from `list_competitors`, nothing invented. `domains`: every domain the workspace owns (site, docs, blog subdomain).
5. **Save and decide.** Save the set as an artifact following `references/prompt-set-template.md` and raise one `yes_with_changes` decision: "Approve the prompt set `<slug>` (<n> prompts) as drafted?" A yes in a session is carried out by calling `get_context` and then `propose_context_update` with the full `aiVisibility` value including the new set; the person approves the proposal in Quiver. A note comes back for a redraft that raises a new decision. In an agent run the key cannot propose context, so the set waits in the artifact for a person to carry out the yes in a session.

### Mode `run`

1. **Spend check.** Count the calls: prompts times engines, plus one scoring call per answer, and estimate the cost in USD from the prices in `references/method.md` (the `ai-visibility` adapter's tables). Read the per-run cap the person set in onboarding: `get_integrations(category: "treg")` `fields.cap_usd_per_run` for a Treg run, `get_integrations(category: "ai-visibility")` `fields.cap_usd_per_run` for a run on the workspace's model keys or a paid Magister check. Call `spend(period: "today")` when the run-state tools exist and stop when the estimate would cross the agent's daily cap, naming the cap.
   - Estimate under the per-run cap: the cap the person set in onboarding is a standing approval (conventions section 10). Run without a decision, and record the estimate, the cap and the actual cost in the run's finding (`run_finished` `summary`) and in the coverage line.
   - Estimate at or over the cap, or no cap set: run nothing. Raise one `yes_no` decision: "Run the set `<slug>` on <engines> for an estimated $<estimate>? The per-run cap is $<cap>." (or "No per-run cap is set." when none is), with the call count and the estimate by engine in the summary and the action `{ "skill": "ai-visibility", "params": { "carry": "paid-run", "set": "<slug>", "engines": ["<engine>"], "estimate_usd": 0.0 } }`, filled in. A yes is carried out by running this mode from step 2 on exactly those engines, with a hard stop at 1.5 times the estimate; then `complete_decision(id, result_url)` with the report link, or `complete_decision(id, error)`. The run ends at that decision: no report, no gap decisions.
   - A run with no paid calls (Magister rounds read with `get_visibility_round`) needs no cap.
2. **Run every prompt on every available engine.** Treg path when Treg is connected; otherwise one engine per model key, with web grounding on where the API offers it. Google AI Overviews and AI Mode run only through Treg's DataForSEO catalog entries (`dataforseo.x.serp-google-organic-live-advanced` and `dataforseo.x.serp-google-ai-mode-live-advanced`); without Treg they are skipped and the report says so. Store the full answer text and every cited URL.
3. **Score every answer** with the workspace's cheap model against `references/answer-scoring-rubric.md`: mentioned, cited, position, framing with one quoted sentence of evidence, competitors named with their positions, sources with domains. A refused or failed answer is `no_answer`. A Google query with no overview is `no_overview`. Both are excluded from every rate, never counted as misses.
4. **Check the scorer.** Re-read every `framing_evidence` against its answer text; a sentence that is not verbatim in the answer is re-scored. Re-check every `mentioned: no` answer for the brand terms with a plain text match, since the model scorer misses lowercase and possessive forms.
5. **Roll up** per set, per engine, per group: visibility score (mentioned 40, cited 30, position 20, framing 10, averaged across answered prompts), named in N of M, share of voice for every brand named, gaps, citations split into ours, competitors' and third party, and the trend against the previous run and the run four weeks back. When the engine list differs between runs, compare only the engines in both and say which ones changed.
6. **Rank the gaps.** A gap is a `problem_aware` prompt where the brand is absent and a competitor is named, on at least two engines (or on the only engine, when one ran). Rank by how many engines agree, then by how many competitors are named. Drop gaps that already have a calendar slot or a pending decision.
7. **Find the fastest wins.** Third-party pages that assistants cited on gap prompts and that never mention the brand. These go in the citations section with the prompt that cited them.
8. **Record.** `record_visibility_run(set, answers[], rollups)` with every answer, including the excluded ones and their reason. `record_metrics` with one row per set and engine (`source: "visibility"`), so the Analytics page draws the score.

When a step needs an adapter that is missing, stop at that step and name what unlocks it, per conventions section 3. Treg unlocks Google AI Overviews and AI Mode, and lets the run reach ChatGPT, Claude, Gemini and Perplexity without model keys.

## Output

- **Deliverable.** `run` follows `references/ai-visibility-report-template.md`: score and trend, by engine, competitors and share of voice, gaps, citations, in that order. `write-set` follows `references/prompt-set-template.md`. Match the specificity of `references/example-crashkite.md` (report) and `references/example-crashkite-prompt-set.md` (prompt set), not their numbers or engine mix.
- **Becomes.** One artifact per run, each with its own output type so Quiver checks it against its own template. A `run` report: `save_artifact(type: "seo", title: "AI visibility: <set> <YYYY-MM-DD>", output_type: "ai-visibility-report", skill_used: "artemis:ai-visibility", tags: ["artemis", "ai-visibility", "<audience slug>"])`. A `write-set` prompt set draft: `save_artifact(type: "seo", title: "AI visibility prompt set: <set> <YYYY-MM-DD>", output_type: "ai-visibility-prompt-set", skill_used: "artemis:ai-visibility", tags: ["artemis", "ai-visibility", "<audience slug>"])`. The run data goes to `record_visibility_run` and `record_metrics`; `weekly-report` and `daily-review` read the score and trend from there.
- **Unattended runs (conventions 11a).** Never end on questions. In `write-set`, take the category the request names (else `productCategory`), state it as an assumption, draft and tag every prompt, save the set and end with the `yes_with_changes` decision. In `run`, run the engines that are available, name every skipped engine in the coverage line, and end with the gap decisions.
- **Score.** Each mode against its own rubric, routed by conventions section 6. When the workspace has no rubric for the mode's output type, score against the shipped one and say so in the score line: `references/ai-visibility-report-rubric.md` for a `run` report, `references/prompt-set-rubric.md` for a `write-set` prompt set. A report below the `low` line is redrafted once against the lowest dimensions from the recorded run, never by re-running the engines. A prompt set below the `low` line is redrafted once against its lowest dimensions and rescored before the approval is raised; the `yes_with_changes` decision carries the rescore, as `<n>/10`, whatever it is.
- **Ends with.** `run` over the per-run cap, or with no cap set: the one spend `yes_no` from step 1, nothing else. `run`: one `yes_no` decision per gap: "Draft a page for '<prompt>'?", recommend yes, evidence "absent on 5 of 6 engines, <competitor> named on all 6", with the action `{ "skill": "ai-visibility", "params": { "carry": "calendar-slot", "set": "<slug>", "prompt_id": "<id>" } }`. A yes is carried out by `save_content(content_type: "blog_post", title: <the prompt>, body: <a brief: the prompt, the competitors named, the pages cited, the proof points that answer it>, tags: ["artemis", "ai-visibility", "<set slug>"])`, which saves a draft as the calendar slot, then `complete_decision(id, result_url)` with the content link, or `complete_decision(id, error)`. No gaps means no decisions. `write-set`: one `yes_with_changes` decision on the set.

## Pitfalls

- Counting `no_answer` or `no_overview` as a miss. Google shows no overview for most queries; absence is not a loss.
- Putting the brand name in a problem-aware prompt. It turns a discovery prompt into a branded one and inflates the score.
- Comparing two runs that used different engines without saying so.
- Paraphrasing the framing evidence. It must be a sentence copied from the answer.
- Treating a cited page as a mention. `cited` is about the workspace's domains in the citations; `mentioned` is about brand terms in the text.
- Writing competitor names into `competitor_terms` that are not in `list_competitors`. Other brands the scorer notices go in their own list.
- Raising a gap that already has a pending decision or a calendar slot.
- Starting a paid run whose estimate is at or over `cap_usd_per_run`, or with no cap set, without a decision answered yes.
- Re-running the engines to fix a low-scoring report. The report is redrafted from the recorded run.

## Related

- `artemis:agent-readiness`: the twenty-check AEO audit of what assistants can read on the site; check 12 uses this skill's problem-aware prompts.
- `artemis:ai-seo`: page-level advice for getting cited.
- `artemis:content-draft`: drafts the page a gap decision put on the calendar.
- `artemis:listening`: reads the threads assistants cited in the latest run.
- `artemis:weekly-report` and `artemis:daily-review`: read the score and trend.
- `artemis:marketing-audit`: uses the latest run as its AI visibility channel score.
