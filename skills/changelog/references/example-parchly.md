# Example: Changelog for Parchly

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Parchly is an invented headless content API with a CLI and a JavaScript client.

## Title block

# Changelog: Parchly 3.8.0

Audience: frontend-engineers · 2026-11-24 · Owner: release manager · range 3.7.2 to 3.8.0 · Quiver: content chg-0112

## 1. Range and sources

| Item | Value |
|---|---|
| Repo | parchly-example/parchly |
| From tag | 3.7.2 |
| To tag | 3.8.0 |
| Merged PRs read | 14 |
| Commits without a PR | 2 |
| Compare link | https://github.com/parchly-example/parchly/compare/3.7.2..3.8.0 |

## 2. Classification

| PR | Title | Verdict | Category | Reason |
|---|---|---|---|---|
| #412 | export json | user-facing | Added | Adds `--format json` to `parchly export` |
| #418 | fix paging | user-facing | Fixed | Changes cursor logic in `entries.list` |
| #421 | drop node 16 | user-facing | Breaking | `engines.node` changes to `>=18` |
| #425 | rename env var | user-facing | Deprecated | `PARCHLY_KEY` still read, warns; `PARCHLY_API_KEY` added |
| #427 | bump eslint | internal | | Dev dependency only |
| #430 | cleanup | user-facing | Changed | Diff changes default `limit` from 50 to 25 |
| #433 | revert #431 | omitted | | #431 and its revert net to zero |

## 3. The entry

````markdown
## [3.8.0] - 2026-11-24

### Breaking changes

- **Dropped Node 16.** Affects anyone running the client on Node 16. Before: `engines.node` was `>=16`. After: `>=18`. Action: upgrade to Node 18 or higher before installing 3.8.0. ([#421](https://github.com/parchly-example/parchly/pull/421))

### Added

- Added `--format json` to `parchly export`. ([#412](https://github.com/parchly-example/parchly/pull/412))

### Changed

- Changed the default `limit` of `GET /entries` from 50 to 25. Pass `limit=50` to keep the previous page size. ([#430](https://github.com/parchly-example/parchly/pull/430))

### Fixed

- Fixed `GET /entries` returning a duplicate entry at page boundaries when `sort=updated_at`. ([#418](https://github.com/parchly-example/parchly/pull/418))

### Deprecated

- Deprecated the `PARCHLY_KEY` environment variable. The client reads it and logs a warning; use `PARCHLY_API_KEY`. ([#425](https://github.com/parchly-example/parchly/pull/425))

[3.8.0]: https://github.com/parchly-example/parchly/compare/3.7.2..3.8.0
````

## 4. Verification

| Entry | Claim | Diff evidence | Result |
|---|---|---|---|
| Dropped Node 16 | `engines.node` is `>=18` | package.json:24 | confirmed |
| `--format json` | flag exists on `export` | src/cli/export.ts:31 | confirmed |
| Default limit | 50 to 25 | src/api/entries.ts:12 | confirmed |
| Duplicate entry fix | cursor uses `updated_at` and `id` | src/api/entries.ts:58 | confirmed |
| `PARCHLY_KEY` warning | warning text logged | src/client/env.ts:9 | confirmed |

## 5. Format match

| Convention | Existing entries | Used here |
|---|---|---|
| Version heading | `## [x.y.z] - date` | same |
| Categories | H3 headings, Keep a Changelog names | same, plus Breaking changes first |
| Links | PR links inline, compare links at the foot | same |
| Contributor credit | none | none |

## Open decisions

1. The release changes a default (`limit`) and drops a Node version, both breaking for some users, under a minor bump. Re-tag as 4.0.0, or keep 3.8.0 and state the policy in the release? Recommend: re-tag, because #421 breaks installs.
2. Credit contributors by handle in this entry? Recommend: no; existing entries do not.
