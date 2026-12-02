---
name: publish-quiver
description: "Adapter: Quiver for the publish interface. Load when an Artemis skill needs publish and the workspace's integrations config names Quiver. Not for direct use."
metadata:
  artemis-adapter-category: "publish"
  artemis-adapter-tool: "quiver"
  artemis-adapter-operations: "open_pr_to_repo_path, create_cms_entry"
  artemis-adapter-connector: "Quiver MCP content tools (save_content, update_content, add_distribution), the Quiver connector (https://www.quivergtm.dev/api/mcp)"
---

# Quiver adapter for publish

Load `artemis:conventions` first. A core skill calls this adapter; a person never runs it directly.

## Interface

Every adapter in the `publish` category implements the same operations with the same inputs and outputs, so a core skill never knows which tool is behind it.

| Operation | Inputs | Returns |
|---|---|---|
| `open_pr_to_repo_path` | `repo`, `base_branch`, `branch`, `path`, `content`, `title`, `body`, `draft` (boolean) | `{ pr_number, url, branch }` |
| `create_cms_entry` | `collection`, `fields` (object with at least `title`, `slug`, `body`), `status` (draft or published) | `{ entry_id, url, status }` |

An operation the tool's API cannot do stays in the interface and returns `{ "error": "unsupported", "detail": "<reason>" }`; the calling skill stops at that step and says what would unlock it.

## Field mapping

The mapping between the interface's fields and this tool's fields lives in Quiver, in the workspace's integrations config under `integrations.publish.quiver`, filled in by `/artemis:onboarding`. Read it before the first call. Never hard-code a workspace's field names here.

When the mapping is missing, stop and say: "Quiver is connected but not mapped. Run `/artemis:onboarding` to map its fields."

| Config key | Holds | Used by |
|---|---|---|
| `collection_types` | Map from an interface `collection` name to a Quiver `content_type` (one of blog_post, case_study, landing_page, changelog, newsletter, social_thread, video_script, doc, other). | `create_cms_entry` |
| `default_content_type` | The `content_type` used when `collection` has no entry in `collection_types`. | `create_cms_entry` |
| `field_map` | Map from an interface field name in `fields` to a `save_content` parameter, for example `summary` to `excerpt`. Keys not listed pass through when `save_content` has a parameter of the same name. | `create_cms_entry` |
| `default_author` | The `author` sent when `fields` has none. | `create_cms_entry` |
| `distribution_channel` | The channel name `add_distribution` records for the live URL, one of website, dev_to, hashnode, medium, newsletter, linkedin, twitter, youtube, other. | the follow-up distribution record |

## Calls

### Auth

No header or environment variable. The calls are MCP tool calls on the Quiver connector: Quiver's MCP at https://www.quivergtm.dev/api/mcp, OAuth sign-in. When the Quiver tools are missing or return 401, stop and say: "The Quiver connector is not connected. Add Quiver's MCP as a connector in Claude (https://www.quivergtm.dev/api/mcp, OAuth sign-in with your Quiver account, then pick the workspace), then run `/artemis:onboarding`."

Docs: the tool definitions the Quiver connector lists for `save_content`, `update_content` and `add_distribution`. Quiver publishes no separate REST reference for these tools that this adapter relies on.

### open_pr_to_repo_path

Not supported by Quiver's API: Quiver's content tools store content records and have no repository, branch or pull request tool; the connector's tool list shows none. Docs: the Quiver connector's tool list (`save_content`, `update_content`, `add_distribution`).

Return `{ "error": "unsupported", "detail": "Quiver stores content records and cannot open a pull request; use a repo publish adapter" }`.

### create_cms_entry

Run only on a decision answered yes or by the calling skill's declared carry-out; the calling skill completes the decision.

MCP tool `save_content`. Required parameters: `title` and `body` (markdown). Optional parameters: `slug` (generated when omitted), `content_type` (default `blog_post`), `author`, `excerpt`, `meta_title`, `meta_description`, `og_title`, `og_description`, `og_image_url`, `canonical_url`, `target_keyword`, `secondary_keywords` (list), `tags` (list), `campaign_id`, `campaign_name`.

Mapping:

- `collection` selects `content_type` through `collection_types`, else `default_content_type`. The value must be one of the nine types above; any other value stops the call with an error naming the collection.
- `fields.title`, `fields.slug` and `fields.body` become `title`, `slug` and `body`. Other keys in `fields` map through `field_map` onto the optional parameters. A key with no mapping and no matching parameter is dropped and named in the result's notes.
- `status`: `save_content` always saves a draft, and Quiver's tool description says a person promotes it to published in the Quiver app. For `status: draft` the adapter returns `status: "draft"`. For `status: published` it still saves the draft, returns `status: "draft"` and states in the detail that a person publishes it in the Quiver app. The adapter never reports `published`.
- Response: the created piece with its public API URL. Return `{ entry_id: <the piece's id>, url: <that public API URL>, status: "draft" }`.

To change an entry already saved, the calling skill uses `update_content` (parameters `content_id` or `slug` to locate the piece, plus any field to change). It cannot change the piece's status, and `new_slug` on a published piece changes its public URL.

This adapter never makes a piece live, so a `live: true` request still returns a draft, and the calling skill completes its decision with the draft's URL and tells the person to mark the piece published in the Quiver app (no tool can). Once the piece is live and its URL is known, the calling skill records it with `update_content(content_id, canonical_url: <live url>, published_at: <ISO 8601 time>)`, and may add a distribution record with `add_distribution`: required `channel` and `url`; optional `content_id` or `slug`, `status` (default `planned`) and `notes`. Distribution is a record of where the content went live; it publishes nothing.

Docs: the tool definitions the Quiver connector lists for `save_content`, `update_content` and `add_distribution`.

## Rate limits

The Quiver tool definitions state no numeric limit, and no Quiver page I could verify documents one. At a 429 or any limit message, stop the operation and report it with the reset time when the connector gives one.

## Errors

- **401 or 403:** stop. Say which service refused and that its connection needs to be renewed. In the agent this pauses the job (spec, "Auth failures").
- **429 or a documented limit:** stop the current operation and report the limit. The agent's carry-out backs off; a session reports the limit and the reset time when the tool gives one.
- **Not found:** return an empty result, never a guessed one.
- **Rejected content type or missing required parameter:** stop and return the tool's error message as the detail. Never retry with a different `content_type`.

## Data handling

Return ids and the fields the interface names. Never copy a contact record, an email body or any other payload into an artifact, a log or memory unless the calling skill's deliverable needs that field.

This category returns the entry id, its URL and its status. It never copies the body text into a log or memory.
