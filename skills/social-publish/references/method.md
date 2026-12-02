# Method detail

## Preflight checks

| Check | Passes when | On failure, the error text |
|---|---|---|
| Decision status | `answered` | skipped, not completed |
| Answer | yes | skipped, not completed |
| Action skill | `social-publish` | skipped, not completed |
| Parameters | `artifact_id`, `post_id`, `platform`, `mode` present; `scheduled_at` present for `schedule` | "Missing parameter: <name>" |
| Adapter | `social` adapter connected and supports the platform | "No social tool supports <platform>" |
| Text match | artifact post starts with the opening line quoted in the decision summary | "Draft changed after approval" |
| Length | X 280 characters or fewer for a standard account; LinkedIn 3,000 or fewer | "Over the <platform> limit by <n> characters" |
| Links | exactly one, with `utm_source`, `utm_medium`, `utm_campaign`, `utm_content` | "Link count or UTMs wrong" |
| Vocabulary | no `wordsToAvoid` word | "Contains a word the brand avoids: <word>" |
| Time | `scheduled_at` is after the current time | "Scheduled time had passed" |

A decision skipped for status, answer or action is reported in the run output and is not completed. A decision that fails any check after those is completed with the error, so the person sees it on the Decisions page.

## Idempotency

A decision is carried out once. The decision's status moves from `answered` to `done` or `failed` when `complete_decision` is called, and that is the only guard. After a send, call `complete_decision` before any other write. If `complete_decision` itself fails twice, print the result URL in the session with "Decision not completed: <error>" so the post is not sent again by hand.

## Ordering

Several answered decisions run in order of `scheduled_at`, earliest first, with `post` mode first. Two posts on the same platform less than 20 minutes apart both go out; the skill reports the gap and does not move either.

## The adapter result

| Mode | `result_url` is |
|---|---|
| post | the URL of the live post |
| schedule | the URL the social tool gives for the scheduled item (a Typefully or Buffer draft link, or the platform's scheduled-post link) |

## Distribution record

Call `add_distribution` with the content item's id, `channel` set to the platform, and the post URL. Skip it when `content_id` is absent from the action params.
