---
name: changelog
description: "When the person wants release notes written from the merged changes in a release, or the changelog page and CHANGELOG file brought current. Also use when they say 'write the changelog', 'release notes for 3.8', 'what shipped since the last release', 'update the changelog page', 'summarise merged PRs for developers', or casually 'whats in this release'. For the announcement, social and email around a release, see launch. For turning merge events into a launch automatically, see change-pipeline."
metadata:
  artemis-inputs: "audience, repo, version range or release tag"
  artemis-reads: "audience, voice"
  artemis-pulls: "content"
  artemis-writes: "content, decision"
  artemis-adapters: "repo"
  artemis-output-type: "changelog"
  artemis-public: "true"
  artemis-decision: "yes_no"
---

# Changelog

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: the audience entry (`audiences.<slug>`, else `icpDefinition`) with its `customerLanguage`, `brandVoice`, `wordsToUse` and `wordsToAvoid`.
2. **Lists.** `list_content(content_type: "changelog")` for earlier entries, to match their format and avoid repeating one.
3. **Memory.** `recall(query: "changelog", scope: "me")` and `recall(query: "changelog", scope: "workspace")` when the memory tools exist.
4. **Rubric.** Look up the workspace rubric for `changelog` (conventions, section 5). When there is none, offer the shipped one in `references/changelog-rubric.md`.
5. **Adapter.** Changes are read, and the result is delivered as a PR, through the workspace's `repo` adapter. When it is missing, stop here and say: "This step needs repo (GitHub or GitLab). Connect one and run again."
6. **Questions.** Ask only what Quiver and the repo didn't answer. The range starts at the newest version already in `CHANGELOG.md`; confirm it in one line: "The changelog's newest entry is 3.7.2. Write notes for everything merged since, up to tag 3.8.0?" Ask for the version number only when the range has no tag.

## Method

Load `references/method.md` for the classification table, the entry formula and the semver check.

1. **Fix the range.** From the newest version in `CHANGELOG.md` (or the changelog page) to the target tag, or to the default branch's head when there is no tag. List every merged PR and every commit without a PR in that range through the `repo` adapter, with title, body, labels, linked issues and diff.
2. **Read the diffs, not only the titles.** A PR titled "cleanup" can remove a flag. A PR titled "fix typo" can change a default. Classification comes from what the diff changes in the public surface.
3. **Classify each change** as user-facing or internal using the table in `references/method.md`. List every internal change in the Classification table with its reason, so a reader can disagree. A change added and reverted inside the range appears in neither.
4. **Sort user-facing changes** into Added, Changed, Fixed, Deprecated, Removed and Security. Anything that breaks existing use goes first in a Breaking changes section, whatever its category, with the action a developer must take and the version it needs.
5. **Write one entry per change** by the entry formula: what a developer can do now or what no longer happens, naming the exact API, flag, command or config key in code format, ending with the PR link. At most 30 words. No "improved" or "enhanced" unless the entry states what is measurably different and the PR carries the benchmark.
6. **Verify every entry against its diff.** Names, defaults, flags and behaviour in the entry must appear in the diff. Record the file and line. A number appears only when the PR or its linked issue states it.
7. **Settle version and date.** The version is the tag. The date is the tag's date. Check the semver: a Breaking change under a minor or patch bump, or a new feature under a patch bump, is raised under Open decisions with the facts.
8. **Match the existing format.** Read the newest three entries: heading levels, date format, category names, link style, comparison links at the foot, contributor credit. Reproduce them. Do not impose Keep a Changelog on a repo that uses another layout.
9. **Compose the entry** to prepend, and the matching entry for the changelog page when the repo keeps one separately.
10. **Score and draft.** Fill `references/changelog-template.md` and score it against the rubric.

## Output

- **Deliverable.** Follows `references/changelog-template.md`, every section in order and within its word range. Match the specificity of `references/example-parchly.md`, not its lengths, product or numbers.
- **Becomes.** One content record: `save_content(content_type: "changelog", title: "<Product> <version>", body: "<the entry, markdown>", tags: ["artemis", "changelog", "<audience slug>"])` holding the entry, saved as a draft. A rerun for the same version updates the record with `update_content`.
- **Score.** Against the rubric, routed by conventions section 6. A public result becomes a decision whatever the score.
- **Ends with.** One `yes_no` decision: "Open a PR adding the <version> entry to CHANGELOG.md?", with the score, the biggest reason (the count of Breaking changes, or the lowest dimension), and the evidence link (the compare view between the two tags). The action is `{ "skill": "changelog", "params": { "content_id": "<id>", "repo": "<owner/name>", "paths": ["CHANGELOG.md"] } }`.

### The closing block

End the run with the artifact link, a coverage line, the score and the Decisions block, as in conventions section 12. For this skill:

```text
Coverage: read 14 merged PRs and 2 commits between 3.7.2 and 3.8.0, plus the newest 3 changelog entries; no contributor credit convention found.
Score: 31/35

## Decisions
- D1 | yes_no | changelog | Open a PR adding the 3.8.0 entry to CHANGELOG.md? | recommend: yes | reason: 1 Breaking change with an action, every entry confirmed in its diff | score: 31/35 | evidence: https://github.com/parchly-example/parchly/compare/3.7.2..3.8.0 | artifact: chg-0112
```

### Carrying out a yes

This mode runs only on a decision answered yes. Through the `repo` adapter, open one PR from a new branch that changes only the changelog paths, titled `docs: changelog for <version>`, with the Classification table in the PR body. Do not merge and do not tag. Then `complete_decision(id, result_url)` with the PR URL, or `complete_decision(id, error)` when the PR could not be opened.

## Pitfalls

- Copying PR titles as entries. Titles describe the work; entries describe what changes for a developer.
- Listing dependency bumps, refactors and CI changes. They go in the Classification table, not the entry.
- Hiding a breaking change inside Changed.
- Entries that say "improved performance" with no number from the PR.
- Announcing. The changelog records; `launch` announces.
- Changing the repo's changelog format while adding to it.

## Related

- `artemis:launch`: when the release needs an announcement, social, email and community posts.
- `artemis:change-pipeline`: when merge or deploy events should trigger this skill automatically.
- `artemis:api-docs`: when a change also needs reference pages updated.
- `artemis:code-examples`: when a change means examples need updating.
