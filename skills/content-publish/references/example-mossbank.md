# Example: Publish record for Mossbank

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Mossbank is an invented company: hosted documentation for open-source libraries, with versioned pages. Paths and ids are invented for this example.

## Title block

# Publish record: Pin your docs to a release

Target: pr · 27 Nov 2026 · Decision D-2291 · Quiver: content/msb-0058

## 1. Approval

| Check | Result | Source |
|---|---|---|
| Decision answered yes | pass: Priya Venkataraman, 27 Nov 2026 10:12 | D-2291 |
| Action skill is content-publish | pass | D-2291 action |
| Content unchanged since the decision | pass: record last updated 26 Nov 16:40, decision created 26 Nov 17:05 | content/msb-0058 |
| Target path free | pass: `content/blog/pin-docs-to-release.md` not in `mossbank/site` | repo listing |
| Adapter | publish (GitHub repo `mossbank/site`) | integrations config |

## 2. What was published

| Field | Value |
|---|---|
| Target | PR against `mossbank/site` |
| Path or slug | `content/blog/pin-docs-to-release.md` |
| Branch | `artemis/pin-docs-to-release` |
| Mode | open PR, not merged |
| Files | `content/blog/pin-docs-to-release.md` |

Planned and written:

| Item | Value |
|---|---|
| Commit message | `docs: add Pin your docs to a release` |
| PR title | `Add post: Pin your docs to a release` |
| Base branch | `main` |
| Reviewer requested | none; the repo's CODEOWNERS file assigns `content/blog/` to `@mossbank/editorial` |

Front matter written: `title`, `description`, `tags`, `audience`. The integrations config names no other keys. The score and the evidence link from the decision are in this PR's description, not in the file.

Score 8.7 of 10. Strongest evidence: research entry R-142 (maintainer interviews).

## 3. Result

PR: https://github.com/mossbank/site/pull/318 (open, unmerged).

Read back through the adapter:

| Check | Expected | Found |
|---|---|---|
| Files changed | 1 | 1 (`content/blog/pin-docs-to-release.md`) |
| Front matter keys | title, description, tags, audience | title, description, tags, audience |
| Body equals the content record | yes | yes, after trimming trailing whitespace |
| Branch | `artemis/pin-docs-to-release` | `artemis/pin-docs-to-release` |

Decision D-2291 completed with the PR URL. Content record not updated: the PR is open, so there is no live URL for `canonical_url` or `published_at`. When the PR is merged and the page is live, mark 'Pin your docs to a release' published in Quiver; no tool can set a piece's status.

## Open decisions

1. Merge PR 318? Recommend: yes, after the site's preview build passes. A person merges; this skill does not.
2. Skipped: adding the post to the homepage featured list. Reason: the action named one file, and the featured list is a different file with its own decision.
