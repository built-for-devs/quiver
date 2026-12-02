# Example: Change classification for Shalebranch

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Shalebranch is an invented company: a CLI and hosted service that gives every pull request its own Postgres branch, copied from production in seconds. Audiences in its Quiver context: `app-developers` (developers who want a database per pull request) and `platform-teams` (engineers who run shared staging and pay for the team). Product repo: `shalebranch/shale`. Engineering owner of the release: Iris Novak. Marketing owner: Ben Okonjo. The run was triggered by the agent's deploy webhook on a merge to main.

## Title block

# Change classification: shalebranch/shale a1c9e02..f7d3b18 2026-11-27

Trigger: webhook (GitHub merge to main) · Run: run_5e0a77 · Owner: Ben Okonjo · Quiver: quivergtm.dev/a/art_e31d58

## 1. Event

| Repo | Range | PRs merged | Direct commits | SHAs skipped as seen |
|---|---|---|---|---|
| shalebranch/shale | a1c9e02..f7d3b18 | 6 | 0 | 2 (b44e1a0, c90f2d3 from the poll run of 2026-11-26) |

## 2. User-facing changes

| Change | PR | Tier | Audience | Evidence | Launch run |
|---|---|---|---|---|---|
| A branch can be reset to any moment in the last 7 days with one command, instead of deleting and recreating it | #412 | launch | app-developers | `cmd/branch/reset.go`: new subcommand `shale branch reset --to <timestamp>`; `docs/cli/branch-reset.md`: new page stating the 7-day window; label `feature` | quivergtm.dev/a/art_e31f02 |
| Creating a branch no longer fails when the database name contains a hyphen | #415 | release | app-developers | `internal/naming/quote.go` now quotes identifiers in `CREATE DATABASE`; linked issue #398 opened by a user; test `TestHyphenatedName` added | quivergtm.dev/a/art_e31f19 |

Audience for both: `app-developers`, because both change what a developer does with a per-PR branch from the CLI; neither touches team billing or shared staging, which is what `platform-teams` is measured on.

## 3. Internal changes

| Change | PR | Reason |
|---|---|---|
| Bump pgx from 5.6.0 to 5.7.1 | #417 | `go.mod` and `go.sum` only; the pgx release notes list no security fix; no CLI output or exported symbol changed |
| Cache Go modules in CI | #420 | `.github/workflows/ci.yml` only; label `ci` |
| Split the snapshot writer into two files | #421 | `internal/storage/snapshot/*` only, no exported symbol changed; `refactor:` commit; tests unchanged and passing |

## 4. Behind flags

| Change | PR | Flag | State in production config |
|---|---|---|---|
| Webhook when a branch is ready | #418 | `branch_webhooks` | off in `deploy/prod/flags.yaml` line 14 |

When a merge turns `branch_webhooks` on, that event is classified as a `launch`-tier change: a new integration point for the `platform-teams` audience.

## 5. Launch runs started

| Handoff | Tier | Changes | Audience | Launch artifact or skip reason |
|---|---|---|---|---|
| Point-in-time branch reset | launch | #412 | app-developers | quivergtm.dev/a/art_e31f02 |
| Release 2026-11-27 | release | #415 | app-developers | quivergtm.dev/a/art_e31f19 |

Considered and skipped: folding #412 into the release handoff. It is a new capability that lands on the pillar "undo is one command" in `messagingPillars`, so it gets its own launch run; launch decides whether it also needs the Hacker News kit.

Coverage: 6 PRs read in full, 2 SHAs skipped as seen, no existing launch artifact or changelog entry for #412 or #415. `mark_seen("change-pipeline:shalebranch/shale")` written for 6 SHAs after both launch runs started. Score 24/25 against the shipped rubric (the workspace has no saved rubric for `change-classification`; offered to save it with `/artemis:rubric`).

No decision from this run. Launch raised its own: D1 "Publish the point-in-time reset announcement to the blog as drafted?" and D2 "Add the 2026-11-27 release note to the changelog as drafted?", both for Ben Okonjo, with Iris Novak named as the technical reviewer.
