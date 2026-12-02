# Method detail

## The candidate score

Ten points, four parts.

| Part | Points | How to score |
|---|---|---|
| Performance | 0 to 4 | Rank the audience's published posts by the workspace's primary metric from `get_content_metrics`. Top tenth: 4. Top quarter: 3. Top half: 2. Else: 0 |
| Evergreen | 0 to 3 | 3: no dated references, no version numbers, claims all in `proofPoints`. 2: one dated reference. 1: several. 0: the post is about an event or release |
| Format gap | 0 to 2 | 2: no derived piece in any format. 1: one derived format exists. 0: two or more |
| Recency of last recycle | 0 to 1 | 1: never recycled, or last recycled more than 90 days ago. 0 otherwise |

Threshold: 6. A post below 6 is not a candidate. A post with Evergreen 0 is never a candidate, whatever its score; it is a refresh task if it ranks in the top quarter.

When the workspace logs no metrics for a post, Performance is 0 and the coverage line says so.

## Formats

| From | To | Shape | Length |
|---|---|---|---|
| `blog_post` | `social_thread` | Claim, one supporting point per post, one example, one link at the end | 5 to 9 posts, 40 to 70 words each |
| `blog_post` | `doc` | A task-oriented page: prerequisites, numbered steps, expected results, troubleshooting | 400 to 1,000 words |
| `blog_post` | `video_script` | Hook, problem on screen, demonstration steps with what to say and show, close | 300 to 600 spoken words |
| `blog_post` | `newsletter` | A block: the finding, one detail, one link | 80 to 150 words |
| `doc` | `blog_post` | The reasoning behind the steps, with the steps as one worked example | 900 to 1,400 words |
| `social_thread` | `blog_post` | Only when the thread's replies and metrics show demand for depth | 900 to 1,400 words |

## The freshness check

For each candidate, list: every product behaviour stated, every number, every dated reference, every named tool or version. Check each against `proofPoints`, current documentation (a repo or pages the person supplied) or context. One failed check is enough to move the candidate to a refresh task. The task text names the claim that changed and the source that now says otherwise.

## What is new

A recycled piece must carry one thing the source did not: for a thread, a sharper claim in the first post; for a doc, a numbered procedure the post only described; for a script, a demonstration the post only mentioned; for a newsletter block, the one finding without the context. State it in the batch's "What is new" column.

## Dedupe keys

`<content id>:<format>`, for example `lmf-0042:social_thread`. `mark_seen` after the batch is saved, so a rerun does not redraft the same pair.
