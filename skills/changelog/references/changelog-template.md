# Changelog template

The skeleton every run of this skill fills. Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do).

## Title block

- **Purpose:** tells a reader which release this covers and from which range.
- **Length:** 20 to 40 words.
- **Structure:** `# Changelog: <product> <version>`, then one line: audience, date, owner, range (old tag to new tag), Quiver content link.
- **Voice notes:** no tagline, no adjectives.

## 1. Range and sources

- **Purpose:** the maintainer confirms the range and what was read.
- **Length:** 40 to 100 words.
- **Structure:** a table.

  | Item | Value |
  |---|---|

  Rows: repo, from tag, to tag, merged PRs read, commits without a PR, compare link.
- **Voice notes:** counts and links only.

## 2. Classification

- **Purpose:** a reader can disagree with any call.
- **Length:** one row per change.
- **Structure:** a table.

  | PR | Title | Verdict | Category | Reason |
  |---|---|---|---|---|

  Verdict is user-facing, internal or omitted. Category is one of Added, Changed, Fixed, Deprecated, Removed, Security, Breaking, or blank for internal.
- **Voice notes:** Reason is one short phrase naming what the diff changes.

## 3. The entry

- **Purpose:** the text that becomes the changelog entry, ready to commit.
- **Length:** 60 to 600 words, depending on the release.
- **Structure:** one fenced block in the repo's own format: version heading with date, Breaking changes first, then the categories that have entries, then the compare link if the repo uses them.
- **Voice notes:** the entry formula in `method.md`. Past tense. Exact names in code format. No hype and no word from `wordsToAvoid`.

## 4. Verification

- **Purpose:** every statement in the entry traces to a diff line.
- **Length:** one row per entry line.
- **Structure:** a table.

  | Entry | Claim | Diff evidence | Result |
  |---|---|---|---|

  Result is confirmed or removed.
- **Voice notes:** name the file and line. A number appears only with the PR that states it.

## 5. Format match

- **Purpose:** shows that the entry follows the repo's own conventions.
- **Length:** 30 to 100 words.
- **Structure:** a table.

  | Convention | Existing entries | Used here |
  |---|---|---|

- **Voice notes:** one row per convention read.

## Open decisions

- **Purpose:** what a person has to choose before this deliverable is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** the semver mismatch goes here with the entry that caused it. Leave the section out when nothing is open.
