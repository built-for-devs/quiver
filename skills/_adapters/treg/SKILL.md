---
name: treg
description: "Adapter: Treg for the treg category. Load when an Artemis skill needs paid data (SERP, keyword volume and difficulty, backlinks, AI-search answers, Google AI Overviews and AI Mode, social profiles, enrichment, page scraping, web monitoring) and the workspace's integrations config names treg. Not for direct use."
metadata:
  artemis-adapter-category: "treg"
  artemis-adapter-tool: "treg"
  artemis-adapter-operations: "call_provider, catalog_search, catalog_get, balance"
  artemis-adapter-connector: "Treg REST API at https://treg.to/call (header X-Treg-Token); Treg MCP server at https://treg.to/mcp/ and the treg CLI for catalog_search, catalog_get and balance"
---

# Treg adapter for treg

Load `artemis:conventions` first. A core skill calls this adapter; a person never runs it directly.

Treg is one token in front of many data providers. The adapter passes a provider path, a method, a query and a body to `https://treg.to/call/<path>` and returns the provider's body unchanged with the cost of the call. It holds no provider keys and contains no provider-specific code. The provider paths and catalog ids that other Artemis skills route through it are in `references/paths.md`.

## Interface

The `treg` category has one tool, so this table is the whole interface.

| Operation | Inputs | Returns |
|---|---|---|
| `call_provider` | `path` (relative to `https://treg.to/call/`: a catalog id such as `treg.google.serp.organic`, or `<provider>/<provider path>` such as `dataforseo/serp/google/organic/live/advanced`), `method` (default `GET`; `POST` when a `body` is sent), `query` (object, optional), `body` (object or array, optional), `idempotency_key` (optional), `max_cost_usd` (optional), `route_headers` (optional object of `X-Treg-Route-*` header names and values) | `{ body, cost_usd, call_id, served_by }`: `body` is the provider's body unchanged; `cost_usd` the charge for this call; `call_id` the id to quote; `served_by` the provider that answered, null when Treg names none |
| `catalog_search` | `query` (the job in plain words, may be empty when `added_within_days` or `sort` is set), `added_within_days` (optional), `sort` (optional, `newest`), `limit` (optional) | `{ verdict, results: [ { id, job, price_usd, name } ] }`, empty list when the catalog has no tool for the job; `price_usd` is null for a routed `treg.<job>` id, whose price varies |
| `catalog_get` | `id` (a catalog id) | `{ id, summary, price, requires, params: [ { in, name, type, required, note } ], upstream, limits, docs, call }` |
| `balance` | none | `{ balance_usd, balance_micro }` |

Prices are USD. `cost_usd` is read from the response header, never from the provider's body. A cost of 0 on a replayed call is correct.

## Field mapping

The mapping between the interface and this tool lives in Quiver, in the workspace's integrations config under `integrations.treg.treg`, filled in by `/artemis:onboarding`. Read it before the first call. Never hard-code a workspace's values here.

Keys the adapter reads:

- `token_env`: the name of the environment variable that holds the Treg token (the examples use `TREG_TOKEN`). A team token (an agent token or a dashboard API key) carries its team.
- `org`: the team slug, sent as `X-Treg-Org`. Present only when the token is a personal sign-in token; absent for a team token.
- `max_cost_usd`: the default per-call ceiling sent as `X-Treg-Route-Max-Cost` when the caller gives none.
- `connector`: `rest`, `mcp` or `cli`, the path used for `catalog_search`, `catalog_get` and `balance`. `call_provider` always uses REST.
- `paths`: optional map from a capability name in `references/paths.md` to the catalog id or provider path the workspace uses instead. A team admin who pinned a job with `treg org pin` sets the pinned id here.

When the mapping is missing, stop and say: "Treg is connected but not mapped. Run `/artemis:onboarding` to map its fields."

## Auth

Every REST call sends `X-Treg-Token: $TREG_TOKEN` (the variable named by `token_env`). With a personal sign-in token it also sends `X-Treg-Org: $TREG_ORG`. Treg removes the token before the provider sees the request and injects the provider credential on its server. Never ask for, store or paste a provider key; a team registers a provider key with Treg once and Treg bills that provider directly for those calls.

Docs: https://treg.to/llms.txt and https://treg.to/skill.md.

## Calls

Calls that spend money run inside the calling skill's budget. The adapter sends a ceiling on every `call_provider` and never loops over inputs on its own. It never runs `crawl4ai.watch.budget.add` (a purchase) or a call that registers a standing monitor (`crawl4ai.watch.create`, `scrapegraphai.web.monitor.create`) unless the calling skill has a decision answered yes where the conventions require one. A found email or phone number is the provider's best match; the adapter never marks one confirmed.

### `call_provider`

1. Build the URL: `https://treg.to/call/` plus `path`. Put `query` in the query string. For a catalog id, path and query parameters of the tool go in `query`, never in the path.
2. Method: the `method` input. Treg relays method, path, query and body to the provider unchanged.
3. Headers: `X-Treg-Token`, plus `X-Treg-Org` for a personal token. For a JSON `body`, `Content-Type: application/json`. `idempotency_key` becomes `Idempotency-Key`. `max_cost_usd` (or the mapped default) becomes `X-Treg-Route-Max-Cost`, a hard ceiling per call that refuses a call whose reservation would exceed it. Each entry of `route_headers` is sent as given; the documented ones are `X-Treg-Route-Waterfall`, `X-Treg-Route-Prefer`, `X-Treg-Route-Exclude`, `X-Treg-Route-Strict-Filters`, `X-Treg-Route-Verify`, `X-Treg-Route-Domain-Match`, `X-Treg-Route-Complete` and `X-Treg-Route-Ad-Hashes`.
4. Body: JSON, passed through. A DataForSEO live path takes a JSON array holding exactly one task object.
5. Response mapping:
   - `body` is the response body as received.
   - `cost_usd` is the `X-Treg-Cost-Micro` header divided by 1,000,000. On a generation or other asynchronous submission this is the amount reserved, not a charge; report it as reserved.
   - `call_id` is the `X-Treg-Call-Id` header.
   - `served_by` is the `X-Treg-Served-By` header when present, otherwise null.
6. A routed call (`treg.<job>` id) answers `{ output, raw, _treg: { served_by, tried, charged_micro } }`. `output` follows the job's contract (for example `answer`, `markdown`, `sources` for AI-search scrapes).
7. HTTP 202 with `_treg.outcome: pending` means an asynchronous provider is still running. Return the body as is. Do not retry and do not start another provider.
8. `X-Treg-Upstream-Failed` on a 2xx means the provider reported a failure inside the response (a DataForSEO task status other than 20000). The body holds no result. Report the failure; the charge is what the provider billed for the attempt.
9. `X-Treg-Cache: hit` means the answer came from Treg's archive of the same question. Send `Cache-Control: no-cache` only when the caller needs a live answer.
10. To page a routed list, send `output.next_cursor` back as `cursor` with the same body. `page` and `offset` are refused.

Docs: https://treg.to/skill.md (sections "Find a tool and call it", "Money", "Retrying without paying twice") and https://treg.to/llms.txt.

### `catalog_search`

MCP tool `catalog_search` on `https://treg.to/mcp/` (bearer header or OAuth). Inputs the docs name: the search text, `added_within_days` (30 is a good default for "what is new") and `sort: "newest"`. CLI equivalent: `treg --json catalog search "<job in words>" --limit 25`.

Map each result to `{ id, job, price_usd, name }`: `id`, `capability` as `job`, `cost.usd` as `price_usd`, `name`. `verdict` is passed through (`none` when the catalog has no tool for the job, `closest` when the nearest tools are not an exact fit). When the verdict is `none`, the caller files the need with `catalog_request` (MCP) or `treg catalog request "<what you need>"` instead of rephrasing the search.

No verified REST endpoint: catalog discovery is MCP and CLI only.

Docs: https://treg.to/skill.md ("Over MCP", "Find a tool and call it").

### `catalog_get`

MCP tool `catalog_get` with the tool `id`. CLI equivalent: `treg --json catalog get <id>`. The response carries the parameters, price, reliability and a ready call line. Map from the JSON form: `endpoint.id` to `id`, `endpoint.summary` to `summary`, `endpoint.cost.usd` to `price`, the method and path in `endpoint.method` and `endpoint.path` to `upstream` (for a routed id this is the id itself, not a provider path), `endpoint.input.body` and `endpoint.input.queryParams` to `params` (the key is the parameter `name`; each entry has `type`, `required`, `note`; the adapter adds `in` as `body` or `query`), `provider.limits` to `limits`, `provider.docs` to `docs`, `call_template` to `call`. `requires` is read from `routing.contract.identity` (a list of alternative input sets) for a routed id and from the required entries of `params` otherwise. For a routed `treg.<job>` id the response also lists the ranked provider plan (`routing.plan`) and its prices before anything is spent.

A parameter noted as "a hint, not a filter" steers ranking only. A tool marked `strict_query: true` accepts only its declared query parameters.

No verified REST endpoint: catalog discovery is MCP and CLI only.

Docs: https://treg.to/skill.md ("Find a tool and call it", "Choosing between providers of one job").

### `balance`

MCP tool `balance`. CLI equivalent: `treg --json balance`. Map `balance_usd` and `balance_micro`. The same response lists recent charges; the adapter returns the balance only.

No verified REST endpoint: `balance` is an MCP tool and the `treg balance` command.

Docs: https://treg.to/skill.md ("Money", "Over MCP").

## Rate limits

Treg sets no per-token concurrency limit. A provider's own rate limits are relayed as they are. Treg's own refusals carry `X-Treg-Error: 1` and name a wait: 429 `org_concurrency_limit` or `org_rate_limit` (the team has too many calls running or is sending too fast; `Retry-After` gives the wait), 429 `share_busy` and `provider_rate_limited` (Treg's account for that provider is full or at its limit; `retry_after_s` gives the wait), 429 `member_spend_cap_reached` (a daily per-member cap; `resets_at` is 00:00 UTC) and 429 `trial_allowance_reached` (a free pool on Treg's key is used up; it resets at 00:00 UTC). Docs: https://treg.to/skill.md ("Calling well", "When a call fails").

Per-path limits (for example DataForSEO's per-minute and concurrent-task limits) are listed with each path in `references/paths.md`, with the provider doc URL.

## Errors

- **401 or 403:** stop. Say which service refused and that its connection needs to be renewed. In the agent this pauses the job (spec, "Auth failures"). Treg refusals that fit here: 401 `not_authenticated` (token missing or not current), 403 `own_key_required` and 403 `funds_required` (Treg's key will not pay for this tool on this team; the team tops up or connects its own provider key), 403 `capability_pinned` (a team admin pinned this job; call the `use_endpoint` named in the body).
- **429 or a documented limit:** stop the current operation and report the limit. The agent's carry-out backs off; a session reports the limit and the reset time when the tool gives one. After a 429 or 5xx from the provider on a direct call, the caller picks the next provider of the job and says which; on a routed call Treg already moves on.
- **Not found:** return an empty result, never a guessed one. A 404 with `X-Treg-Error: 1` on a provider path means no catalog tool lists that path; report it and use `catalog_search`.
- **402 `insufficient_balance`:** nothing was charged. The body has `balance_micro`, `estimated_cost_micro` and `topup_url`. Report the balance and stop; waiting adds no money.
- **402 `route_max_cost`:** the ceiling refused the call, nothing charged. Ask for fewer rows or targets, or have the caller raise the ceiling.
- **4xx from the provider (other than 429):** the request is wrong. Fix it. Do not retry it with another provider. Failed calls are not billed.
- **Timeout or dropped connection:** the provider may have answered and been paid. Repeat with the same `Idempotency-Key`; Treg returns the stored answer at no charge (`X-Treg-Idempotent-Replay: true`). 409 means the first call is still running: retry with the same key after `Retry-After`. 410 (`idempotency_response_lost`, `idempotency_response_too_large`, `idempotency_response_not_retained`, `idempotency_outcome_unknown`) means the first call may have been charged and its answer was not kept; the body names `call_id`, and `GET https://treg.to/calls/{call_id}/result` returns a stored answer of a successful catalog call.
- **502 `route_failed`:** no provider of a routed call answered; nothing charged.
- **503 `upstream_busy` and `provider_capacity_unavailable`:** nothing was sent or charged. Retry after `retry_after_s`, or take one of the body's `alternatives`.
- **4xx carrying `X-Treg-Review-Pending`:** the provider has not approved Treg's app for the scopes named. Reconnecting does not help; report it.

## Data handling

Return the provider's body, `cost_usd`, `call_id` and `served_by`. Never copy a found email, phone number, profile or scraped page into an artifact, a log or memory unless the calling skill's deliverable needs that field. Keep the `call_id` with any figure that came from a call so the call can be traced. The adapter writes nothing to Quiver.
