---
name: social-linkedin
description: "Adapter: LinkedIn for the social interface. Load when an Artemis skill needs social and the workspace's integrations config names LinkedIn. Not for direct use."
metadata:
  artemis-adapter-category: "social"
  artemis-adapter-tool: "linkedin"
  artemis-adapter-operations: "schedule, post"
  artemis-adapter-connector: "LinkedIn Marketing REST API, https://api.linkedin.com/rest (Posts API, Images API, Comments API)"
---

# LinkedIn adapter for social

Load `artemis:conventions` first. A core skill calls this adapter; a person never runs it directly.

## Interface

Every adapter in the `social` category implements the same operations with the same inputs and outputs, so a core skill never knows which tool is behind it.

| Operation | Inputs | Returns |
|---|---|---|
| `schedule` | `account_id`, `text`, `media_urls` (optional), `scheduled_at` | `{ post_id, status, scheduled_at, url }` |
| `post` | `account_id`, `text`, `media_urls` (optional), `reply_to` (post id, optional) | `{ post_id, status, url }` |

An operation the tool's API cannot do stays in the table and returns `{ "error": "unsupported", "detail": "<reason>" }`; the calling skill stops at that step.

## Field mapping

The mapping between the interface's fields and this tool's fields lives in Quiver, in the workspace's integrations config under `integrations.social.linkedin`, filled in by `/artemis:onboarding`. Read it before the first call. Never hard-code a workspace's field names here.

When the mapping is missing, stop and say: "LinkedIn is connected but not mapped. Run `/artemis:onboarding` to map its fields."

| Config key | Holds | Used by |
|---|---|---|
| `api_version` | The `Linkedin-Version` header value in `YYYYMM` format, for example `202611` | `post` |
| `accounts` | Map of interface `account_id` to the author URN (`urn:li:organization:<id>` or `urn:li:person:<id>`) | `post` |

## Calls

### Auth

Every call sends `Authorization: Bearer $LINKEDIN_ACCESS_TOKEN`, `Linkedin-Version: <api_version>` and `X-Restli-Protocol-Version: 2.0.0`. The token is an OAuth 2.0 access token held in the host's environment. Posting as an organization needs `w_organization_social`; posting as a member needs `w_member_social`; commenting needs `w_organization_social_feed` or `w_member_social_feed`.

Docs: https://learn.microsoft.com/en-us/linkedin/marketing/community-management/shares/posts-api?view=li-lms-2026-11

### schedule

Not supported by LinkedIn's API: the Posts API accepts only `PUBLISHED` as `lifecycleState` when a post is created and documents no field that sets a publish time. Return `{ "error": "unsupported", "detail": "LinkedIn's Posts API cannot create a post for a set time; lifecycleState accepts only PUBLISHED on creation." }`.

Docs: https://learn.microsoft.com/en-us/linkedin/marketing/community-management/shares/posts-api?view=li-lms-2026-11

### post

Run only on a decision answered yes or by the calling skill's declared carry-out; the calling skill completes the decision.

Text post, with or without one image: `POST https://api.linkedin.com/rest/posts`.

1. Resolve `account_id` to the author URN through `accounts`.
2. If `media_urls` has one image URL (JPG, PNG or GIF), upload it first:
   1. `POST https://api.linkedin.com/rest/images?action=initializeUpload` with body `{ "initializeUploadRequest": { "owner": "<author URN>" } }`. The response `value` holds `uploadUrl` and `image` (`urn:li:image:<id>`).
   2. Download the image from the URL and `PUT` the bytes to `uploadUrl` with the `Authorization` header. A `201` means the bytes are stored.
   3. Optionally `GET https://api.linkedin.com/rest/images/<image urn>` and continue when `status` is `AVAILABLE`.
3. Create the post with body fields: `author` (the author URN), `commentary` (the interface `text`), `visibility` `PUBLIC`, `distribution` `{ "feedDistribution": "MAIN_FEED", "targetEntities": [], "thirdPartyDistributionChannels": [] }`, `lifecycleState` `PUBLISHED`, `isReshareDisabledByAuthor` `false`, and for an image `content` `{ "media": { "id": "<image urn>" } }`.
4. A `201` response has an empty body. The post id (`urn:li:share:<id>` or `urn:li:ugcPost:<id>`) is in the `x-restli-id` response header.
5. Return `post_id` as that header value, `status` as `published`, and `url` as `https://www.linkedin.com/feed/update/<post_id>/`.

More than one entry in `media_urls`, or a video or document URL: return `{ "error": "unsupported", "detail": "This adapter publishes text posts and single-image posts only." }`. The Posts API has separate MultiImage, Videos and Documents APIs that this adapter does not call.

Reply: when `reply_to` is a post URN, call `POST https://api.linkedin.com/rest/socialActions/<reply_to>/comments` with body `{ "actor": "<author URN>", "object": "<reply_to>", "message": { "text": "<text>" } }`. A comment on a comment adds `parentComment` (the comment URN) and uses the comment URN in the path. The new comment id is in the `x-restli-id` response header. Return `post_id` as the comment URN `urn:li:comment:(<reply_to>,<id>)`, `status` as `published` and `url` as the parent post url. A reply with `media_urls` returns `unsupported` with detail "Replies are text only."

Docs: https://learn.microsoft.com/en-us/linkedin/marketing/community-management/shares/posts-api?view=li-lms-2026-11
Docs (upload): https://learn.microsoft.com/en-us/linkedin/marketing/community-management/shares/images-api?view=li-lms-2026-11
Docs (upload bytes): https://learn.microsoft.com/en-us/linkedin/marketing/community-management/shares/vector-asset-api?view=li-lms-2026-11
Docs (reply): https://learn.microsoft.com/en-us/linkedin/marketing/community-management/shares/comments-api?view=li-lms-2026-11

## Rate limits

LinkedIn rate limits are a daily count per application and per member, reset at midnight UTC. Standard limits are not published; they are listed per endpoint in the Analytics tab of the app in the LinkedIn Developer Portal, and an endpoint appears there after one call to it. At the limit LinkedIn returns `429`: stop the current operation, report the endpoint and that the daily window resets at midnight UTC. The comment endpoint also documents a one-minute member creation throttle that returns `429`.

Docs: https://learn.microsoft.com/en-us/linkedin/shared/api-guide/concepts/rate-limits

## Errors

- **401 or 403:** stop. Say which service refused and that its connection needs to be renewed. In the agent this pauses the job (spec, "Auth failures").
- **429 or a documented limit:** stop the current operation and report the limit. The agent's carry-out backs off; a session reports the limit and the reset time when the tool gives one.
- **Not found:** return an empty result, never a guessed one.
- **400:** the body names a code such as `INVALID_URN_TYPE`, `MISSING_FIELD`, `INVALID_VALUE_FOR_FIELD` or `FIELD_LENGTH_TOO_LONG`. Report the code and field; do not retry with changed content.
- **403 `ACCESS_DENIED`:** the scope is missing or the member lacks the company page role (ADMINISTRATOR, DIRECT_SPONSORED_CONTENT_POSTER or CONTENT_ADMIN).
- **409 `CONFLICT`:** retry the request once.
- **422, 500, 503:** report the status; retry a `503` once.

Docs: https://learn.microsoft.com/en-us/linkedin/marketing/community-management/shares/posts-api?view=li-lms-2026-11

## Data handling

Return ids and the fields the interface names. Never copy a contact record, an email body or any other payload into an artifact, a log or memory unless the calling skill's deliverable needs that field.

This category returns post ids, status, the scheduled time and the post url. It never copies post text back out of the API, image bytes, access tokens or profile data.
