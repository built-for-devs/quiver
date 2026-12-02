# Publish record template

The skeleton every run of `content-publish` fills. It is the PR description or the CMS entry's notes, and it is printed in the session. Each section has four parts: **Purpose**, **Length**, **Structure** and **Voice notes**.

## Title block

- **Purpose:** tells the reviewer what was published, where and on whose approval.
- **Length:** 20 to 40 words.
- **Structure:** `# Publish record: <title>`, then one line: target (`pr` or `cms`), date, decision id, Quiver content link.
- **Voice notes:** no tagline, no adjectives.

## 1. Approval

- **Purpose:** the reviewer sees that the publish was approved and unchanged since.
- **Length:** 40 to 120 words.
- **Structure:**

  | Check | Result | Source |
  |---|---|---|

  Rows: decision answered yes, answered by and when; action skill; content unchanged since the decision; target path or slug free; adapter used.
- **Voice notes:** results are `pass` or `fail: <reason>`; the source is an id or link.

## 2. What was published

- **Purpose:** the reviewer checks the output against the plan.
- **Length:** 60 to 200 words.
- **Structure:**

  | Field | Value |
  |---|---|
  | Target | PR against `<repo>` or CMS collection `<name>` |
  | Path or slug | file path or entry slug |
  | Branch | `artemis/<slug>` for a PR |
  | Mode | open PR, draft entry or live entry |
  | Files | one row per file or asset |

  Then the score and the strongest evidence link, copied from the decision.
- **Voice notes:** values only; no commentary.

## 3. Result

- **Purpose:** the reader finds the live output and its status in one place.
- **Length:** 20 to 80 words.
- **Structure:** the result URL; what was read back (files changed, fields compared); the decision's final state (`done` with the URL, or `failed` with the error); whether `update_content` recorded `canonical_url` and `published_at` (live pieces only); the line asking the person to mark the piece published in Quiver.
- **Voice notes:** state that a PR is open and unmerged, or that an entry is a draft, in those words.

## Open decisions

- **Purpose:** what a person has to choose after the run.
- **Length:** 0 to 100 words.
- **Structure:** a numbered list, one per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
