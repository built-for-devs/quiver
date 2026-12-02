# Skill package template

The skeleton every skillify result fills. Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do). The modes are in `../SKILL.md`; the catalog shape is under "The Artemis catalog shape" there.

## Title block

- **Purpose:** the reviewer sees which skill, which mode and which repo.
- **Length:** 15 to 35 words.
- **Structure:** `# Skill: <name> (<create | adapt | update>)`, then one line: sub-mode, target repo, date, Quiver artifact link.
- **Voice notes:** no adjectives.

## 1. Source

- **Purpose:** the reviewer can trace every rule in the skill to where it came from.
- **Length:** 30 to 120 words.
- **Structure:** the source (chat, recording with timestamps, dump, URL with commit SHA, or the named learning), then the gaps asked about and the answers.
- **Voice notes:** cite moments, lines or timestamps, not "the conversation".

## 2. Files

- **Purpose:** the reviewer sees the whole package and that it meets the catalog shape.
- **Length:** 40 to 150 words, plus the file contents.
- **Structure:** a table:

  | Path | New or changed | Holds |
  |---|---|---|

  covering SKILL.md, the template, the rubric (when it scores), the example, `evals/evals.json`, `schedule.md` when recurring, `scripts/skill-groups.json`, and any root LICENSE file. Then each file's content in its own fence.
- **Voice notes:** frontmatter has only `name`, `description` and `metadata`; every contract key present.

## 3. Adapt classification (ADAPT only)

- **Purpose:** the person approves what was kept, changed and added before anything is written.
- **Length:** 40 to 200 words.
- **Structure:** the license verdict (green, yellow, red) with the license name, then a table:

  | Item | Bucket (keep, adapt, add) | From | To |
  |---|---|---|---|

- **Voice notes:** omitted outside ADAPT. A red verdict stops the run with one `answer` decision.

## 4. Changes (UPDATE only)

- **Purpose:** each file's change is approved on its own.
- **Length:** 40 to 300 words.
- **Structure:** per file: path, before, after, why, version bump (PATCH, MINOR, MAJOR) and the person's answer (approved, edited, skipped).
- **Voice notes:** omitted outside UPDATE. Never bundle files into one approval.

## 5. Checks

- **Purpose:** the reviewer knows the package passes the catalog's checks.
- **Length:** 20 to 60 words.
- **Structure:** a table:

  | Check | Result |
  |---|---|
  | `npm test` | |
  | `npm run catalog` | |
  | `artemis eval <skill>` | |

- **Voice notes:** say "not run" with the reason when no shell or no model key was available.

## 6. Memory and context

- **Purpose:** principles and facts land in the right place.
- **Length:** 0 to 60 words.
- **Structure:** a list of `remember` calls made (working preferences) and context proposals raised (marketing truth).
- **Voice notes:** omitted when empty. Never marketing truth in memory.

## Decisions

- **Purpose:** the one approval that opens the pull request.
- **Length:** one line.
- **Structure:** the Decisions line from conventions section 9: "Open a pull request in <repo> adding <skill> as drafted?"
- **Voice notes:** nothing is pushed before the yes.
