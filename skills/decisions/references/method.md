# Decisions method detail

## Answer grammar

| The person writes | Parsed as |
|---|---|
| "yes to 1 and 3" | D1 yes, D3 yes; every other item untouched |
| "1, 3 yes. 2 no" | D1 yes, D3 yes, D2 no |
| "all yes" | every `yes_no` item shown gets yes; `pick_one`, `answer` and `yes_with_changes` items are asked about one line each |
| "all as recommended" | every item shown gets its `recommend` value, yes or no or the option |
| "all as recommended except 4" | the same, with D4 untouched |
| "3: b", "3 option b", "go with the second one for 3" | D3 `pick_one`, option b |
| "4: we renamed the flag to --dry" | D4 `answer`, text "we renamed the flag to --dry" |
| "yes to 2 but drop the pricing line" | D2 `yes_with_changes`, note "drop the pricing line" |
| "approve the changelog post" | the single item whose question names the changelog post; ask when more than one matches |
| "no" with one item shown | that item no |
| "no" with several shown | ask which |

A `yes_no` item answered with a change note becomes `yes_with_changes`. A `pick_one` answered "yes" means its `recommend` option; read it back so the person sees which.

## The answer payload

```json
{ "choice": "yes" }
```

```json
{ "choice": "Monorepos, finally" }
```

```json
{ "text": "We renamed the flag to --dry in 4.2." }
```

```json
{ "choice": "yes", "note": "Drop the pricing line from the last paragraph." }
```

## Carry-out by type

| Type and answer | Run | Complete with |
|---|---|---|
| `yes_no` yes | `action.skill` carry-out with `action.params` and the decision id | result URL, or error plus a new `answer` decision |
| `yes_no` no | nothing | no result |
| `pick_one` | originating skill with the option | URL of what it produced |
| `answer` | originating skill with the text | URL of what it produced, or no result |
| `yes_with_changes` | originating skill with the note | the new decision's id |

The `action` object on a decision:

```json
{ "skill": "content-publish", "params": { "content_id": "cnt_91", "target": "changelog" } }
```

## Reserved actions (`action.skill: "decisions"`)

| `params.mode` | Carry-out | Complete with |
|---|---|---|
| `handoff` | print `params.text` and `params.target_url`; wait for the person to act and give back the link | the link |
| `set_status` | `update_artifact_status(params.artifact_id, params.status)` | the artifact URL |
| `adapter` | one call: the workspace's `params.adapter` adapter, operation `params.operation`, input `params.payload` (once per item for an array); then `mark_seen` when `params.seen` is present | the URL the adapter returns; for an id-only result, the decision's `artifact_url` with `note: "<operation> <id>"` |
| anything else | nothing | `error: "unknown action mode <mode>"` |

An `adapter` action, as a skill raises it:

```json
{
  "skill": "decisions",
  "params": {
    "mode": "adapter",
    "adapter": "crm",
    "operation": "upsert_company",
    "payload": { "domain": "northfield-freight.example", "name": "Northfield Freight Systems", "stage": "prospect", "source": "artemis:prospect-scan" }
  }
}
```

Steps for an `adapter` yes:

1. `get_integrations(category: params.adapter)`. When it returns `configured: false` or the session has no adapter for that tool, leave the decision `answered` and say which adapter would carry it out (method step 6).
2. Check `params.operation` against the category's operations in docs/ADAPTERS.md. An operation the category does not list: `complete_decision(id, error: "unknown operation <operation> for <adapter>")`.
3. Compare `params.payload` with the payload printed in the decision's `summary`. When they differ, or `payload` is missing: `complete_decision(id, error: "payload does not match the summary")` and call nothing.
4. Call the operation once with `params.payload` as it stands. When `payload` is an array, call it once per item, in order, one at a time. Never fill a blank, fix a value or add a field.
5. When `params.seen` is present (`{ "source": "<run-state source>", "keys": [ ] }`, one key per payload item in payload order), call `mark_seen(params.seen.source, <the keys at the positions whose call succeeded>)` after the calls. Skip it when every call failed. `seen` is not part of the payload and is not compared with the summary in step 3.
6. For an array, complete with the decision's `artifact_url` as `result_url` when it has one, and a `note` with the counts (created, updated, failed) and the ids of failed items; a failed item does not stop the rest. For one call, on success, `complete_decision(id, result_url: <the url the adapter returned>)`. For an operation that returns an id and no URL (`transactional` returns `message_id`), `complete_decision(id, result_url: <the decision's `artifact_url`>, note: "<operation> <id>")`, or with no `result_url` when the decision has no `artifact_url`, for example `note: "transactional msg_7f2c"`; when the id is null (Loops returns none), the note is `"<operation> accepted"`. `result_url` is only ever a URL an adapter or Quiver returned (`url`, `artifact_url`); never build or guess one. An id goes in `note`. On an adapter error, `complete_decision(id, error: <the adapter's error>)` and create one `answer` decision describing it, with `action.skill` set to the originating skill.

A CRM batch with `seen`, as `crm-sync` raises it:

```json
{
  "skill": "decisions",
  "params": {
    "mode": "adapter",
    "adapter": "crm",
    "operation": "upsert_contact",
    "payload": [
      { "email": "ana@tidewater.example", "name": "Ana Ruiz", "company_domain": "tidewater.example", "stage": "activated", "source": "newsletter" }
    ],
    "seen": { "source": "crm-sync", "keys": ["b1946ac92492d2347c6235b4d2611184"] }
  }
}
```

## Order and limits

Carry-outs run in list order, one at a time. Within a connector, one call at a time. On a 429 or a documented limit: stop that connector's carry-outs, leave its remaining decisions `answered`, and continue with decisions on other connectors. Report the reset time when the tool returns one.

## Without the decisions tools

When `list_decisions` doesn't exist, the decisions live as D-lines at the end of artifacts:

```
## Decisions
- D1 | yes_no | content-publish | Publish 'Lintwell 4.2' to the changelog as drafted? | recommend: yes | reason: matches the release notes | score: 8.6/10 | evidence: https://github.com/lintwell/lintwell/releases/tag/v4.2.0 | artifact: https://lintwell.quivergtm.dev/artifacts/art_330
```

Parse each line by the `|` separator. Answers can't be recorded; carry out a yes only after the person confirms that exact line in the session, and add a line to the artifact with `update_artifact` recording the answer and the result URL.
