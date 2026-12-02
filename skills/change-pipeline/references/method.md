# Method detail

The signals, the tiers, the grouping rules and the launch handoff for `change-pipeline`.

## Where events come from

| Trigger | Where | What arrives |
|---|---|---|
| Webhook | the agent's `/api/hooks/deploy` | a GitHub merge event or a hosting deploy notification; the agent verifies the secret and dedupes by SHA before the skill runs |
| Poll | a scheduled agent job, for hosts that cannot receive webhooks | merges on the watched repos since `last_seen` |
| Session | a person | a repo plus a SHA range or PR numbers |

The seen-key source is `change-pipeline:<owner>/<repo>`, one key per SHA.

## Signals

Read in this order; the first strong signal decides, and the signals after it only break ties.

| Signal | User-facing when | Internal when |
|---|---|---|
| Files on a public surface | CLI command or flag definitions, public API routes, the OpenAPI spec, SDK exported symbols, UI routes and components, user-visible strings and error messages, pricing or plan config, migrations that change customer data | tests, CI config, build scripts, internal packages with no exported symbol changed, dev tooling |
| Labels and commit type | `feature`, `breaking`, `security`, `feat:`, `fix:` with a public-surface file | `chore:`, `ci:`, `test:`, `refactor:` with no public-surface file |
| Linked issue | opened by a user, or from a feedback record | opened by the team for internal work |
| Feature flag | the flag is on in production config, or the change turns it on | the change sits behind a flag that is off |
| Docs | documents a capability shipped in the same event | typo, restructure, or a capability that already shipped |

Every classification cites at least one file path, line or label from the diff.

## Tiers

| Tier | What qualifies | What launch gets |
|---|---|---|
| `launch` | new capability; new integration; pricing or plan change; breaking change with a migration | one launch run per change: announcement, changelog, social, email, community posts, and the Product Hunt and Hacker News kits when launch decides it is a launch |
| `release` | an improvement or fix a user would notice; a deprecation; a security fix in something the user runs | one launch run for all release-tier changes in the event: a release note and changelog entry |
| `internal` | everything else | nothing |

Mixed evidence goes to `release`, never to `internal`. A missed change costs more than a draft, and every draft waits behind launch's decisions.

## Grouping

- One change per merged PR.
- Direct commits without a PR: grouped by conventional-commit scope (`feat(cli)`, `fix(api)`), else one per commit.
- A revert and the change it reverts in the same event cancel out.
- Release-tier changes from one event become one handoff.

## Audience

Match the change's area to the audience entry whose problem it touches, using the entry's description of what they do and what they are measured on. A CLI change for per-PR databases goes to the audience that creates databases per pull request; an SSO change goes to the audience that buys for a team. With one audience, use it. Write one line saying which and why.

## Launch handoff

Each launch run gets this input:

```json
{
  "change": {
    "repo": "shalebranch/shale",
    "tier": "launch",
    "audience": "app-developers",
    "title": "Point-in-time branch reset",
    "summary": "A branch can be reset to any moment in the last 7 days with one command, instead of being deleted and recreated from main.",
    "prs": ["https://github.com/shalebranch/shale/pull/412"],
    "evidence": [
      "cmd/branch/reset.go: new subcommand `shale branch reset --to <timestamp>`",
      "docs/cli/branch-reset.md: new page",
      "label: feature"
    ]
  }
}
```

The summary says what changed for the user in plain words, with no claim beyond what the diff shows. Figures (the 7 days above) come from the diff or the docs it adds.

## Dedupe

Before a handoff, check `list_artifacts` (tag `launch`) and `list_content` (changelog entries) for the PR links. A change already announced is listed under "launch runs started" as "skipped: already in <link>".

## Mark seen

`mark_seen("change-pipeline:<owner>/<repo>", [<SHAs>])` after the artifact saves and the launch runs have started. A run that dies before that point leaves the SHAs unseen, and the next trigger redoes the event; launch replaces its own half-written artifact.
