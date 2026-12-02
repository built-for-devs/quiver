---
name: ai-visibility-artemis
description: "Adapter: Artemis's own AI visibility runner for the ai-visibility interface. Load when an Artemis skill needs to run a prompt set against AI assistants, score an answer, or read run history and the workspace's integrations config names artemis. It reads the set from Quiver context, asks the engines through Treg or the workspace's own model keys, scores each answer, and records the run in Quiver. Not for direct use."
metadata:
  artemis-adapter-category: "ai-visibility"
  artemis-adapter-tool: "artemis"
  artemis-adapter-operations: "run_prompt_set, score_answer, read_history"
  artemis-adapter-connector: "Quiver tools get_context, record_visibility_run and get_visibility_history; Treg (https://treg.to/call/) for AI-search tools and DataForSEO Google paths; or the workspace's own model APIs (OpenAI, Anthropic, Gemini, Perplexity, xAI) with web grounding"
---

# Artemis adapter for ai-visibility

Load `artemis:conventions` first. A core skill calls this adapter; a person never runs it directly.

## Interface

Every adapter in the `ai-visibility` category implements the same operations with the same inputs and outputs, so a core skill never knows which tool is behind it.

| Operation | Inputs | Returns |
|---|---|---|
| `run_prompt_set` | `set` (name of a set in context `aiVisibility.sets`), `engines` (optional list; default every engine reachable), `prompts` (optional subset) | `{ run_id, path, engines_run, engines_skipped: [ { engine, reason } ], prompts_run, prompts_answered, score, rollups }` |
| `score_answer` | `prompt`, `engine`, `answer_text`, `citations` (list of URLs), `brand_terms`, `competitor_terms`, `workspace_domains`, `run_id` (optional) | `{ mentioned, cited, position, framing, framing_evidence, competitors_named, sources }` |
| `read_history` | `set`, `runs` (how many recent runs, default 5) | `{ runs: [ { run_id, started_at, engines, score, named_in, share_of_voice, gaps } ] }`, newest first |

`position` is `first`, `in_list`, `last` or `absent`. `framing` is `recommended`, `neutral`, `hedged`, `negative` or `none` (when not mentioned). A refused or failed answer is `no_answer`; a Google engine with no overview is `no_overview`; both are excluded from rates.

This adapter's definitions of the fields the interface leaves open:

- `path` is `treg`, `model_keys` or `mixed`, by how the engines in `engines_run` were reached.
- `prompts_run` counts prompts sent to at least one engine. `prompts_answered` counts prompts with at least one answered (scored) answer.
- `competitors_named` is a list of `{ name, position, listed }`. `listed` is true for a name in `competitor_terms`, false for another brand the scorer noticed.
- `sources` is a list of `{ url, domain }`.
- An answer that is `no_answer` or `no_overview` returns `position: "no_answer"` or `"no_overview"`, the same value in `framing`, and `null` in `mentioned` and `cited`. Callers skip those rows in every rate.
- `read_history` returns `named_in` as `{ overall: { n, m }, by_engine, by_group }`, `share_of_voice` as an object of brand name to share (0 to 1), and `gaps` as a list, all as recorded.

## Field mapping

The mapping between the interface's fields and this tool's fields lives in Quiver, in the workspace's integrations config under `integrations.ai-visibility.artemis`, filled in by `/artemis:onboarding`. Read it before the first call. Never hard-code a workspace's field names here.

Keys this adapter reads:

- `path`: `auto` (default), `treg` or `model_keys`. `auto` sends each engine through Treg when a Treg token is present, and through the engine maker's API when a key is present for it.
- `country`: ISO 3166-1 alpha-2 code the engines search from. Default `US`.
- `location_code` and `language_code`: DataForSEO values for the Google engines. Defaults `2840` and `en`.
- `engines`: a map of engine name (`chatgpt`, `claude`, `gemini`, `perplexity`, `google_ai_overview`, `google_ai_mode`, `openai`, `grok`) to `{ via, treg_tool, model, key_env, enabled }`. `via` is `treg` or `api`. `treg_tool` overrides the Treg tool id in the tables below. `model` is the model id for the API path. `key_env` names the environment variable holding the engine's key. `enabled` defaults to true.
- `scorer`: `{ provider, model, key_env }` for the scoring model. Default: the agent config's `models.judge` with its key.
- `prices`: for the API path, `{ "<model>": { input_per_mtok_usd, output_per_mtok_usd, per_1000_searches_usd } }`. The adapter multiplies these by the usage each API returns; no API in the list returns a cost for the call except Perplexity (`usage.cost.total_cost`).
- `treg`: `{ token_env, org_env }`. Defaults `TREG_TOKEN` and `TREG_ORG`.
- `concurrency`: calls in flight at once. Default 4.

The run's cadence, weekday and audience stay on the set in context, not here.

When the mapping is missing, stop and say: "The AI visibility runner is connected but not mapped. Run `/artemis:onboarding` to map its fields."

## Reading a set

`get_context`, then read `aiVisibility.sets`. A set is the entry whose `slug` equals `set`. The fields used:

- `brand_terms`, `competitor_terms`, `domains` (the workspace's own domains, passed to `score_answer` as `workspace_domains`).
- `prompts`: a list of `{ id, group, text }`, `group` one of `problem_aware`, `comparison`, `branded`.

When `aiVisibility` is absent, or no set has that slug, stop and say: "Context has no prompt set named `<set>`. Run `/artemis:ai-visibility` in write-set mode." When `prompts` is given, keep only the entries whose `id` is listed; an id with no match is reported and skipped. When the set has no `brand_terms`, stop: the scorer has nothing to match.

## Auth

- Treg: header `X-Treg-Token: $TREG_TOKEN`, plus `X-Treg-Org: $TREG_ORG` when the token is a personal sign-in. Treg removes the token before the provider sees the request and bills the team's credits or the provider key the team registered. Docs: https://treg.to/skill.md
- OpenAI: `Authorization: Bearer $OPENAI_API_KEY`. Anthropic: `x-api-key: $ANTHROPIC_API_KEY`, `anthropic-version: 2026-10-21`. Gemini: `x-goog-api-key: $GEMINI_API_KEY`, `Api-Revision: 2026-05-20`. Perplexity: `Authorization: Bearer $PERPLEXITY_API_KEY`. xAI: `Authorization: Bearer $XAI_API_KEY`. The variable names are defaults; `engines.<name>.key_env` overrides each.
- Quiver: the connector's own key. The adapter holds no Quiver credential.

## Run procedure

`run_prompt_set` follows these steps in order.

1. **Read the set** (above) and the mapping.
2. **Pick engines.** Start from `engines` if given, else every enabled engine in the mapping. An engine is reachable on the Treg path when a Treg token is present and a verified Treg tool exists for it (table below); on the API path when its key variable is set. `path: auto` prefers Treg. An unreachable engine goes to `engines_skipped` with one reason: `treg_not_connected`, `no_key`, `no_verified_tool`, or `disabled`. The Google engines have only the Treg path; without Treg they are skipped with `treg_not_connected`. With no reachable engine, stop: "This step needs an engine: connect Treg, or add a model key for at least one assistant, and run again."
3. **Check spend.** Calls are prompts times engines, plus one scoring call per answer. Estimate the cost from the Treg prices in the tables below and the `prices` map. Read the caps from the agent config (`models.spend.perJobUsd` and `perDayUsd`) and call `spend(period: "today")` when the run-state tools exist. Stop before the first call when the estimate would pass a cap, and name the cap. The per-run cap the person set in onboarding (`cap_usd_per_run` in the `treg` or `ai-visibility` integrations entry) is checked by the calling skill, which raises a `yes_no` decision with the estimate before calling this operation when the estimate is at or over it. Send `X-Treg-Route-Max-Cost` (USD) on each Treg call, set to twice that tool's listed price. While running, keep a running total; when it reaches `perJobUsd`, stop sending calls and record every unsent prompt and engine pair as `no_answer` with reason `spend_cap`.
4. **Ask every prompt on every engine** (Calls, below), `concurrency` at a time. Retry a failed call at most twice, then classify it `no_answer` with the failure as the reason. Send `Idempotency-Key: <slug>:<YYYY-MM-DD>:<prompt id>:<engine>` on Treg calls so a repeat after a timeout is not billed twice.
5. **Classify** each result: `no_answer` (error after retries, empty text, an `answer_kind` of `refusal`, or an engine-level error body), `no_overview` (a Google engine with no overview item), or `answered`. Store the full answer text and every cited URL for each.
6. **Score** every answered answer with `score_answer`, using the set's `brand_terms`, `competitor_terms` and `domains`.
7. **Roll up** (below).
8. **Trend.** `get_visibility_history(set, runs: 10)`. The previous run is the most recent one; the four-weeks-back run is the one whose `started_at` is closest to 28 days before this run's start. When the engine lists differ, recompute both comparison scores over the engines common to both runs and list the added and dropped engines under `rollups.trend.engine_changes`. With no earlier run, `trend` is `null`.
9. **Record.** `record_visibility_run(set, answers[], rollups)` with every answer, the excluded ones included. Return the run id the tool gives as `run_id`.

The run writes nothing else and contacts no one. Quiver `record_visibility_run` is the only write.

## Visibility score

Each answered answer gets a visibility from 0 to 100, defined by this adapter:

```
answer_visibility = 40 * mentioned + 30 * cited + 20 * position_factor + 10 * framing_factor
```

| Term | Values |
|---|---|
| `mentioned`, `cited` | 1 when true, 0 when false |
| `position_factor` | `first` 1, `in_list` 0.5, `last` 0.25, `absent` 0 |
| `framing_factor` | `recommended` 1, `neutral` 0.5, `hedged` 0.25, `negative` 0, `none` 0 |

Example: named second of four brands (`in_list` 0.5), a workspace page cited (1), mentioned (1), framed `hedged` (0.25): `40 + 30 + 10 + 2.5 = 82.5`. An answer that does not name the brand and cites no workspace page is 0. `no_answer` and `no_overview` have no visibility and leave every denominator.

The set's score is the mean of `answer_visibility` over answered answers, one decimal. The same mean over one engine's answers is that engine's score, and over one group's answers is that group's.

## Rollups

Computed per set, per engine and per group, from answered answers only, and passed as `rollups`:

| Key | Content |
|---|---|
| `score` | `{ set, by_engine, by_group }`, each as above |
| `named_in` | `{ overall: { n, m }, by_engine: { <engine>: { n, m } }, by_group: { <group>: { n, m } } }`. `n` is answered answers with `mentioned` true, `m` is answered answers. |
| `share_of_voice` | Brand name to answers naming it divided by answered answers across the set. The workspace brand is keyed by its first `brand_terms` entry. A `competitor_terms` entry is keyed by that term. Other brands are keyed by the name as the scorer wrote it, lowercased. |
| `gaps` | `problem_aware` prompts where the brand is absent and a competitor is named, on at least two engines (on the only engine when one answered). Each: `{ prompt_id, prompt, engines_absent, competitors_named, engines_agree }`. Ranked by `engines_agree`, then by the number of competitors named, then by prompt id. |
| `citations` | `{ ours, competitors, third_party }`, each a list of `{ domain, url, count, engines }` ranked by `count`. A host is `ours` when it equals or ends with `.` plus a `domains` entry. It is `competitors` when its second-level label, lowercased with non-alphanumerics removed, equals a `competitor_terms` entry normalized the same way. Everything else is `third_party`. `fastest_wins` lists third-party pages cited on a gap prompt whose cited URL is not on a workspace domain and whose answer never names the brand. |
| `trend` | For the set score and each engine score and `named_in.overall`: the change against the previous run and against the run four weeks back, plus `engine_changes`. |
| `run` | `{ path, engines_run, engines_skipped, prompts_run, prompts_answered, tokens_in, tokens_out, searches, cost_usd, cost_by_engine, scoring_tokens_in, scoring_tokens_out, scoring_cost_usd, caps: { perJobUsd, perDayUsd } }` |

`cost_usd` adds the Treg charge per call (`X-Treg-Cost-Micro` divided by 1,000,000), the DataForSEO `cost` field where Treg passes it, the API-path cost from `prices` and the usage each API returns, and the scoring calls' cost. The run's tokens and cost sit in `rollups.run` so the agent can log them with the run.

## Calls

### `run_prompt_set`

Each prompt goes to each engine once. The tables give, per engine and path, the call, how the answer text and citations are read, and the doc page checked. An engine named in the mapping with no verified call is skipped with `no_verified_tool`.

#### Treg path

`POST https://treg.to/call/<id or provider path>`, headers `X-Treg-Token`, optional `X-Treg-Org`, `X-Treg-Route-Max-Cost`, `Idempotency-Key`, `Content-Type: application/json`. The body is the provider's own body, sent unchanged. The id and its price per call are listed on https://treg.to/catalog/ai-search; Treg's public pages list ids and prices, not parameters, so the bodies below come from each provider's docs. Treg returns `X-Treg-Cost-Micro` (micro-USD charged) and `X-Treg-Call-Id`.

| Engine | Treg id or path | Body | Answer text | Citations |
|---|---|---|---|---|
| `chatgpt` | `cloro.ai-search.chatgpt.scrape` ($0.0028 per success) | `{ "prompt": <text>, "country": <country> }` | `result.text` | `result.sources[].url` |
| `gemini` | `cloro.ai-search.gemini.scrape` ($0.0024 per success) | `{ "prompt": <text>, "country": <country> }` | `result.text` | `result.sources[].url`; an empty `sources` list means no citations, not an error |
| `claude` | `dataforseo.x.ai-optimization-claude-llm-responses-live` ($0.0245 and up per call) | `[ { "user_prompt": <text>, "model_name": <model>, "web_search": true, "force_web_search": true, "web_search_country_iso_code": <country> } ]` | `tasks[0].result[0].items[]` of `type: "message"`, each `sections[].text`, joined in order | `annotations[].url` across those sections, deduplicated; `search_results[].url` when `annotations` is null or empty |
| `perplexity` | `dataforseo.x.ai-optimization-perplexity-llm-responses-live` ($0.00586 per call) | `[ { "user_prompt": <text>, "model_name": "sonar", "web_search_country_iso_code": <country> } ]` | as `claude` | as `claude` |
| `google_ai_overview` | `dataforseo.x.serp-google-organic-live-advanced` (provider path `dataforseo/serp/google/organic/live/advanced`, $0.004 per call) | `[ { "keyword": <text>, "location_code": <location_code>, "language_code": <language_code>, "device": "desktop", "load_async_ai_overview": true } ]` | the `markdown` of the first item in `tasks[0].result[0].items[]` with `type: "ai_overview"` | `references[].url` of that item and of each `ai_overview_element` in its `items[]`, deduplicated |
| `google_ai_mode` | `dataforseo.x.serp-google-ai-mode-live-advanced` (provider path `dataforseo/serp/google/ai_mode/live/advanced`, $0.004 per call) | `[ { "keyword": <text>, "location_code": <location_code>, "language_code": <language_code>, "device": "desktop" } ]` | the `markdown` of the first item with `type: "ai_overview"` | `references[].url`, as above |

Rules that apply to every row:

- The DataForSEO bodies are arrays of exactly one task. A response is usable when `status_code` is `20000` at the top and on `tasks[0]`; any other code is a failed call. `tasks[0].cost` is the provider's cost.
- DataForSEO caps `user_prompt` at 500 characters. A longer prompt on `claude` or `perplexity` is skipped for that engine with the reason `prompt_too_long`, recorded as `no_answer`. `keyword` allows 700 characters.
- `google_ai_overview` and `google_ai_mode`: no item of `type: "ai_overview"` means Google showed none, recorded as `no_overview`. `load_async_ai_overview: true` costs $0.002 more per request, refunded by DataForSEO when the element is absent. Check Google's list of countries where AI Mode is available before setting `location_code`.
- `claude`, `perplexity`: `model_name` is the mapping's `model`. DataForSEO publishes the model list at its Models endpoint for each engine, for example `GET https://api.dataforseo.com/v3/ai_optimization/perplexity/llm_responses/models`. `force_web_search` is not supported by reasoning models; leave it out for them.
- A Treg refusal (status 402, 403, 404, 409, 429 or 5xx with `X-Treg-Error: 1`) is a failed call; Errors lists the actions.
- A Treg body that holds neither the fields in the table nor an `output`, `raw` and `_treg` envelope is recorded `no_answer` with reason `unrecognized_response`.

Docs: https://treg.to/catalog/ai-search, https://treg.to/skill.md, https://cloro.dev/docs/api-reference/endpoint/monitor-chatgpt, https://cloro.dev/docs/api-reference/endpoint/monitor-gemini, https://cloro.dev/docs/guides/making-requests/sync, https://docs.dataforseo.com/v3/ai_optimization/claude/llm_responses/live/, https://docs.dataforseo.com/v3/ai_optimization/perplexity/llm_responses/live/, https://docs.dataforseo.com/v3/serp/google/organic/live/advanced/, https://docs.dataforseo.com/v3/serp/google/ai_mode/live/advanced/

No verified endpoint: a Treg tool for Grok. Microsoft Copilot has no public answer API and no Treg tool, so no path measures it and the adapter does not accept it as an engine. No verified endpoint: the request parameters and the `output` shape of the routed ids `treg.ai-search.chatgpt.scrape` and `treg.ai-search.gemini.scrape`; the adapter uses the cloro ids above, and `engines.<name>.treg_tool` can point at a routed id once its parameters are read with the `treg` adapter's `catalog_get`. No verified endpoint: whether Treg passes the cloro and DataForSEO catalog ids' bodies and responses through unchanged; the `unrecognized_response` rule covers a different shape. The DataForSEO ids and provider paths are called with the DataForSEO bodies above, following Treg's documented rule that a provider's parameters are sent verbatim.

#### Model-key path

One call per prompt, with web search on. Each row reads the answer text and the citations the API attaches to the answer. When an API returns a separate list of consulted sources and no citations on the answer, that list is the citations.

| Engine | Call | Answer text | Citations | Usage |
|---|---|---|---|---|
| `openai` and `chatgpt` | `POST https://api.openai.com/v1/responses`, body `{ "model": <model>, "tools": [ { "type": "web_search", "user_location": { "type": "approximate", "country": <country> } } ], "tool_choice": "required", "input": <text> }` | `output[]` items of `type: "message"`, each `content[]` block of `type: "output_text"`, `text` | `annotations[]` of `type: "url_citation"`, `url` | `usage.input_tokens`, `usage.output_tokens`; one search fee per `web_search_call` item |
| `claude` | `POST https://api.anthropic.com/v1/messages`, body `{ "model": <model>, "max_tokens": 4096, "messages": [ { "role": "user", "content": <text> } ], "tools": [ { "type": "web_search_20250305", "name": "web_search", "max_uses": 5, "user_location": { "type": "approximate", "country": <country> } } ] }` | `content[]` blocks of `type: "text"`, `text`, joined in order | `citations[]` of `type: "web_search_result_location"` on those blocks, `url`; the `url` of each `web_search_result` in `web_search_tool_result` blocks when no block has a citation | `usage.input_tokens`, `usage.output_tokens`, `usage.server_tool_use.web_search_requests` |
| `gemini` | `POST https://generativelanguage.googleapis.com/v1beta/interactions`, body `{ "model": <model>, "input": <text>, "tools": [ { "type": "google_search" } ] }` | `steps[]` of `type: "model_output"`, each `content[]` block of `type: "text"`, `text` | `annotations[]` of `type: "url_citation"`, `url` | `usage.total_input_tokens`, `usage.total_output_tokens`; search queries are billed per query by Google |
| `perplexity` | `POST https://api.perplexity.ai/v1/agent`, body `{ "model": <model>, "input": <text>, "tools": [ { "type": "web_search", "user_location": { "country": <country> } } ] }` | `output[]` items of `type: "message"`, each `content[]` block of `type: "output_text"`, `text` | `output[]` items of `type: "search_results"`, each `results[].url` (the docs name these the source of truth for citations) | `usage.cost.total_cost` (USD), `usage.input_tokens`, `usage.output_tokens` |
| `grok` | `POST https://api.x.ai/v1/responses`, body `{ "model": <model>, "input": [ { "role": "user", "content": <text> } ], "tools": [ { "type": "web_search", "user_location": { "type": "approximate", "country": <country> } } ] }` | `output_text` blocks, `text` | `annotations[]` of `type: "url_citation"`, `url`; the top-level `citations` list (every source the tool met) when no annotation is present | no field verified |

Notes per engine:

- OpenAI: `tool_choice: "required"` forces a search; the default `auto` lets the model skip it. The web search context window is capped at 128k tokens. Docs: https://developers.openai.com/api/docs/guides/tools-web-search, https://developers.openai.com/api/reference/resources/responses/methods/create
- Anthropic: an error inside a search arrives with status 200 as a `web_search_tool_result` whose `content` is `{ "type": "web_search_tool_result_error", "error_code": <code> }`. A search that matches nothing returns an empty `content` list. The error codes are `too_many_requests`, `invalid_tool_input`, `max_uses_exceeded`, `query_too_long`, `request_too_large` and `unavailable`. Web search is $10 per 1,000 searches plus tokens. Docs: https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool
- Gemini: Gemini 3 and newer bill per search query ($14 per 1,000 after 5,000 free a month, shared across those models). The model id is the mapping's `model`. Docs: https://aistudio.google.com/docs/google-search, https://ai.google.dev/api/interactions-api-v1
- Perplexity: web search is opt-in on the Agent API, so the `web_search` tool is always sent. `search_type` `web` is $2.50 per 1,000 invocations. The older Sonar Chat Completions endpoint is not used. The Agent API's `annotations` arrays are empty in the documented examples; the answer text may carry markers such as `[web:1]`, and the adapter leaves them in the stored text. Docs: https://docs.perplexity.ai/docs/agent-api/tools/web-search.md, https://docs.perplexity.ai/docs/agent-api/quickstart.md
- xAI: inline citations are on by default on the Responses API; an `annotations` entry's `title` is the visible citation number, not the page title. The top-level `citations` list can hold URLs the answer does not cite. Docs: https://docs.x.ai/developers/tools/web-search.md, https://docs.x.ai/developers/tools/citations.md
- Engine names map to the maker's API for the model-key path: `chatgpt` and `openai` call OpenAI, `claude` calls Anthropic, `gemini` calls Gemini, `perplexity` calls Perplexity, `grok` calls xAI. The record's `engine` field keeps the engine name the caller used, and `rollups.run` notes `via: "api"` for each. The Google engines have no model-key path: Google offers no API for AI Overviews or AI Mode in the docs checked.

No verified endpoint: token or cost fields in the xAI response, and the shape of OpenAI's `web_search_call.action.sources` (the adapter does not request it). No verified endpoint: Mistral and DeepSeek web-grounded calls; neither is in the engine map.

### `score_answer`

One call to the scoring model per answer, plus code checks. The exact prompt, the JSON schema of its reply, the checks and a worked example are in `references/scoring-prompt.md`.

1. If `answer_text` is empty, return the `no_answer` form (see Interface). Do not call the model.
2. Call the scoring model. Default `POST https://api.anthropic.com/v1/messages` with headers `x-api-key: $ANTHROPIC_API_KEY`, `anthropic-version: 2026-10-21`, `Content-Type: application/json`, and body `{ "model": <scorer.model>, "max_tokens": 1024, "temperature": 0, "system": <system message>, "messages": [ { "role": "user", "content": <user message> } ] }`. Read the reply from the first `content[]` block of `type: "text"` and parse it as JSON. Read `usage.input_tokens` and `usage.output_tokens` for the run's cost. Docs: https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool (request headers and `usage` shape). Another provider named in `scorer` is called as in the model-key table, without the search tool.
3. An `answer_kind` of `refusal` returns the `no_answer` form.
4. Compute `mentioned`, `cited`, `position`, `competitors_named` and `sources` in code, run the two consistency checks, and return the seven fields (table in `references/scoring-prompt.md`).
5. When `run_id` is given, the caller is a run in progress and the scored answer joins that run's `answers[]`. Without it, nothing is written.

No verified endpoint: a documented `temperature` or JSON-mode request field for the Anthropic Messages API on the pages checked; the adapter sends `temperature: 0` and relies on the schema check and one retry instead of a JSON mode.

### `read_history`

1. Call `get_visibility_history(set, runs)`.
2. Map each returned run to `{ run_id (the run's id), started_at, engines, score, named_in, share_of_voice, gaps }`, newest first. The fields come from the `ai_visibility_runs` columns of the same names (`id`, `started_at`, `engines`, `score`, `named_in`, `share_of_voice`, `gaps`).
3. No runs for the set returns `{ "runs": [] }`.

## Rate limits

- Treg: the vendor documents no fixed limit. The error table lists `org_rate_limit`, `org_concurrency_limit`, `provider_rate_limited`, `share_busy` and `member_spend_cap_reached`, each with a `Retry-After` value or `retry_after_s` or `resets_at`. Docs: https://treg.to/skill.md
- DataForSEO: up to 10,000 calls a minute, 30 concurrent Live tasks per account per platform, 120 seconds per task. Docs: https://docs.dataforseo.com/v3/ai_optimization/perplexity/llm_responses/live/
- cloro: 1,000 requests per second per endpoint and key; concurrency is set by the plan, and a request over it gets 429 with `error.code` `CONCURRENCY_LIMIT_EXCEEDED`. Headers `X-RateLimit-Remaining`, `X-Concurrency-Remaining`, `X-Credits-Charged`. Docs: https://cloro.dev/docs/guides/concurrency.md
- OpenAI: the tiered limits of the underlying model. Docs: https://developers.openai.com/api/docs/guides/tools-web-search
- Anthropic: web search has its own organization limit, shown on the Rate limits page of the Claude Console; the tool returns `too_many_requests` in the result when it is hit. Docs: https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool
- Gemini: Google Search grounding defaults to 1,500 requests a day per project on Gemini 3 and newer, Paid Tier. Docs: https://aistudio.google.com/docs/google-search
- Perplexity: Agent API request and token limits that vary by usage tier. Docs: https://docs.perplexity.ai/docs/agent-api/tools/web-search.md
- xAI: the vendor documents no fixed limit on the pages checked. Docs: https://docs.x.ai/developers/tools/web-search.md

The adapter's own `concurrency` (default 4) keeps a run well inside every limit above. A 429 stops that engine's calls for the run, records the unsent pairs as `no_answer` with reason `rate_limited`, and reports the limit and any reset time.

## Errors

- **401 or 403:** stop. Say which service refused and that its connection needs to be renewed. In the agent this pauses the job (spec, "Auth failures"). Treg `capability_pinned` (403) names a `use_endpoint` in its body; call that path.
- **429 or a documented limit:** stop the current operation and report the limit. The agent's carry-out backs off; a session reports the limit and the reset time when the tool gives one. Treg 429 codes carry `Retry-After`, `retry_after_s` or `resets_at`. cloro 429 codes are `CONCURRENCY_LIMIT_EXCEEDED`, `RATE_LIMIT_EXCEEDED` and `QUEUE_LIMIT_EXCEEDED`.
- **Not found:** return an empty result, never a guessed one. An unlisted Treg path returns 404 with `X-Treg-Error: 1`; the engine is skipped with `no_verified_tool` and the run goes on. An unknown set is the stop message under "Reading a set".
- **Treg 402:** `insufficient_balance` and `funds_required` stop the run for that path (top up or connect the team's key). `route_max_cost` skips that call. None are charged.
- **Treg 409 and 410 on an idempotent repeat:** 409 means the first call is still running, so wait `Retry-After`; 410 means the first answer was not kept, so repeat with a new key.
- **Treg 5xx:** `upstream_busy`, `provider_capacity_unavailable` and `route_failed` are retried at most twice, then the pair is `no_answer`. Treg does not bill them.
- **Provider failure inside a 2xx:** the `X-Treg-Upstream-Failed` header, a DataForSEO `status_code` other than `20000`, a cloro body without `success: true`, or an Anthropic `web_search_tool_result_error` make the pair `no_answer` with that code as the reason.
- **Scoring failure:** a second invalid reply makes the answer `no_answer` with reason `scorer_invalid`.
- **Quiver:** `get_context` failing with "No active context version found" stops with the conventions message. If `record_visibility_run` fails twice, return the run's results to the caller in full and say `Quiver save failed: <error>`.

## Data handling

Return ids and the fields the interface names. The full answer text and the cited URLs are written only through `record_visibility_run`, which is their record. Never copy an answer into an artifact, a log or memory; the report quotes `framing_evidence` and the cited URLs, not whole answers. Do not log request bodies or API keys. Costs and token counts go into `rollups.run`.
