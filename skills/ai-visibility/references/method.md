# Method detail

Framework detail for `ai-visibility`. `SKILL.md` has the steps and the judgment calls; this file has the engine calls, the scoring procedure, the formulas and the set rules.

## The prompt set

Stored in Quiver context under `aiVisibility.sets`, changed only through `propose_context_update` after a `yes_with_changes` decision. One set per category. Shape:

```json
{
  "sets": [
    {
      "slug": "mobile-crash-reporting",
      "category": "mobile crash reporting",
      "audience": "mobile-leads",
      "cadence": "weekly",
      "weekday": "monday",
      "brand_terms": ["Crashkite", "crashkite.dev", "Crash Kite"],
      "competitor_terms": ["Crashbeacon", "Faultline"],
      "domains": ["crashkite.dev", "docs.crashkite.dev"],
      "prompts": [
        { "id": "pa-01", "group": "problem_aware", "text": "How do I find out why my React Native app crashes only on some Android phones?" },
        { "id": "cmp-01", "group": "comparison", "text": "Alternatives to Crashbeacon for a small mobile team" },
        { "id": "br-01", "group": "branded", "text": "What does Crashkite do?" }
      ]
    }
  ]
}
```

### Rules for the three groups

| Group | Written from | Must | Must not |
|---|---|---|---|
| `problem_aware` | `coreProblem`, the audience entry, `customerLanguage` | describe the job the way the audience types it to an assistant | contain any brand term or competitor term |
| `comparison` | `list_competitors`, `whyAlternativesFallShort` | name one competitor per prompt, as "alternatives to X" or "X vs <brand>" | name a competitor that is not in the list |
| `branded` | the product name | ask what the brand does, whether it is worth it, how it compares, what it costs | lead the assistant ("why is <brand> the best") |

Mix: about half `problem_aware`, about a third `comparison`, the rest `branded`. Ten prompts is the floor because a rate over fewer answers moves by ten points on one answer. Fifty is the ceiling because each prompt costs one call per engine per run plus one scoring call.

### Cadence

Daily, weekly or monthly from the set's `cadence`; weekly by default, on the same weekday every week so weeks compare. On demand from the plugin at any time; an on-demand run is recorded like a scheduled one.

## Engines

Pick the path in this order and record which one the run took.

1. **Magister** (`magister` adapter connected). Read the set's latest round from Magister (`/v1/projects/{id}/ai-visibility/sets`) instead of running prompts. Map its rows (mentioned, cited, position, sentiment) to the answer fields below; framing evidence is quoted from the stored answer text. Then roll up and record in Quiver the same way.
2. **Treg** (`treg` connector connected). Every prompt runs through Treg's AI-search tools: ChatGPT, Claude, Gemini and Perplexity, each returning the answer with its citations, priced per call from the team's Treg credits or their own registered provider keys. No workspace model keys are needed for the run. In a session, find the current tool for each engine with Treg's `catalog_search`; the agent's adapter ships with the paths written in.
3. **The workspace's model keys.** One engine per key: OpenAI, Anthropic, Google, Perplexity, xAI, Mistral, DeepSeek, through their APIs, with web grounding or search turned on where the API offers it. An engine without a key is skipped and listed in the coverage line.

Microsoft Copilot has no public answer API and no Treg tool, so no path measures it; the report doesn't list it.

### Google AI Overviews and AI Mode

Google has no API for either. Both are Treg catalog entries that route to DataForSEO (`dataforseo.x.serp-google-organic-live-advanced` for AI Overviews, $0.004 per call, and `dataforseo.x.serp-google-ai-mode-live-advanced` for AI Mode, $0.004 per call), and run only when Treg is connected. Without Treg, both are skipped and the report says "Google AI Overviews and AI Mode skipped: Treg not connected."

AI Overviews, one call per prompt:

```bash
curl -s -X POST "https://treg.to/call/dataforseo/serp/google/organic/live/advanced" \
  -H "X-Treg-Token: $TREG_TOKEN" \
  -H "X-Treg-Org: $TREG_ORG" \
  -H "Content-Type: application/json" \
  -d '[{"keyword": "how do I find out why my react native app crashes only on some android phones", "location_code": 2840, "language_code": "en", "device": "desktop", "load_async_ai_overview": true}]' \
  > overview.json

jq '[.tasks[0].result[0].items[]? | select(.type == "ai_overview") | {markdown, references: [(.references // [])[] | {source, domain, url, title}]}]' overview.json
```

An empty array from `jq` means Google showed no overview: record `no_overview`.

AI Mode, same body without the overview flag:

```bash
curl -s -X POST "https://treg.to/call/dataforseo/serp/google/ai_mode/live/advanced" \
  -H "X-Treg-Token: $TREG_TOKEN" \
  -H "X-Treg-Org: $TREG_ORG" \
  -H "Content-Type: application/json" \
  -d '[{"keyword": "how do I find out why my react native app crashes only on some android phones", "location_code": 2840, "language_code": "en"}]' \
  > ai-mode.json
```

The scorer reads `references[]` as the citations for both. `X-Treg-Org` is needed only when the token is a personal sign-in. AI Mode is the listed catalog entry `dataforseo.x.serp-google-ai-mode-live-advanced`, and Google's AI Mode is not available in every country; when the call returns an error, record the engine as failed for the run and continue. No browser scraping for Google.

## Scoring an answer

Every answer gets the fields in `answer-scoring-rubric.md`, scored by the workspace's cheap model with the answer text, the citations, `brand_terms`, `competitor_terms` and `domains` as the only inputs. Then two plain checks in code:

- A case-insensitive text match for each brand term. A hit overrides a scorer `mentioned: no`.
- Each `framing_evidence` must appear verbatim in the answer text. A miss is re-scored once; a second miss sets framing to `neutral` with the evidence "scorer could not quote a sentence" and flags the answer in the coverage line.

### Per-answer visibility

Each dimension's 0/2/4/5 score divided by 5, times its weight:

```
answer_visibility = 40 * mentioned/5 + 30 * cited/5 + 20 * position/5 + 10 * framing/5
```

Worked example. An answer names the brand third of four tools ("in the list", 4), cites `docs.crashkite.dev` (cited, 5), mentioned (5), framing hedged (2):

```
40 * 5/5 + 30 * 5/5 + 20 * 4/5 + 10 * 2/5 = 40 + 30 + 16 + 4 = 90
```

An answer where the brand is absent and not cited scores 0. `no_answer` and `no_overview` have no score and leave the denominator.

## Rollups

Computed per set, per engine, per group, per run, written with `record_visibility_run`.

| Rollup | Formula |
|---|---|
| Visibility score | mean of `answer_visibility` over answered prompts, 0 to 100, one decimal |
| Named in N of M | N = answered prompts with `mentioned` yes, M = answered prompts |
| Share of voice | for each brand in `brand_terms` or `competitor_terms` plus other brands noticed: answers naming it divided by answered prompts across the set |
| Gaps | `problem_aware` prompts with the brand absent and a competitor named, on at least two engines (or on the only engine) |
| Citations | every cited URL, counted by domain and by page, split into ours (`domains`), competitors' (a domain belonging to a name in `competitor_terms`), third party (everything else) |
| Trend | each rollup minus the same rollup in the previous run and in the run four weeks back |

### Gap ranking

1. Engines agreeing (absent and a competitor named), high to low.
2. Competitors named on the prompt across engines, high to low.
3. Prompt id, to keep the order stable between runs.

A gap seen in the previous run and still open is marked `repeat`; a gap that closed (brand now named on that prompt on at least half the engines) is listed under trend as closed.

### Fastest wins

Third-party pages cited on gap prompts whose page text never mentions a brand term. The list carries the page, the prompts that cited it, and how many engines cited it. Earning a mention on one of those pages reaches every assistant that cites it.

## Trend comparisons

Use `get_visibility_history(set, runs: 5)`. The previous run is the most recent before this one; the four-weeks-back run is the one closest to 28 days before this run's start. When the engine lists differ, recompute both comparison scores over the engines common to both runs and say which engines were added or dropped. When there is no earlier run, the trend columns read "first run".

## Metric rows

One row per set and engine, plus one for the set across engines:

```json
[
  { "source": "visibility", "metric": "visibility_score_mobile-crash-reporting", "value": 31.4, "unit": "score", "period": "point", "captured_at": "2026-11-23T09:00:00Z", "run_id": "run_7d41c2" },
  { "source": "visibility", "metric": "visibility_score_mobile-crash-reporting_perplexity", "value": 44.0, "unit": "score", "period": "point", "captured_at": "2026-11-23T09:00:00Z", "run_id": "run_7d41c2" }
]
```

## Cost

A set of thirty prompts on six engines is 180 answers plus 180 cheap scoring calls per run. The runner logs tokens and cost per run, and the workspace's `spend` caps apply. On the Treg path, Treg shows the price per call before it is made, and failed calls are not billed.
