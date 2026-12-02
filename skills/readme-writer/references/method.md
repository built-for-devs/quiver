# Method detail

## Section order and limits

| # | Section | Limit | Contains |
|---|---|---|---|
| 0 | Name and badges | 1 line, at most 3 badges | Project name; CI status, version, license |
| 1 | Opening | 50 words | What it is, who it is for, the problem it removes |
| 2 | First success | 5 commands | Prerequisites with versions, commands, expected output |
| 3 | Usage | 3 tasks | A short block per task |
| 4 | Configuration | one table | Name, default, effect, from the source |
| 5 | Docs and help | 5 links | Docs, issues, changelog, where to ask |
| 6 | Contributing | 2 lines | Link to CONTRIBUTING and the test command |
| 7 | License | 1 line | License name and link |

A quickstart page (not a README) uses sections 1 to 3 with these additions: a step-by-step version of First success with one sentence per step, the three most common errors from research with their fixes, and a Next steps list of three links.

## The first-success test

A first success passes when all of these hold:

1. The reader starts with a clean machine that has the stated prerequisites and nothing else.
2. Every command is copy-paste, with no placeholder the reader must invent except one credential, named in the prerequisites.
3. The final command prints or shows a result tied to the job in the opening.
4. The expected output is shown in full.
5. The number of commands is five or fewer.

Failing the test is reported in the deliverable's first-success table, with what would make it pass.

## Command verification sources, strongest first

1. A CI workflow that runs the command.
2. A task file or manifest script that defines it.
3. The source that parses the flag.
4. An example in the repo that uses it.
5. The existing README. Not accepted alone.

## Prerequisite sources

| Prerequisite | Read from |
|---|---|
| Node | `engines.node` in `package.json`, the matrix in CI |
| Python | `requires-python` in `pyproject.toml`, the CI matrix |
| Go | the `go` directive in `go.mod` |
| Rust | `rust-version` in `Cargo.toml`, or the toolchain file |
| OS | CI runners and any `if: runner.os` conditions |

## Worked first-success choice

Repo: a CLI that diffs database snapshots. Options: (a) `cargo install`, snapshot two local SQLite files, diff them: three commands, no account, result is a visible diff. (b) Connect to a hosted Postgres: needs a connection string the reader may not have. Chosen: (a). Skipped: (b), because it fails the clean-machine rule.
