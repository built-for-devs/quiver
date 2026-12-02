---
name: magister
description: "Adapter: Magister for the magister category. Load when an Artemis skill reads Magister's AI visibility sets, AEO audits, keyword opportunities or brand profile, and the workspace's integrations config names magister. Not for direct use."
metadata:
  artemis-adapter-category: "magister"
  artemis-adapter-tool: "magister"
  artemis-adapter-operations: "list_visibility_sets, get_visibility_round, get_citation_gaps, run_aeo_audit, query_analytics, get_keyword_metrics, list_monitoring_matches, extract_brand"
  artemis-adapter-connector: "Magister REST API at https://api.magistermarketing.com (Bearer API key); Magister MCP at https://mcp.magistermarketing.com/mcp is named in the docs without published tool names for these operations"
---

# Magister adapter for magister

Load `artemis:conventions` first. A core skill calls this adapter; a person never runs it directly.

Magister Marketing (https://magistermarketing.com) publishes a REST API for AI visibility checks, AEO audits, keyword opportunities and brand profiles, and an MCP server for the same data inside an assistant. The adapter specifies the REST calls only, because those are the ones the docs describe with paths, parameters and response fields. Magister's own docs state that the API runs the same code as its agent and MCP tools.

## Interface

The `magister` category has one tool, so this table is the whole interface. Each operation also returns `credits_charged` from the response, the API credits that request used.

| Operation | Inputs | Returns |
|---|---|---|
| `list_visibility_sets` | `project_id` | `{ project_id, data, credits_charged }`: `data` is Magister's object for the brand's tracked AI visibility sets (scores, mention and citation rates, share of voice, changes), passed through |
| `get_visibility_round` | `project_id`, `set_id` | `{ project_id, set_id, data, credits_charged }`: `data` is Magister's object for one tracked set at its latest scoring |
| `get_citation_gaps` | `project_id`, `set_id` | `{ project_id, set_id, data, credits_charged }` |
| `run_aeo_audit` | `url`, `webhook_url` (optional), `max_credits` (optional) | `{ job_id, status, checks_total, checks_passed, checks: [ { id, label, category, pass, value, detail, unverified, informational } ], report_url, share_url, credits_charged }` |
| `query_analytics` | `project_id`, `connection` (a connected analytics source), `from`, `to` | `{ project_id, connection, data, credits_charged }` |
| `get_keyword_metrics` | `domain` (optional), `seed` (optional), `limit` (default 20, 1 to 100); at least one of `domain` and `seed` | `{ domain, seed, partial, failed_sections, site: { ranking_keywords, paid_keywords, monthly_search_visits }, keywords: [ { keyword, source, opportunity, intent, demand, difficulty, position, cluster, action } ], clusters: [ { cluster, keywords } ], credits_charged }` |
| `list_monitoring_matches` | `project_id`, `since` (ISO datetime), `limit` | `{ project_id, matches, credits_charged }` |
| `extract_brand` | `domain` | `{ domain, url, brand, credits_charged }`: `brand` is Magister's profile object (essence, voice, positioning, visual identity) |

`demand`, `difficulty` and `site` values from `get_keyword_metrics` are Magister's bands (for example `10k-100k`, `easy`, `100-1k`), not numbers. `get_citation_gaps`, `query_analytics` and `list_monitoring_matches` have no documented endpoint; see Calls. For an operation with no documented endpoint the adapter returns `{ unavailable: "No documented endpoint" }` and never a guessed result.

## Field mapping

The mapping between the interface and this tool lives in Quiver, in the workspace's integrations config under `integrations.magister.magister`, filled in by `/artemis:onboarding`. Read it before the first call. Never hard-code a workspace's values here.

Keys the adapter reads:

- `api_key_env`: the name of the environment variable that holds the Magister API key (the examples use `MAGISTER_API_KEY`). Keys start with `mm_live_`.
- `base_url`: the API base, `https://api.magistermarketing.com` unless the workspace sets another.
- `project_id`: the Magister brand the workspace tracks. The id comes from `GET /v1/projects` (Magister's list of the organization's brands).
- `sets`: map from an Artemis prompt-set name (a name in context `aiVisibility.sets`) to the Magister `set_id`.
- `max_credits`: the default credit ceiling sent on job endpoints when the caller gives none.
- `connector`: `rest` or `mcp`. Only `rest` has specified calls.

When the mapping is missing, stop and say: "Magister is connected but not mapped. Run `/artemis:onboarding` to map its fields."

## Auth

Every request sends `Authorization: Bearer $MAGISTER_API_KEY` (the variable named by `api_key_env`). An owner or admin creates keys in Settings, Developers, API keys. A full key has the `read` and `write` scopes; a read-only key has `read` only and can never spend credits. A key acts as the person who created it and is revoked when that person leaves the organization. Scopes per operation: `list_visibility_sets`, `get_visibility_round` and `run_aeo_audit` need `read`; `get_keyword_metrics` and `extract_brand` need `write` (a full key). A call that needs a scope the key lacks answers 403 `not_authorized` with `required_scope`.

Docs: https://magistermarketing.com/docs/api/authentication and https://api.magistermarketing.com/v1/openapi.json.

## Calls

Base URL `https://api.magistermarketing.com`. Every successful JSON response carries `credits_charged` and the header `X-Magister-Credits-Remaining`. `list_visibility_sets`, `get_visibility_round` and `run_aeo_audit` are free. `get_keyword_metrics` costs about 12 credits per run and `extract_brand` about 2; a credit is $0.02. A paid operation runs only inside the calling skill's declared budget. A request the balance cannot cover is refused with 402 before anything runs.

### `list_visibility_sets`

`GET /v1/projects/{project_id}/ai-visibility/sets`, scope `read`, free, answers at once. Path parameter `project_id`. Return `data` unchanged with `credits_charged` and the `project_id` used. Magister describes the content as the AI visibility sets one brand tracks, with each set's latest scores, rates, share of voice and changes, and never the answers.

The docs give no field names for `data` on this endpoint; read only the keys a caller names and report a missing key as absent.

Docs: https://magistermarketing.com/docs/api/endpoints/projects-project-id-ai-visibility-sets

### `get_visibility_round`

`GET /v1/projects/{project_id}/ai-visibility/sets/{set_id}`, scope `read`, free, answers at once. Path parameters `project_id`, `set_id` (the id from the `sets` mapping). Return `data` unchanged. Magister describes it as one tracked set: its scores, mention and citation rates, share of voice and how they changed.

No documented endpoint: selecting an earlier round by id or number. The endpoint returns the set's current tracked state. An unknown set answers 404 `not_found`.

Docs: https://magistermarketing.com/docs/api/endpoints/projects-project-id-ai-visibility-sets-set-id

### `get_citation_gaps`

No documented endpoint. Magister's documentation describes competitive gaps and most-cited sources in its dashboard and exports (https://magistermarketing.com/docs/analytics/competitors-and-citations) but lists no REST endpoint for them, and the set endpoints are documented as returning scores, rates, share of voice and changes. The adapter returns `{ unavailable: "No documented endpoint" }`.

### `run_aeo_audit`

1. `POST /v1/audits/aeo`, scope `read`, free. JSON body: `url` (required, a public page, at most 2000 characters), `webhook_url` (optional public https URL, signed in `Magister-Signature`), `max_credits` (optional, above 0). Answers 202 with `{ job_id, status: "running", status_url, poll_after_seconds, credits_charged, request_id }`.
2. `GET /v1/jobs/{job_id}` with the same key that started the job. Wait `poll_after_seconds` (15 when absent) between polls while `status` is `running`. The job ends `succeeded` or `failed`. A job that does not finish is closed as `failed` with `upstream_failed` after 45 minutes.
3. On `succeeded`, map `result.checks_total`, `result.checks_passed`, `result.checks[]` (`id`, `label`, `category`, `pass`, `value`, `detail`, `unverified`, `informational`) and the job's `report_url` (HTML, needs the key), `share_url` (a link anyone can open for 30 days) and `credits_charged`. Checks fall in five groups: discovery, structure, content, technical, rendering. The audit reports how many checks pass, not a score.
4. On `failed`, `result` is the error body (`error`, `message`, `retryable`). Report it.

Docs: https://magistermarketing.com/docs/api/endpoints/audits-aeo and https://magistermarketing.com/docs/api/jobs-and-webhooks

### `query_analytics`

No documented endpoint. The MCP connector hub lists reads of "social accounts, posts, and analytics" and "Use connected CRM, analytics, productivity, and automation tools" (https://magistermarketing.com/mcp) without tool names, and the REST API reference has no analytics endpoint. The adapter returns `{ unavailable: "No documented endpoint" }`.

### `get_keyword_metrics`

`POST /v1/keywords/research`, scope `write` (a full key), answers at once, about 12 credits (a lookup that finds nothing is not billed). JSON body: `domain` (optional, at most 253 characters), `seed` (optional, at most 200 characters), `limit` (optional, 1 to 100, default 20). The answer is `{ data, credits_charged, request_id }`. Map `data.domain`, `data.seed`, `data.partial`, `data.failed_sections`, `data.site` (`ranking_keywords`, `paid_keywords`, `monthly_search_visits`), `data.keywords[]` (`keyword`, `source`, `opportunity`, `intent`, `demand`, `difficulty`, `position`, `cluster`, `action`) and `data.clusters[]` (`cluster`, `keywords`). `partial: true` means some sections failed; name `failed_sections` to the caller.

Magister builds this on DataForSEO's data and returns its own opportunity score, intent and bands, never the provider's numbers. The endpoint answers 403 `entitlement_unavailable` when Magister has not enabled it for the organization. Exact search volume and a numeric difficulty are not available here; a caller that needs them uses the `treg` adapter (see `adapters/treg/references/paths.md`).

Docs: https://magistermarketing.com/docs/api/endpoints/keywords-research

### `list_monitoring_matches`

No documented endpoint. The MCP tool reference lists "Manage Firehose monitors" with "read their matches" (https://magistermarketing.com/mcp) and publishes no tool name or REST path for it. The adapter returns `{ unavailable: "No documented endpoint" }`.

### `extract_brand`

`POST /v1/brand/extract`, scope `write` (a full key), answers at once, about 2 credits. JSON body: `domain` (required, at most 253 characters). The answer is `{ data, credits_charged, request_id }` with `data.domain`, `data.url` and `data.brand` (essence, `voice` with `adjectives`, `description`, `write_like`, `avoid`; `positioning` with `statement`, `differentiators`; `visual` with `logo_url`, `colors`, `vibe`, `fonts`). Return `brand` unchanged. The output is a reading of the public site, not the workspace's context; a caller that finds a difference raises a context proposal, never an edit.

Docs: https://magistermarketing.com/docs/api/endpoints/brand-extract

### MCP

Magister's MCP server is `https://mcp.magistermarketing.com/mcp` (OAuth sign-in in the client), and an AI-visibility-only address with read access is `https://mcp.magistermarketing.com/mcp/ai-visibility`. Tool names verified in Magister's agent setup page (https://magistermarketing.com/setup.md): `list_projects`, `get_credit_balance`, `get_audit_health`, `get_marketing_plan`, `get_next_plan_item`, `get_marketing_context`, `add_brand`. The docs describe tools for AI-visibility sets, AEO audits, keyword research and monitors by label only and publish no tool name for them, so this adapter specifies no MCP call for the eight operations.

## Rate limits

60 requests a minute and 5 running jobs per organization, however many keys the organization has. Past either, the API answers 429 with `retry_after_seconds` and a `Retry-After` header. A key can also carry a daily credit cap (reset at 00:00 UTC); past it a paid call answers 429 `rate_limited` with `reason: key_daily_cap_reached`. Docs: https://magistermarketing.com/docs/api/authentication ("Limits for the whole organization").

## Errors

Every error is JSON: `error` (a stable code), `message`, `retryable`, and sometimes `retry_after_seconds`, `reason`, `required_scope`, `available_credits`, `top_up_url`, `estimated_credits`, `request_id` or `fields`. Branch on `error`, not `message`. Retry only when `retryable` is true.

- **401 or 403:** stop. Say which service refused and that its connection needs to be renewed. In the agent this pauses the job (spec, "Auth failures"). Magister codes that fit here: 401 `not_authenticated` (no key, an unknown or revoked key, or a key whose creator left the organization), 403 `not_authorized` (the key lacks the scope in `required_scope`), 403 `entitlement_unavailable` (the API or the endpoint is not enabled for the organization).
- **429 or a documented limit:** stop the current operation and report the limit. The agent's carry-out backs off; a session reports the limit and the reset time when the tool gives one. Wait `retry_after_seconds`.
- **Not found:** return an empty result, never a guessed one. 404 `not_found` (no such job or set) and 404 `project_not_found` (no such brand in the organization).
- **402 `limit_reached`:** nothing ran and nothing was charged. `reason` is `credits_exhausted` (with `available_credits` and `top_up_url`), `max_credits_exceeded` (with `estimated_credits`) or `key_daily_cap_too_low`. Report it; waiting does not help.
- **409 `not_ready`:** the report of a job that has not succeeded.
- **422 `validation_error`:** the input is invalid; `fields` lists each problem. Fix the request.
- **500 `upstream_failed`:** when `retryable` is false the work may have run and been charged; look it up by `request_id` before sending it again.
- **502 `upstream_failed` and 503 `transport_unavailable`:** a provider behind the endpoint failed, or the request could not start. Billed only what it used.

Docs: https://magistermarketing.com/docs/api/errors

## Data handling

Return ids and the fields the interface names. Never copy a brand profile, an audit's page details or keyword rows into an artifact, a log or memory unless the calling skill's deliverable needs that field. Keep `job_id`, `request_id` and `credits_charged` with any figure that came from a call. The `share_url` of a report opens for anyone with the link; return it only to a caller that asked for a link. The adapter writes nothing to Quiver.
