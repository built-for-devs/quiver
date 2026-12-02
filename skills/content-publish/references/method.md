# Method detail

## The checks

| Check | Pass condition | If it fails |
|---|---|---|
| Status | `answered` | Stop. `pending`: say it is waiting for an answer. `done`: say it is already carried out. `failed`: ask whether to retry |
| Answer | plain yes | `no`: do nothing. `yes_with_changes`: stop; redraft belongs to `content-draft` |
| Action | `action.skill` is `content-publish` | Stop; name the skill the action names |
| Freshness | the content record's last update is not newer than the decision's creation | `complete_decision` with the error text in SKILL.md |
| Target | the path or slug does not exist | `complete_decision` with `<path or slug> already exists` |
| Adapter | a `publish` adapter is connected | `complete_decision` with `no publish adapter connected` |

## PR mapping

| Content field | Goes to |
|---|---|
| slug | file name `<slug>.md` under the blog path in the integrations config |
| title, description, tags, audience | front matter keys named in the integrations config; keys the config does not name are not written |
| body | file body, unchanged |
| score and evidence link | from the decision, into the PR description, not the file |

Branch name: `artemis/<slug>`. Commit message: `docs: add <title>`, for every content type, so the commit follows the conventional format. PR title: `Add post: <title>`. PR description: the publish record.

## CMS mapping

The integrations config names the collection and the field for each of title, slug, description, body, tags. Create the entry with those fields. Entries are drafts unless `action.params.live` is `true`.

## Recording a live piece

Only a piece live at a public URL is recorded on the content record:

```json
{ "content_id": "cnt_91", "canonical_url": "https://mossbank.dev/blog/pin-docs-to-release", "published_at": "2026-11-27T15:04:00Z" }
```

That is the whole `update_content` call. It never carries a status; the person marks the piece published in the Quiver app.

## Reading back

For a PR: list the changed files and compare their count and paths with the plan. For a CMS entry: fetch the entry and compare title, slug and body with the content record, character for character after trimming trailing whitespace.

## Failure messages

Write errors as `<step>: <what failed>: <what to do>`. Examples:

- `check freshness: content changed after the decision was created: redraft or re-raise the decision`
- `publish: branch artemis/pin-docs-to-release already exists: delete the branch or choose a new slug`
- `verify: PR changed 2 files, expected 1: close the PR and re-raise the decision`
