---
name: ai-visibility-magister
description: "Adapter: Magister for the ai-visibility interface. Load when an Artemis skill needs to run a prompt set against AI assistants, score an answer, or read run history and the workspace's integrations config names magister. Runs the set as a Magister AI visibility check over its REST API and reads the scored rows Magister returns. Not for direct use."
metadata:
  artemis-adapter-category: "ai-visibility"
  artemis-adapter-tool: "magister"
  artemis-adapter-operations: "run_prompt_set, score_answer, read_history"
  artemis-adapter-connector: "Magister REST API (https://api.magistermarketing.com) with the workspace's API key; Quiver tools get_context, record_visibility_run and get_visibility_history"
---

# Magister adapter for ai-visibility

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

- `path` is `magister`. `run_id` is the Magister job id of the check that ran the set. A set of more than 10 prompts runs as several jobs; `run_id` is then the job ids joined by commas, and `rollups.jobs` lists them.
- `score` is Magister's own AI visibility score for the check, 0 to 100. Magister builds it from seven parts (visibility, recommendation, depth, framing, citation, competitive, accuracy), a different scale from the `ai-visibility-artemis` score. `rollups.run.score_basis` is `"magister"`, and a caller compares scores only between runs on the same basis.
- `competitors_named` is a list of `{ name, position, listed }`. Magister gives no position for a competitor in an answer, so `position` is `null`. `listed` is true for a name in `competitor_terms`, false for another brand named.
- `sources` is a list of `{ url, domain }`.
- A row that is not `ready`, or an engine that failed, returns `position: "no_answer"` and `framing: "no_answer"`, with `null` in `mentioned` and `cited`. Callers skip those rows in every rate.

## Field mapping

The mapping between the interface's fields and this tool's fields lives in Quiver, in the workspace's integrations config under `integrations.ai-visibility.magister`, filled in by `/artemis:onboarding`. Read it before the first call. Never hard-code a workspace's field names here.

Keys this adapter reads:

- `key_env`: name of the environment variable that holds the API key. Default `MAGISTER_API_KEY`. Keys start `mm_live_`.
- `domain`: the site Magister checks. Default: the first entry of the set's `domains`.
- `brand_name`: sent as `brand_name`. Default: the first entry of the set's `brand_terms`.
- `engines`: a map from Artemis engine name to Magister engine name. Defaults: `chatgpt` to `chatgpt`, `claude` to `claude`, `gemini` to `gemini`, `perplexity` to `perplexity`, `openai` to `openai`, `google_ai_mode` to `google_ai_mode`, `grok` to `xai`. Magister's engine list has no Google AI Overview engine, so `google_ai_overview` has no entry and is skipped.
- `default_engines`: the Artemis engine names used when the caller passes no `engines`. Default: every engine `GET /v1/ai-visibility/engines` returns with `available: true`.
- `answers_per_engine`: default is the number of prompts in the batch.
- `web_search`: `true`, `false` or absent. Absent leaves each engine's default (the apps, Google AI Mode, Claude, OpenAI, Perplexity and Grok search; Gemini (API), DeepSeek, Mistral and Meta do not).
- `project_id` and `set_ids`: the Magister brand's id, and a map from Artemis set slug to Magister set id, for the tracked-set endpoints.
- `max_credits`: a ceiling sent as `max_credits`. Default: the hold the adapter computes.

When the mapping is missing, stop and say: "Magister is connected but not mapped. Run `/artemis:onboarding` to map its fields."

## Auth

Header `Authorization: Bearer $MAGISTER_API_KEY`. A full key has the `read` and `write` scopes. `run_prompt_set` needs `write` because a check spends credits; a read-only key can call the free endpoints and answers 403 `not_authorized` with `required_scope` on a check. Magister bills API credits ($0.02 each, prepaid) to the key's organization, apart from any Magister plan.

Docs: https://magistermarketing.com/docs/api/authentication

## Calls

Base URL `https://api.magistermarketing.com`. Every request sends `Authorization: Bearer $MAGISTER_API_KEY`; bodies are JSON with `Content-Type: application/json`. The OpenAPI document is at https://api.magistermarketing.com/v1/openapi.json.

### `run_prompt_set`

1. **Read the set.** `get_context`, then `aiVisibility.sets` for the entry whose `slug` equals `set`: `brand_terms`, `competitor_terms`, `domains` and `prompts` (`id`, `group`, `text`). When `prompts` is given, keep only those ids. With no such set, stop and say: "Context has no prompt set named `<set>`. Run `/artemis:ai-visibility` in write-set mode."
2. **Pick engines.** Call `GET /v1/ai-visibility/engines` (free, scope `read`). Each entry has `name`, `label`, `web_search`, `answered_by`, `default`, `available`, `typical_credits_per_answer`, `max_credits_per_answer`. Translate the requested Artemis engines to Magister names with the mapping. An engine with no mapping goes to `engines_skipped` with reason `not_offered`; one with `available: false` goes with reason `not_enabled_for_account`.
3. **Check the hold and the caps.** A check holds, for each engine, its number of answers times that engine's `max_credits_per_answer`, plus 3. Convert credits to USD with `price_per_credit_usd` from `GET /v1/credits` (free, scope `read`, returns `balance`, `held`, `available`, `price_per_credit_usd`). Read the agent config caps (`models.spend.perJobUsd` and `perDayUsd`) and call `spend(period: "today")` when the run-state tools exist. Stop before the check when the hold would pass a cap or `available`, and name which. The per-run cap the person set in onboarding (`ai-visibility` integrations entry, `fields.cap_usd_per_run`) is checked by the calling skill, which raises a `yes_no` decision with the hold in USD before calling this operation when the hold is at or over it. Send the hold as `max_credits` so Magister refuses a larger charge with 402 `limit_reached`, reason `max_credits_exceeded`, at no cost.
4. **Start the check.** `POST /v1/ai-visibility/check`, scope `write`, answered 202 with a job.

   Body fields used: `domain` (required, at most 253 characters), `brand_name` (1 to 100 characters), `competitors` (at most 20 items of at most 100 characters; the set's `competitor_terms`), `prompts` (at most 10 items of at most 500 characters; every engine is asked the same ones), `engines` (at most 11 items, each a name or `{ "name": <engine>, "answers": <n>, "web_search": <bool> }`), `answers_per_engine` (1 to 10), `web_search` (boolean), `max_credits`, `webhook_url` (optional).

   A set of more than 10 prompts runs as consecutive checks of at most 10 prompts, one job each. A prompt longer than 500 characters is skipped with reason `prompt_too_long` and counted as `no_answer`. Magister suggests its own questions when `prompts` is omitted; the adapter always sends the set's prompts so the run measures the set.

   The 202 body is `{ job_id, status, status_url, poll_after_seconds, credits_charged, request_id }`.
5. **Poll the job.** `GET /v1/jobs/{job_id}` (free, scope `read`, with the key that started the job). Wait `poll_after_seconds` between polls while `status` is `running`. A job ends `succeeded` or `failed`; Magister closes a check that does not finish within 45 minutes as `failed` with `upstream_failed`. The finished job carries `result`, `credits_charged`, `report_url` and `share_url`.
6. **Read the result.** `result` holds `domain`, `brand_name`, `score`, `mention_rate`, `citation_rate`, `average_position`, `answers`, `failed_answers`, `engines`, `by_engine` (per engine: `score`, `answers`, `grounding`, `web_search`, `sentiment` counts, `mention_rate`, `citation_rate`, `average_position`), `results` (one row per prompt and engine), `questions`, `competitors` (`name`, `mentions`, `answer_share`) and `citation_opportunities`. Each row of `results` carries `engine`, `prompt`, `status`, `answer`, `mentioned`, `cited`, `position`, `sentiment`, `score`, `score_parts`, `citations` (`url`, `title`, `domain`, `own_site`), `brands_named`, `competitors_named`, `prompt_type`, `branded`, `web_search`, `judge_reason`.
7. **Build the interface return.**
   - `score`: `result.score`. For several jobs, the mean of the jobs' scores weighted by each job's `answers`.
   - `engines_run`: the Artemis names of the engines with at least one `ready` row. `prompts_run`: distinct prompts sent. `prompts_answered`: distinct prompts with at least one `ready` row.
   - `rollups`: `score` (`set`, `by_engine` from `result.by_engine`), `mention_rate`, `citation_rate`, `average_position`, `named_in`, `share_of_voice`, `gaps`, `citations`, `trend`, `run`. `named_in` (`{ overall: { n, m }, by_engine, by_group }`), `share_of_voice` (brand name to answers naming it divided by `ready` answers), `gaps` (`problem_aware` prompts where `mentioned` is false and `competitors_named` is not empty, on at least two engines or the only engine, each `{ prompt_id, prompt, engines_absent, competitors_named, engines_agree }`) and `citations` (`ours` where `own_site` is true, `competitors` where the domain's second-level label equals a normalized `competitor_terms` entry, `third_party` for the rest) are computed from the rows. A prompt's group comes from the set, matched on the prompt text. `trend` reports the change in `named_in.overall` and in each brand's share of voice against the previous run and the run four weeks back from `get_visibility_history(set, runs: 10)`; it carries no score change, because Magister's score and the Artemis score differ in scale. `run` holds `{ path, jobs, engines_run, engines_skipped, prompts_run, prompts_answered, score_basis, credits_charged, cost_usd, caps }`, with `cost_usd` as the jobs' `credits_charged` times `price_per_credit_usd`.
8. **Record.** `record_visibility_run(set, answers[], rollups)` with one entry per row of `results`: `prompt_id` and `group` from the set, `engine` (the Artemis name), `status` (`answered`, or `no_answer` with `status_reason` for a row that is not `ready`), `answer_text` (`answer`), `citations` (the URLs), `mentioned`, `cited`, `position`, `framing`, `framing_evidence` (`null`), `competitors_named`, `scored_at` (the job's `finished_at`). Return the run id the tool gives; with several jobs the id the caller sees as `run_id` is still the comma-joined job ids, and the Quiver run id goes in `rollups.run.quiver_run_id`.

Docs: https://magistermarketing.com/docs/api/quickstart, https://magistermarketing.com/docs/api, https://magistermarketing.com/docs/api/examples, https://magistermarketing.com/docs/api/jobs-and-webhooks

Magister documents `answer` as the whole answer in the API response; the docs page that shows examples trims long answers for display only. Magister does not return Google AI Overview answers in a check; the adapter never reports one as `no_overview`, it skips the engine.

No verified endpoint: the full list of `status` values on a row of `results` (the documented examples show `ready`), and the value of `position` when the brand is not named.

### `score_answer`

Magister scores every answer when the check runs, so this adapter does not call a model. It looks up the scored row of a round.

1. Take `run_id` (one or several comma-joined job ids), `prompt` and `engine`. Without `run_id`, stop and return the empty result below: a row can be looked up only in a round.
2. For each job id, `GET /v1/jobs/{job_id}` (free, scope `read`). The key must be the one that started the job. Jobs of the same run are read once and kept for the length of the run.
3. Find the row of `result.results` whose `prompt` equals the input `prompt` (compared after collapsing whitespace) and whose `engine` equals the Magister name of the input `engine`.
4. Map the row:

| Interface field | Magister field and rule |
|---|---|
| `mentioned` | `mentioned` |
| `cited` | `cited` (a citation on the checked domain) |
| `position` | `absent` when `mentioned` is false. `first` when `position` is 1. `in_list` for any other rank. `last` is never returned: the row has a rank and no count of brands in the answer to compare it with. |
| `framing` | `sentiment`: `positive` gives `recommended`, `neutral` gives `neutral`, `negative` gives `negative`. `hedged` is never returned. `none` when `mentioned` is false. Any other value gives `null`. |
| `framing_evidence` | `null`. Magister returns `judge_reason`, its own summary of why it scored the answer, not a sentence quoted from the answer, so the adapter does not pass it as evidence. |
| `competitors_named` | each name in `competitors_named` as `{ name, position: null, listed: true }`, then each name in `brands_named` that is not in `competitors_named` and not the brand, as `{ name, position: null, listed: false }` |
| `sources` | each entry of `citations` as `{ url, domain }` |

5. Fields Magister lacks, returned as `null` or as the value above: framing evidence, the `hedged` and `last` values, and a position for each competitor. The inputs `answer_text`, `citations`, `brand_terms`, `competitor_terms` and `workspace_domains` are not used; Magister matched the brand and domain when it ran the check.
6. When no row matches, return `{ "mentioned": null, "cited": null, "position": null, "framing": null, "framing_evidence": null, "competitors_named": [], "sources": [] }`. When the row exists with a `status` other than `ready`, return the `no_answer` form (see Interface).

Docs: https://magistermarketing.com/docs/api/examples, https://magistermarketing.com/docs/api/jobs-and-webhooks

### `read_history`

1. Call `get_visibility_history(set, runs)` and return the runs this adapter recorded, mapped to `{ run_id (the run's id), started_at, engines, score, named_in, share_of_voice, gaps }`, newest first. No runs returns `{ "runs": [] }`.
2. With `project_id` and `set_ids` in the mapping, confirm the tracked set exists: `GET /v1/projects/{project_id}/ai-visibility/sets/{set_id}` (free, scope `read`). The call answers 200 with `{ data, credits_charged, request_id }`, or 404 `not_found` ("no such job or set (in this project)") or 404 `project_not_found`. Magister describes the data as its tracking of a brand's AI visibility: scores, rates, share of voice and changes, never the answers. `GET /v1/projects/{project_id}/ai-visibility/sets` lists a brand's tracked sets in the same shape.

No verified endpoint: the field names inside `data` of the tracked-set endpoints (the docs and the OpenAPI document describe `data` as an object and name no keys), so the adapter does not map the tracked set's rounds into `runs`. A tracked set's per-round history is not available to the adapter through the REST API as documented. Magister's MCP server offers "List / get AI-visibility sets" tools; their tool names are not given in the docs read, so none is named here.

Docs: https://magistermarketing.com/docs/api, https://api.magistermarketing.com/v1/openapi.json

## Rate limits

60 requests a minute and 5 running jobs for the whole organization, however many keys it has. Past either, the API answers 429 `rate_limited` with `retry_after_seconds` and a `Retry-After` header. A key can carry a daily credit cap; a call that would pass it answers 429 `rate_limited` with `reason: key_daily_cap_reached`, and the cap resets at 00:00 UTC. Polling a job counts against the 60 requests a minute, so the adapter waits `poll_after_seconds` between polls.

Docs: https://magistermarketing.com/docs/api/authentication, https://magistermarketing.com/docs/api/errors

## Errors

- **401 or 403:** stop. Say which service refused and that its connection needs to be renewed. In the agent this pauses the job (spec, "Auth failures"). Magister's 401 is `not_authenticated` (missing, unknown or revoked key, or the key's creator left the organization). 403 `not_authorized` names `required_scope`. 403 `entitlement_unavailable` means the API is not open to the organization or an engine asked for is not enabled.
- **429 or a documented limit:** stop the current operation and report the limit. The agent's carry-out backs off; a session reports the limit and the reset time when the tool gives one. Wait `retry_after_seconds` (also the `Retry-After` header) when the error has `retryable: true`.
- **Not found:** return an empty result, never a guessed one. A job id the key did not start, or an unknown set, answers 404.
- **Error body:** `{ error, message, retryable }`, plus `reason`, `required_scope`, `available_credits`, `top_up_url`, `estimated_credits`, `request_id`, `retry_after_seconds` or `fields` as the code needs. Branch on `error`, not `message`.
- **402:** `limit_reached` with `reason: credits_exhausted` (carries `available_credits` and `top_up_url`), `max_credits_exceeded` or `key_daily_cap_too_low`. Nothing ran and nothing was charged; retrying does not help.
- **422:** `validation_error`, with `fields` listing each problem. An engine named for a search setting it cannot do answers 422.
- **500 `upstream_failed` with a `request_id`:** not retryable once the work started, because it may have run and been charged. Report the `request_id`; do not start the check again.
- **502 and 503:** a provider failed or the request could not start. Magister bills only what was used. Retry at most twice.
- **A failed job:** `status: "failed"`; `result` is the error. Report it and record nothing.
- **409 `not_ready`:** the report of an unfinished job. The adapter does not read reports.

## Data handling

Return ids and the fields the interface names. The answer text and the cited URLs of each row are written only through `record_visibility_run`, which is their record. Never copy an answer, a `report_url` or a `share_url` into an artifact, a log or memory; a `share_url` opens the report for anyone with the link. Never log the API key. Costs go into `rollups.run`.
