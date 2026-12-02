# Example: Feedback ticket for Harbrook

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Harbrook is an invented hosted CI runner for small teams, billed per build minute. Its tracker is a private Linear team. The ticket below was filed after decision D7 was answered yes on 27 Nov 2026.

## Title block

# Cache restore is skipped when the lockfile changes by whitespace only

Type: bug · Severity: slows · Voices: 4 · Audience: backend-developers · Project: Runner · Record: quiver.example/research/RE-340

## 1. Problem

A developer pushes a commit that reformats the lockfile, for example after a tool upgrade. The build cache key includes a hash of the raw lockfile, so the cache misses and the build re-installs everything. A two-minute build becomes nine.

## 2. Who is affected

| Voices | Roles | Company bands | Stacks | Severity |
|---|---|---|---|---|
| 4 | 3 backend developers, 1 staff engineer | 1 to 10 (2), 11 to 50 (2) | Node, Python, Ruby | slows (4) |

Two voices hit it independently; two are from one team.

## 3. Evidence

> "Prettier touched the lockfile and our next build took nine minutes." (private tracker, from notes, meeting mtg-2026-11-11-c02)

> "Same lockfile, different line endings, cache gone." (support ticket, from notes)

Suggested by a developer: hash the parsed dependency tree, not the file.

## 4. Impact and workaround

Impact: builds after a formatting-only lockfile change take about 4 times as long and use 4 times the build minutes, according to two voices. Workaround: pin the formatter version so it does not rewrite the lockfile; one team added a pre-commit check.

## 5. What we do not know

- Whether Ruby's `Gemfile.lock` is affected by the same hash.
- Whether line-ending changes and whitespace changes are the same cause.
- Whether the cache key is the raw file hash or a tool-specific key for npm.

## 6. Acceptance

1. A commit that changes only whitespace in `package-lock.json` restores the dependency cache.
2. A commit that changes a dependency version still misses the cache.

## 7. Tracker fields

| Field | Value | Source |
|---|---|---|
| Project | Runner | integrations mapping |
| Labels | feedback, cache | integrations mapping |
| Priority | not set | mapping has no rule for slows |
| Related issues | RUN-418 (cache key includes OS version), related not duplicate | duplicate search |
| Decision | D7, answered yes by Soo-jin Park on 27 Nov 2026 | Quiver |

Filed as RUN-642 (linear.example/harbrook/issue/RUN-642). Each record on the slug `cache-skipped-on-lockfile-whitespace`, starting with RE-340, has the `product_note` line `feedback; status: routed; ticket: https://linear.example/harbrook/issue/RUN-642; theme: cache-skipped-on-lockfile-whitespace`; decision D7 is complete with the issue URL as its result.

## Open decisions

1. Should the Ruby and Python lockfiles get their own tickets once their cache keys are checked? Recommend: no, check in RUN-642 first, and open separate tickets only if the cause differs.
