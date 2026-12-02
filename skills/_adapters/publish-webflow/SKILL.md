---
name: publish-webflow
description: "Adapter: Webflow for the publish interface. Load when an Artemis skill needs publish and the workspace's integrations config names Webflow. Not for direct use."
metadata:
  artemis-adapter-category: "publish"
  artemis-adapter-tool: "webflow"
  artemis-adapter-operations: "open_pr_to_repo_path, create_cms_entry"
  artemis-adapter-connector: "Webflow Data API v2 CMS items, https://api.webflow.com/v2"
---

# Webflow adapter for publish

Load `artemis:conventions` first. A core skill calls this adapter; a person never runs it directly.

## Interface

Every adapter in the `publish` category implements the same operations with the same inputs and outputs, so a core skill never knows which tool is behind it.

| Operation | Inputs | Returns |
|---|---|---|
| `open_pr_to_repo_path` | `repo`, `base_branch`, `branch`, `path`, `content`, `title`, `body`, `draft` (boolean) | `{ pr_number, url, branch }` |
| `create_cms_entry` | `collection`, `fields` (object with at least `title`, `slug`, `body`), `status` (draft or published) | `{ entry_id, url, status }` |

An operation the tool's API cannot do stays in the interface and returns `{ "error": "unsupported", "detail": "<reason>" }`; the calling skill stops at that step and says what would unlock it.

## Field mapping

The mapping between the interface's fields and this tool's fields lives in Quiver, in the workspace's integrations config under `integrations.publish.webflow`, filled in by `/artemis:onboarding`. Read it before the first call. Never hard-code a workspace's field names here.

When the mapping is missing, stop and say: "Webflow is connected but not mapped. Run `/artemis:onboarding` to map its fields."

| Config key | Holds | Used by |
|---|---|---|
| `collection_ids` | Map from an interface `collection` name to a Webflow collection id. | `create_cms_entry` |
| `field_map` | Per collection, a map from an interface field (`title`, `slug`, `body`, and any other key in `fields`) to the Webflow field slug in that collection's schema. `title` maps to `name`, the field Webflow requires. | `create_cms_entry` |
| `item_url_template` | The public URL pattern for an item, for example the site domain plus the collection path plus `{slug}`. Webflow's response carries no public URL. | `create_cms_entry` |

## Calls

### Auth

Send `Authorization: Bearer $WEBFLOW_API_TOKEN` and `Content-Type: application/json`. The token needs the `CMS:write` scope.

Docs: https://developers.webflow.com/data/reference/cms/collection-items/staged-items/create-item

### open_pr_to_repo_path

Not supported by Webflow's API: Webflow's Data API manages sites and CMS items and has no repository, branch or pull request resource. Docs: https://developers.webflow.com/data/reference/cms/collection-items/staged-items/create-item

Return `{ "error": "unsupported", "detail": "Webflow has no repositories or pull requests; use a repo publish adapter" }`.

### create_cms_entry

Run only on a decision answered yes or by the calling skill's declared carry-out; the calling skill completes the decision.

`collection` resolves to `{collection_id}` through `collection_ids`. A collection with no entry stops the call with an error naming it.

Body for both forms: the single-item shape, with `fieldData` at the top level. `fieldData` must carry `name` and `slug`; every other key must match the collection's schema, so each key of `fields` goes through `field_map`. A key with no mapping is dropped and named in the result's notes. Sending `fieldData` together with `items` returns 400, so the adapter never sends `items`.

- **status draft:** `POST https://api.webflow.com/v2/collections/{collection_id}/items` with `{ "isArchived": false, "isDraft": true, "fieldData": { the mapped fields } }`. The item is a draft. `isDraft` defaults to true. Webflow answers 202.

  Docs: https://developers.webflow.com/data/reference/cms/collection-items/staged-items/create-item

- **status published:** `POST https://api.webflow.com/v2/collections/{collection_id}/items/live` with `{ "isArchived": false, "isDraft": false, "fieldData": { the mapped fields } }`. Webflow answers 202.

  Docs: https://developers.webflow.com/data/reference/cms/collection-items/live-items/create-item-live

Both calls take the optional query parameter `skipInvalidFiles` (default true); the adapter sends `skipInvalidFiles=false` so an invalid file fails the whole request instead of being dropped silently.

Response fields: `id`, `lastPublished`, `lastUpdated`, `createdOn`, `fieldData`, and optionally `cmsLocaleId`, `isArchived`, `isDraft`. Return `{ entry_id: id, url: <item_url_template with {slug} replaced by fieldData.slug>, status }`, with `status` set to `published` when the live endpoint answered 202 and to `draft` otherwise. The vendor's page for the single-item create documents Create Items (`/collections/{collection_id}/items` with an `items` array) as the call to use when one item must exist in several locales; this adapter creates one item in one locale. No pagination.

Webflow does not report the public URL; `url` is built from the config and is not verified by a read of the live site.

## Rate limits

Webflow documents 60 requests per minute on Starter and Basic plans, 120 on CMS, eCommerce and Business plans, and a custom limit on Enterprise, counted per API key. Responses carry `X-RateLimit-Limit`, `X-RateLimit-Remaining` and, at the limit, `Retry-After` (typically 60 seconds) with HTTP 429 and the error code `too_many_requests`.

Docs: https://developers.webflow.com/data/reference/rate-limits

At the limit, stop the operation and report it with the `Retry-After` value.

## Errors

- **401 or 403:** stop. Say which service refused and that its connection needs to be renewed. In the agent this pauses the job (spec, "Auth failures"). Webflow documents 401 as an invalid token or no access to the resource.
- **429 or a documented limit:** stop the current operation and report the limit. The agent's carry-out backs off; a session reports the limit and the reset time when the tool gives one.
- **Not found:** return an empty result, never a guessed one. Webflow answers 404 for an unknown collection.
- **400:** the body was malformed, for example `fieldData` sent with `items`. Return the response's `message` and `details` as the error detail.
- **500:** return the error as the detail; retry at most twice.

Webflow error bodies carry `code`, `message`, `externalReference` and `details`.

## Data handling

Return ids and the fields the interface names. Never copy a contact record, an email body or any other payload into an artifact, a log or memory unless the calling skill's deliverable needs that field.

This category returns the entry id, its URL and its status. It never copies the body text or the token into a log or memory.
