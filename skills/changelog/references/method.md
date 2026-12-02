# Method detail

## User-facing or internal

| Change | Verdict | Reason |
|---|---|---|
| New or changed public API, endpoint, field, flag, command or config key | user-facing | A developer can observe it |
| Changed default, error message, exit code or output format | user-facing | Scripts and tests depend on it |
| Bug fix that changes behaviour a developer could see | user-facing | Fixed |
| Deprecation or removal | user-facing | Needs action |
| Supported runtime or platform change | user-facing | Affects installs |
| Security fix | user-facing | Say what class of issue, never the exploit |
| Performance change with a benchmark in the PR | user-facing | Cite the benchmark |
| Dependency bump that changes supported versions or fixes a CVE | user-facing | Affects installs or security |
| Other dependency bump | internal | No visible change |
| Refactor, test, CI, build or lint change | internal | No visible change |
| Docs typo | internal | Not part of the product |
| Added then reverted in the range | omit | Net zero |

## Entry formula

`<Past-tense verb> <what, with exact names in code format>.` followed by the PR link, and by the issue link when the PR closes one.

| Weak | Strong |
|---|---|
| Improved the export command | Added `--format json` to `parchly export`. ([#412](https://github.com/parchly-example/parchly/pull/412)) |
| Fixed a bug with pagination | Fixed `GET /entries` returning a duplicate entry at page boundaries when `sort=updated_at`. ([#418](https://github.com/parchly-example/parchly/pull/418)) |

## Breaking changes entry shape

`**<What changed>.** <Who is affected.> Before: <old>. After: <new>. Action: <what to change>.` Each breaking entry names the version that introduces it.

## Semver check

| Found in the range | A correct bump is |
|---|---|
| A Breaking change | major (or minor while the project's own policy says 0.x may break) |
| Added, no Breaking | minor |
| Fixed or Security only | patch |

A mismatch is reported with the entry that caused it. The skill never changes the version.

## Format detection

Read the newest three entries. Record: heading level for versions, date format, whether categories are headings or bold labels, link style (inline or reference), a compare-links footer, and contributor credit. The Format match table in the deliverable shows each convention and what was used.
