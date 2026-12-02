# Example: Social content for Coppice

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Coppice is an invented company: a bot that opens dependency update pull requests for Python repositories. This is a one-week build-in-public plan from the release commits. Commit hashes are invented.

## Title block

# Social content: Coppice company account

Audience: backend-engineer · LinkedIn, X · week of 2026-11-30 · 2026-11-27 · Owner: Mirela Costin (founder) · Quiver: artifact `Social content: Coppice company account 2026-11-30`

## 1. Strategy

Goal: trust among maintainers and platform engineers, measured by replies from people who run dependency bots. Action wanted: a read of the changelog. The account is the company's, written in the founder's voice.

| Pillar | Share of posts | Messaging pillar it comes from | Platforms | Why it is on the list |
|---|---|---|---|---|
| Update safety | 40% | "Updates you can merge on a Friday" | LinkedIn, X | The audience's main fear is a bad update |
| Build notes | 40% | "Built in the open" | X | Commits are the proof; no spend needed |
| Maintainer practices | 20% | "Respect the index" | LinkedIn | Shows judgment, not features |

Skipped: Instagram and TikTok. The audience does not read there, per research entry "Maintainer reading habits, October".

## 2. Calendar

| Day | Platform | Pillar | Format | Hook (first line) | Source |
|---|---|---|---|---|---|
| Tue | LinkedIn | Update safety | Text post | Coppice used to open a pull request for a version the maintainer had already yanked. | Commit `a41c9e2`, developer answer |
| Wed | X | Build notes | Single post | Coppice now checks whether a release was yanked before it opens a PR. | Commit `a41c9e2`, changelog |
| Thu | Either | Open | Live reply slot | n/a | n/a |

## 3. Drafts

### Tuesday, LinkedIn, text post

> Coppice used to open a pull request for a version the maintainer had already yanked. A customer found it on a Friday. The PR passed CI, and the version was gone from the index the next morning.
>
> The fix shipped this week. Coppice checks the index's yanked flag before it opens a PR, and closes an open PR with a comment when the flag appears afterward.
>
> For people who run dependency bots: do you check yank status when the PR opens, when it merges, or both?

Visual: none. Length: 458 of 3,000 characters. Source: commit `a41c9e2`; the customer line is open (section 6).

### Wednesday, X, single post

> Coppice now checks whether a release was yanked before it opens a PR. If the flag appears after the PR is open, Coppice closes it and says why in a comment. Changelog: coppice.example/changelog/yanked

Length: 200 of 280 characters. Source: commit `a41c9e2`.

## 4. Engagement plan

| Account or thread | Platform | Why | Comment angle |
|---|---|---|---|
| Maintainers posting yank notices | X | They feel the problem first | Add what a bot sees in the index metadata |
| Threads on dependency bot comparisons | LinkedIn | Buyers compare there | Answer with how Coppice handles the case, once, with a link to the changelog |
| Replies to our own Tuesday post | LinkedIn | The question invites answers | Reply to every one with a follow-up question |

Daily routine: reply to comments, comment on five threads, reshare one maintainer's post with a note, no outbound DMs.

## 5. Measurement

- Replies from bot operators on the Tuesday post, ranked above likes. Shares and saves second.
- Weekly review: top three and bottom three posts, with the reason in one line each.
- Source: the `social` adapter is not connected, so the numbers come from the founder's export on Friday.

## 6. Claims and sources

| Post | Claim | Source | Status |
|---|---|---|---|
| LinkedIn | Coppice checks the yanked flag before opening a PR | Commit `a41c9e2` | Confirmed |
| LinkedIn | An open PR is closed with a comment when the flag appears | Commit `a41c9e2` diff | Confirmed |
| LinkedIn | A customer found it on a Friday | Developer answer, no ticket cited | Open: confirm the support thread |
| X | Changelog page exists | Content record `Changelog: yanked releases` | Confirmed |

## Open decisions

1. Keep the "customer found it on a Friday" line. Recommend: keep only if the support thread confirms it; otherwise cut the two sentences and start from the fix.
2. Skip a Reddit post. Recommend: skip; the week's change does not give a question for a subreddit.
