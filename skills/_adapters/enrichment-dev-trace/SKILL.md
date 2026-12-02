---
name: enrichment-dev-trace
description: "Adapter: Dev Trace for the enrichment interface. A free waterfall (address validation, Gravatar, the company homepage, GitHub) that cites a source and a confidence for every field, with optional paid layers. Load when an Artemis skill needs enrichment and a shell is available. Not for direct use."
metadata:
  artemis-adapter-category: "enrichment"
  artemis-adapter-tool: "dev-trace"
  artemis-adapter-operations: "email_or_domain_to_profile"
  artemis-adapter-connector: "Dev Trace Node CLI (node scripts/dev-trace.mjs), run in a shell from a checkout of built-for-devs/dev-trace-skill pinned to c7b4bcd; free without keys, Hunter, Tabstack and SixtyFour keys optional"
  artemis-source: "built-for-devs/dev-trace-skill @c7b4bcd"
---

# Dev Trace adapter for enrichment

Runs the Dev Trace engine (built-for-devs/dev-trace-skill, pinned to commit `c7b4bcd`) and maps its output onto the enrichment interface.

Load `artemis:conventions` first. A core skill calls this adapter; a person never runs it directly.

## Interface

Every adapter in the `enrichment` category implements the same operations with the same inputs and outputs, so a core skill never knows which tool is behind it. An operation the tool's API cannot do stays in the interface and returns `{ "error": "unsupported", "detail": "<reason>" }`; the calling skill stops at that step and says what would unlock it.

| Operation | Inputs | Returns |
|---|---|---|
| `email_or_domain_to_profile` | `email` or `domain` (one of the two) | `{ kind, name, title, company, domain, location, links, source, confidence }` where `kind` is person or company, `links` is an object of profile urls, `confidence` is high, medium or low |

Return shapes are JSON objects. Timestamps are ISO 8601 UTC strings. `limit` defaults come from the config key `default_limit`, else 50.

Dev Trace cites every field it returns. This adapter keeps that: next to the interface fields it returns `fields`, one entry per interface field it filled, each `{ value, confidence, sources, conflict }` exactly as Dev Trace reported it, plus `match_status`, `depths_run` and `errors` from Dev Trace's `meta`. A calling skill that reads only the interface fields ignores them; `artemis:enrich` uses them for its confidence labels and source column.

## Where it runs

Dev Trace is a command-line tool, so this adapter needs a shell: Claude Code, Cowork with a shell, or the self-hosted artemis-agent runner. In Claude chat, or anywhere without a shell, say in one line "Dev Trace needs a shell, which this session does not have; using the GitHub enrichment adapter instead." and hand the call to `enrichment-github` (free), or to `enrichment-treg` when the workspace has Treg connected and the skill's paid-lookup rules allow it.

## Field mapping

The mapping between the interface's fields and this tool's fields lives in Quiver, in the workspace's integrations config under `integrations.enrichment.dev-trace`, filled in by `/artemis:onboarding`. Read it before the first call. Never hard-code a workspace's field names here.

The free layers need no config: when the mapping is missing, run them from the checkout the host has (or the pinned clone under "Install, pinned") and treat `paid_layers` as empty. Only the paid layers read the config.

| Config key | Holds | Used by |
|---|---|---|
| `checkout` | Path to the Dev Trace checkout on the host, pinned to commit `c7b4bcd` | all calls |
| `paid_layers` | Comma-separated paid layers the workspace allows: `hunter`, `tabstack`, `sixtyfour`; empty means free layers only | all calls |
| `usd_per_credit_hunter`, `usd_per_credit_tabstack`, `usd_per_credit_sixtyfour` | The workspace's price per vendor credit, from its own plan, used for the spend estimate | paid layers |

The rule this adapter applies, in code it runs, not in the config: the dev-trace field it reads for each interface field is fixed in the mapping table under Calls.

## Calls

### Install, pinned

Dev Trace has no dependencies and no install step (Node 18 or newer). Its README documents cloning the repository and running the script; there is no package to run with `npx`. Clone once to the `checkout` path and pin it:

```bash
git clone https://github.com/built-for-devs/dev-trace-skill "$DEV_TRACE_DIR"
git -C "$DEV_TRACE_DIR" checkout --quiet c7b4bcd1c8b5388f54c753df100e243a358f8b36
node --check "$DEV_TRACE_DIR/scripts/dev-trace.mjs"
```

Before each run, check the pin: `git -C "$DEV_TRACE_DIR" rev-parse HEAD` must print `c7b4bcd1c8b5388f54c753df100e243a358f8b36`. When it does not, stop and say the checkout moved off the pinned commit.

Docs: https://github.com/built-for-devs/dev-trace-skill#quick-start

### Auth and keys

Keys come from the host's environment, never from the config, a file in the conversation or the checkout. Dev Trace also reads a `.env` file from the checkout root or `scripts/`; the adapter refuses to run when either exists (`test ! -e "$DEV_TRACE_DIR/.env" && test ! -e "$DEV_TRACE_DIR/scripts/.env"`), so the only keys in play are the ones the adapter passes.

| Variable | Layer | Free or paid |
|---|---|---|
| `GITHUB_TOKEN` | Depth 2 GitHub (raises the rate limit from 60 to 5,000 requests an hour) | free, always passed when the host has it |
| `HUNTER_API_KEY` | Depth 1 verification (0.5 credit) and depth 4 person enrichment (0.2 credit) | paid |
| `TABSTACK_API_KEY` | Depth 3 company extract (50 credits) and the cited bio (250 credits in `fast` mode) | paid |
| `SIXTYFOUR_API_KEY` | Depth 5, only with `--deep` (tier `low` 1 credit, `medium` 20, `high` 40) | paid, a person's decision every time |

Credit figures are the vendors' published ones as Dev Trace's README lists them.

Docs: https://github.com/built-for-devs/dev-trace-skill#keys and https://github.com/built-for-devs/dev-trace-skill#spend

### `email_or_domain_to_profile` with `email`, free layers

The default call. No vendor key reaches the engine, so no vendor is billed:

```bash
env -u HUNTER_API_KEY -u TABSTACK_API_KEY -u SIXTYFOUR_API_KEY -u DEV_TRACE_ALLOW_DEEP \
  node "$DEV_TRACE_DIR/scripts/dev-trace.mjs" "<email>" --max-depth 2 --no-bio
```

It runs depth 0 (syntax, MX record, disposable list), depth 1 (Gravatar, and the homepage title and description for a company domain) and depth 2 (GitHub email search and public profile). Output is one JSON object on stdout: `meta` and `profile`. Dev Trace sends the SHA-256 hash of the address to Gravatar and the address itself to GitHub's user search; only look up addresses the calling skill was given to enrich.

### `email_or_domain_to_profile` with `email`, paid layers

A paid layer runs only when all of these hold:

1. The layer is in `paid_layers` and its key is in the host's environment.
2. The enrichment cap allows it (conventions section 10): `get_integrations(category: "enrichment")`, `fields.cap_usd_per_run`, and the calling run's total paid estimate across every category (Treg, enrichment, AI visibility) stays under the largest single cap the workspace set. The calling skill passes that total; without it, treat the paid layer as over the cap. Estimate before the run: credits per address times addresses times `usd_per_credit_<vendor>`. Under that cap, the cap is a standing approval and the layer runs, with the estimate, the cap and the actual credits in the run's finding and the coverage line. At or over the cap, or with no cap set or no price per credit in the config, the paid layer does not run; return the free result and report the estimate, so the calling skill raises its `yes_no` spend decision. That decision's action is `{ "skill": "enrich", "params": { "carry": "paid-lookups", "artifact_id": "<id>", "layers": ["hunter"], "estimate_usd": 0.0 } }`; on a yes this adapter runs exactly the named layers for that batch. Every path, the cap or a yes, stops paid calls at 1.5 times the estimate it was approved on.

Pass only the approved keys. Hunter only: add `HUNTER_API_KEY` and use `--max-depth 4 --no-bio` (depth 3 needs Tabstack and is skipped without its key). Tabstack: add `TABSTACK_API_KEY`; leave `--no-bio` on unless the bio's 250 credits were in the estimate. Never raise `--bio-mode` above `fast`.

**SixtyFour (`--deep`) is never automatic.** It runs only after a `yes_no` decision answered yes by a person, naming the address, the tier (`low` unless the person chose another) and the estimate in credits and dollars, with the action `{ "skill": "enrich", "params": { "carry": "deep-lookup", "email": "<address>", "tier": "low" } }`. The per-run cap is not a standing approval for this layer. On that yes, and for that one invocation only, run with `SIXTYFOUR_API_KEY` and `DEV_TRACE_ALLOW_DEEP=1` in the command's own environment and `--deep --tier <tier>`. Never set `DEV_TRACE_ALLOW_DEEP` in the host's standing environment. Dev Trace also refuses `--deep` for a disposable address or a domain with no MX record and records why in `meta.errors`.

### `email_or_domain_to_profile` with `domain`

Dev Trace takes an email address only. Return `{ "error": "unsupported", "detail": "Dev Trace looks up an email address, not a domain. Use enrichment-github (free) or enrichment-treg for a domain." }`. Never build an address from a domain to make a lookup run.

### Mapping the output

1. **Nothing found.** When `profile` is empty, return `{}` with `match_status`, `depths_run` and `errors`.
2. **Kind.** `person`, except when the address's local part is a role mailbox (`info`, `hello`, `support`, `sales`, `contact`, `team`, `admin`, `security`, `press`, `billing`, `careers`, `jobs`, `office`, `noreply`): then `kind` = `company`, and everything Dev Trace found by matching the address to an account is dropped: the person fields (`name`, `role`, `location`) and the links (`social_*`, `website`). A role mailbox's GitHub or Gravatar match is an account that lists that address, not the company's identity. The company fields (`company_name`, `company_domain`, `company_location`) stay.
3. **Interface fields**, each from the Dev Trace field named, and each copied with its envelope into `fields`:

| Interface field | Dev Trace field (`profile.<key>.value`) |
|---|---|
| `name` | `name` for a person; `company_name` for a company |
| `title` | `role` |
| `company` | `company_name` |
| `domain` | `company_domain` |
| `location` | `location` for a person; `company_location` for a company |
| `links.github` | `social_github` |
| `links.linkedin` | `social_linkedin` |
| `links.x` | `social_twitter`, rewritten from `twitter.com` to `x.com` |
| `links.website` | `website` |

A field Dev Trace did not return is null, and has no entry in `fields`.
4. **Source.** `source` = `dev-trace`. The per-field `sources` (`gravatar`, `domain`, `github`, `hunter`, `tabstack`, `sixtyfour`) stay in `fields`.
5. **Confidence.** From `meta.match_status`: `probable` is `medium`; `unverified_candidates` is `low`, and the result is a candidate, never a confirmed identity; `verified` is `high` when at least one identity field (`name`, `role` or `github_login`) came from Gravatar, GitHub, Hunter or SixtyFour, else `low`, because Dev Trace sets `verified` from Hunter's mailbox check alone. A field whose envelope has a `conflict` is never described as confirmed; the calling skill shows both values and their sources.

## Rate limits

GitHub's search allows 10 requests a minute without a token and 30 with one; the user API 60 an hour without a token and 5,000 with one. Hunter, Tabstack and SixtyFour apply their own plan limits. Dev Trace records a limited layer in `meta.rate_limited` and keeps going; it never aborts on one layer.

At the limit the adapter stops the current batch, returns what it has, and reports which layer was limited. Run addresses one at a time; never in parallel against the free GitHub limit.

Docs: https://github.com/built-for-devs/dev-trace-skill#output and https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api

## Errors

- **401 or 403:** stop. Say which service refused and that its connection needs to be renewed. In the agent this pauses the job (spec, "Auth failures"). Dev Trace reports a refused layer in `meta.errors`, for example `hunter-verify: HTTP 401`; a refused paid layer stops that layer only, and the adapter says which key needs renewing.
- **429 or a documented limit:** stop the current operation and report the limit. The agent's carry-out backs off; a session reports the limit and the reset time when the tool gives one. Dev Trace lists limited layers in `meta.rate_limited`.
- **Not found:** return an empty result, never a guessed one. An empty `profile` returns `{}`.

Exit status 2 with a usage line means the address argument was missing. A nonzero exit with no JSON on stdout is a failed run: report the first line of stderr and return no result.

## Data handling

Return ids and the fields the interface names. Never copy a contact record, an email body or any other payload into an artifact, a log or memory unless the calling skill's deliverable needs that field.

This adapter returns the interface fields and their Dev Trace envelopes, nothing else from `profile`. It never returns `avatar`, `bio`, `phone`, `email_found`, `github_followers`, Gravatar's other `social_<service>` accounts or `meta.verification`, and it never writes Dev Trace's raw JSON to a file (`--json` is not used). The output holds the address that was looked up; keep it out of logs.
