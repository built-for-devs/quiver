# Treg paths and catalog ids

The provider paths and catalog ids that Artemis skills route through the `treg` adapter's `call_provider`. Every row was read on the public catalog page named in its "Page" column (price and id) and checked with `treg catalog get <id>` (inputs, upstream path, limits). Prices are what the public page shows; a routed `treg.<job>` id shows its lowest per-hit price and varies with the provider that answers (read the real charge from `X-Treg-Cost-Micro`). Platform pages: `https://treg.to/catalog/<platform>`; job pages: `https://treg.to/catalog/<platform>/<job>`, for example `https://treg.to/catalog/ai-search/chatgpt.scrape`. The job pages list tool ids and prices, not parameters; parameters in this file come from `treg catalog get` and the provider docs cited per section.

Call a catalog id as `https://treg.to/call/<id>`. Call a DataForSEO endpoint either by id or by provider path, `https://treg.to/call/dataforseo/<path>`; both run the same catalog tool. A provider path no catalog tool lists answers 404 with `X-Treg-Error: 1` and is not relayed.

A capability with no entry here has no verified path. Use `catalog_search` and `catalog_get` to look for one.

## Google AI Overviews

| Item | Value |
|---|---|
| Catalog id | `dataforseo.x.serp-google-organic-live-advanced` |
| Provider path | `dataforseo/serp/google/organic/live/advanced`, method `POST` |
| Price | $0.004 per call |
| Page | https://treg.to/catalog/google (job `google.serp.organic`) |
| Body | JSON array with exactly one task: `keyword` (up to 700 characters), `location_code` (2840 is the United States) or `location_name`, `language_code`, `load_async_ai_overview: true`, optional `device` (`desktop` or `mobile`), `depth` (default 10) |
| Reads | `tasks[0].result[0].items[]`, the item with `type` `ai_overview`: `markdown`, `items[]` (elements with `references[]`), item-level `references[]`, `asynchronous_ai_overview`. Each reference has `type`, `source`, `domain`, `url`, `title`, `text`. A SERP with no `ai_overview` item has no overview |
| Limits | DataForSEO docs: up to 10,000 calls per minute, one task per live POST. Treg's catalog entry records 2,000 requests per minute on Treg's account |
| Docs | https://docs.dataforseo.com/v3/serp/google/organic/live/advanced/ |

`load_async_ai_overview` is false by default, and then only overviews found in cache are returned. DataForSEO's page says setting it to true adds a $0.002 charge that is refunded when no overview exists. Treg's listed price does not include it; read the charge from `X-Treg-Cost-Micro`.

Other ids for the same job on the https://treg.to/catalog/google page: `treg.google.serp.organic` (routed, from $0.00038, accepts `ai_overview` together with `q`), `litescrape.google.serp.ai_overview` ($0.00015), `anyapi.google.serp.ai_overview` ($0.0018). Their output shapes are the provider's own.

## Google AI Mode

| Item | Value |
|---|---|
| Catalog id | `dataforseo.x.serp-google-ai-mode-live-advanced` |
| Provider path | `dataforseo/serp/google/ai_mode/live/advanced`, method `POST` |
| Price | $0.004 per call |
| Page | https://treg.to/catalog/google (job `google.serp.ai_mode`) |
| Body | JSON array with exactly one task: `keyword`, `location_code` or `location_name`, `language_code` or `language_name`, optional `device`, `os` |
| Reads | `tasks[0].result[0].items[]`, the item with `type` `ai_overview`: `markdown`, `items[]`, `references[]` with `source`, `domain`, `url`, `title`, `text` (the same item shape as the organic endpoint) |
| Limits | DataForSEO docs: 10,000 calls per minute, one task per live POST. Google's AI Mode is not available in every country |
| Docs | https://docs.dataforseo.com/v3/serp/google/ai_mode/live/advanced/ |

Other ids for the job: `cloro.google.serp.ai_mode` ($0.0024), `crawl4ai.google.serp.ai_mode` ($0.00015), `litescrape.google.serp.ai_mode` ($0.00015), `serpapi.x.google-ai-mode` ($0.015). There is no routed `treg.` id for this job.

## AI-search answers

Routed scrapes of the live answer pages. Body: `q` or `prompt` (one is enough, Treg fills the other), optional `country` (ISO 3166-1 alpha-2, default US) and `language` (default `en`). Answer: `output.answer`, `output.markdown`, `output.sources` (the provider's own cited-source objects). A miss is `answer == null`. Method `POST`.

| Engine | Catalog id | Price | Page |
|---|---|---|---|
| ChatGPT | `treg.ai-search.chatgpt.scrape` | from $0.0028 per success | https://treg.to/catalog/ai-search/chatgpt.scrape |
| Gemini | `treg.ai-search.gemini.scrape` | from $0.0024 per success | https://treg.to/catalog/ai-search/gemini.scrape |

Model-API answers through DataForSEO. One task per POST, method `POST`, body is a JSON array with one object. Fields: `user_prompt` (required, up to 500 characters), `model_name` (required; a base name resolves to its latest version), `web_search` (true so the model can cite current web pages), optional `system_message`, `message_chain`, `max_output_tokens`, `web_search_country_iso_code`. Answer: `tasks[0].result[0].items[]` of `type` `message` with `sections[].text` and `annotations[]` (`title`, `url`); `search_results[]` (`title`, `url`, `date`, `snippet`) on ChatGPT, Claude and Perplexity; `fan_out_queries`; `money_spent`. `annotations` is null when `web_search` is not true and can be empty when it is.

| Engine | Catalog id | Provider path | Price | Docs |
|---|---|---|---|---|
| ChatGPT | `dataforseo.x.ai-optimization-chat-gpt-llm-responses-live` | `dataforseo/ai_optimization/chat_gpt/llm_responses/live` | $0.0292 per call | https://docs.dataforseo.com/v3/ai_optimization/chat_gpt/llm_responses/live/ |
| Claude | `dataforseo.x.ai-optimization-claude-llm-responses-live` | `dataforseo/ai_optimization/claude/llm_responses/live` | from $0.0245 per call | https://docs.dataforseo.com/v3/ai_optimization/claude/llm_responses/live/ |
| Gemini | `dataforseo.x.ai-optimization-gemini-llm-responses-live` | `dataforseo/ai_optimization/gemini/llm_responses/live` | $0.0363 per call | https://docs.dataforseo.com/v3/ai_optimization/gemini/llm_responses/live/ |
| Perplexity | `dataforseo.x.ai-optimization-perplexity-llm-responses-live` | `dataforseo/ai_optimization/perplexity/llm_responses/live` | $0.00586 per call | https://docs.dataforseo.com/v3/ai_optimization/perplexity/llm_responses/live/ |

Page for all four: https://treg.to/catalog/ai-search. Limits (DataForSEO docs): 10,000 calls per minute, 30 concurrent live tasks per account per platform, up to 120 seconds per live task. Example `model_name` values in those docs: `gpt-4.1` (ChatGPT), `claude-opus-5` (Claude), `gemini-2.5-flash` (Gemini), `sonar` (Perplexity). DataForSEO lists valid names at its `llm_responses/models` endpoint for each platform; the Treg catalog has no tool for the models endpoints, so use the names in the docs above.

Also on the ai-search page: `serpapi.x.brave-ai-mode` (Brave AI answer, $0.015 per success) and `dataforseo.x.ai-optimization-ai-keyword-data-keywords-search-volume-live` (search volume across AI tools, $0.0102 per call).

Aggregated brand and domain mentions in AI answers (DataForSEO, `POST`, one task per call, body field `target[]` with `domain` or `keyword`, `platform` `chat_gpt` or `google`): `dataforseo.x.ai-optimization-llm-mentions-target-metrics-live` ($0.101 per call, path `ai_optimization/llm_mentions/target_metrics/live`) and `dataforseo.x.ai-optimization-llm-mentions-search-mentions-live` ($0.103 per call, path `ai_optimization/llm_mentions/search_mentions/live`).

No catalog tool: Microsoft Copilot answers (`treg catalog search "Microsoft Copilot answer"` returns no tool) and Grok answers. File the need with `catalog_request`.

## SERP

| Id | Price | Inputs | Page |
|---|---|---|---|
| `treg.google.serp.organic` | from $0.00038 per success | `q`; optional `country`, `language`, `limit` (depth, default 10). Answer rows in `output.results` | https://treg.to/catalog/google |
| `dataforseo.google.serp.organic` | $0.002+ per call | JSON array: `keyword`, `location_code`, `language_code`, `depth`; path `dataforseo/serp/google/organic/live/regular` | https://treg.to/catalog/google |
| `dataforseo.x.serp-google-organic-live-advanced` | $0.004 per call | as in "Google AI Overviews" (full SERP features) | https://treg.to/catalog/google |
| `treg.web.search` | from $0.00015 per success | `q`; optional `limit` | https://treg.to/catalog/web |

Docs: https://docs.dataforseo.com/v3/serp/google/organic/live/advanced/. Advanced search operators such as `site:` multiply a DataForSEO SERP charge by 5.

## Keyword volume and difficulty

| Job | Id | Price | Inputs | Page |
|---|---|---|---|---|
| Volume, CPC, competition | `treg.google.keywords.volume` | from $0.00179 per success | `keywords` (list); optional `country`, `language` | https://treg.to/catalog/google |
| Volume through DataForSEO | `dataforseo.google.keywords.volume` | $0.09 per call | JSON array: `keywords` (up to 1000), `location_code`, `language_code`; path `dataforseo/keywords_data/google_ads/search_volume/live` | https://treg.to/catalog/google |
| Related keyword ideas | `treg.google.keywords.ideas` | from $0.00099 per success | `keyword`; optional `country`, `language`, `limit` | https://treg.to/catalog/google |
| Volume and difficulty, batch | `seranking.google.keywords.volume` | $0.00179 per result | provider-native; difficulty is in the answer | https://treg.to/catalog/google |
| Difficulty only, up to 1000 keywords | `dataforseo.x.dataforseo-labs-google-bulk-keyword-difficulty-live` | $0.0124 per call | JSON array: `keywords`, `location_code`, `language_code`; path `dataforseo/dataforseo_labs/google/bulk_keyword_difficulty/live` | found with `treg catalog search "keyword difficulty"`; not on the public platform pages |

DataForSEO docs: volume items carry `search_volume`, `competition` (`HIGH`, `MEDIUM`, `LOW`), `cpc`, `monthly_searches[]` (https://docs.dataforseo.com/v3/keywords_data/google_ads/search_volume/live/); difficulty items carry `keyword` and `keyword_difficulty`, an integer from 0 to 100 (https://docs.dataforseo.com/v3/dataforseo_labs/google/bulk_keyword_difficulty/live/). Limits in those docs: the Google Ads volume endpoint allows no more than 12 requests per minute per account; the Labs difficulty endpoint allows 10,000 calls per minute and 30 simultaneous calls.

## Backlinks

| Job | Id | Price | Inputs | Page |
|---|---|---|---|---|
| Profile summary | `treg.web.backlinks.summary` | from $0.0133 per success | `target` (domain without scheme or `www`, or a full page URL) | https://treg.to/catalog/web |
| Individual backlinks | `treg.web.backlinks.list` | from $0.000179 per success | `target`; optional `limit` (default 10) | https://treg.to/catalog/web |
| Anchor texts | `treg.web.anchors.list` | from $0.000179 per success | `target` | https://treg.to/catalog/web |
| Authority metrics | `treg.web.url.metrics` | from $0.00268 per success | `target` | https://treg.to/catalog/web |

DataForSEO route for the summary: `dataforseo/backlinks/summary/live`, body `[{"target":"example.com"}]`; response fields `rank`, `backlinks`, `referring_domains`, `referring_domains_nofollow`, `broken_backlinks`. Docs: https://docs.dataforseo.com/v3/backlinks/summary/live/ (10,000 calls per minute, 30 simultaneous).

## Social profile and follower data

All routed, method `POST`, answer `{ output, raw, _treg }`. Follower counts are provider-native fields in `output` and `raw`; they are not normalised across providers.

| Platform | Id | Price | Inputs | Page |
|---|---|---|---|---|
| Instagram | `treg.instagram.user.profile` | from $0.001 per success | `username` or `user_id` | https://treg.to/catalog/instagram |
| TikTok | `treg.tiktok.user.profile` | from $0.00064 per success | `username`, `user_id` or `sec_uid` | https://treg.to/catalog/tiktok |
| X | `treg.x.user.profile` | from $0.00019 per success | `username` or `user_id` | https://treg.to/catalog/x |
| YouTube | `treg.youtube.channel.profile` | from $0.0009 per success | `channel_id` | https://treg.to/catalog/youtube |
| LinkedIn person | `treg.linkedin.user.profile` | from $0.0012 per success | `linkedin_url` or `linkedin_handle` | https://treg.to/catalog/linkedin |
| LinkedIn company | `treg.linkedin.company.profile` | from $0.001 per success | `linkedin_url` or `linkedin_handle` | https://treg.to/catalog/linkedin |
| Facebook | `treg.facebook.user.profile` | from $0.0015 per success | `url` or `profile_id` | https://treg.to/catalog/facebook |

Follower lists are single-provider ids, for example `tikhub.x.instagram-v2-fetch-user-followers` ($0.002 per call). Search them with `catalog_search` ("social profile followers").

## Enrichment

All routed, method `POST`. A found email or phone is the provider's best match. Send `X-Treg-Route-Verify: true` (through `route_headers`) on a find, or call `treg.people.email.verify`, and read `_treg.verification.verdict` before anyone sends. When a `domain` is sent on an email find, read `_treg.domain_match`.

| Job | Id | Price | Inputs | Page |
|---|---|---|---|---|
| Person from email, LinkedIn or name and domain | `treg.people.enrich` | from $0.000855 per success | one of `email`, `linkedin_url`, `linkedin_handle`, `domain` with `full_name`, or `domain` with `first_name` and `last_name` | https://treg.to/catalog/people |
| Company | `treg.companies.enrich` | from $0.0009 per success | one of `domain`, `website`, `name`, `linkedin_url`, `linkedin_handle`, `email` | https://treg.to/catalog/companies |
| Work email | `treg.people.email.find` | from $0.00095 per success | `linkedin_url`, `linkedin_handle`, or `domain` with a name | https://treg.to/catalog/people |
| Email check | `treg.people.email.verify` | from $0.00075 per success | `email` | https://treg.to/catalog/people |

## Page scraping

| Job | Id | Price | Inputs | Page |
|---|---|---|---|---|
| One page as clean content | `treg.web.extract` | from $0.00025 per success | `url`; answer rows in `output.pages` | https://treg.to/catalog/web |
| One page to a schema | `treg.web.extract.structured` | from $0.01 per success | `url` with `schema`, `instruction` or both | https://treg.to/catalog/web |
| A site's pages | `treg.web.map` | from $0.001 per success | `url`; optional `q` | https://treg.to/catalog/web |

## Web monitoring

| Job | Id | Price | Method and upstream | Page |
|---|---|---|---|---|
| Watch a page, change described in words | `crawl4ai.watch.create` | free to create | `POST /monitors`; body `url`, `agent` (the team's label), optional `watch`, `every`, `notify.webhook` | https://treg.to/catalog/web |
| List monitors | `crawl4ai.watch.list` | free | `GET /monitors`, query `agent` | https://treg.to/catalog/web |
| One monitor | `crawl4ai.watch.get` | free | `GET /monitors/{id}`, query `id` | https://treg.to/catalog/web |
| New matched changes | `crawl4ai.watch.changes` | free | `GET /monitors/changes`, query `agent`, optional `wait` (0 to 60), `limit` (1 to 500), `since`; reading marks changes read | https://treg.to/catalog/web |
| A monitor's timeline | `crawl4ai.watch.events` | free | one monitor's checks and changes, matched or not; marks nothing read | https://treg.to/catalog/web |
| Pause, edit | `crawl4ai.watch.update` | free | `PATCH /monitors/{id}` | https://treg.to/catalog/web |
| Remove | `crawl4ai.watch.delete` | free | `DELETE /monitors/{id}` | https://treg.to/catalog/web |
| Budget left | `crawl4ai.watch.budget.get` | free | read-only | https://treg.to/catalog/web |
| Buy budget | `crawl4ai.watch.budget.add` | $0.001 per credit bought | a purchase; runs only on a completed decision | https://treg.to/catalog/web |
| Scheduled capture monitor | `scrapegraphai.web.monitor.create` | $0.004 to $0.024 per success | `POST /api/monitor`; body `url`, `name`, `interval` (five-field cron, UTC), `formats` | https://treg.to/catalog/web |
| Its activity | `scrapegraphai.web.monitor.activity` | free | `GET /api/monitor/{id}/activity`, query `id`, optional `cursor` | https://treg.to/catalog/web |

Creating a `crawl4ai` monitor is free. Its checks (1 credit each, 2 for a fixed interval under an hour) and matched changes (3 credits) are paid from the team's watch budget, which `crawl4ai.watch.budget.add` buys. Reading `crawl4ai.watch.changes` is the "matches" read for `listening`. Docs: https://crawl4ai.com/llms.txt and https://docs.scrapegraphai.com/api-reference/endpoint/monitor/create.
