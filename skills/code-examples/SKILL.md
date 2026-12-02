---
name: code-examples
description: "When the person wants the sample code for a product kept current: examples checked against the latest release, broken or stale ones flagged and fixed, and new examples written for features that have none. Also use when they say 'check our examples still work', 'update the sample code for the new release', 'which examples are broken', 'add an example for the new feature', 'the quickstart code errors out', or casually 'are our code samples ok'. For the README's first success, see readme-writer. For a full starter project, see sample-app."
metadata:
  artemis-inputs: "audience, repo, examples path, product version"
  artemis-reads: "audience, voice"
  artemis-pulls: "content"
  artemis-writes: "artifact, decision"
  artemis-adapters: "repo, browser (optional)"
  artemis-output-type: "code-examples"
  artemis-public: "true"
  artemis-decision: "yes_no"
---

# Code examples

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: the audience entry (`audiences.<slug>`, else `icpDefinition`) with its `customerLanguage` and stack, `brandVoice`, `wordsToUse` and `wordsToAvoid`.
2. **Lists.** `list_content(content_type: "changelog")`, for the features and renames since the examples were last verified.
3. **Memory.** `recall(query: "code examples", scope: "me")` and `recall(query: "code examples", scope: "workspace")` when the memory tools exist.
4. **Rubric.** Look up the workspace rubric for `code-examples` (conventions, section 5). When there is none, offer the shipped one in `references/code-examples-rubric.md`.
5. **Adapters.** Examples and source are read, and fixes are delivered as a PR, through the workspace's `repo` adapter. When it is missing, stop here and say: "This step needs repo (GitHub or GitLab). Connect one and run again." The `browser` adapter is optional; without it, examples rendered in a web playground or docs page are listed as "rendered page not checked", and the coverage line says what a browser adapter would add.
6. **Questions.** Ask only what Quiver and the repo didn't answer: the examples directory, the product version to target (default: the newest tag), and one thing only the person can give: permission to run examples in a scratch directory with a sandbox key, and the key's environment variable name. Never ask for the key's value in chat; the person sets it in the shell.

## Method

Load `references/method.md` for the status definitions, the side-effect rules and the new-example shape.

1. **Inventory.** Every example file and every code block in the docs that claims to be runnable. For each: path, language, concept, the version it pins, its entry point and run command, whether it needs credentials, and whether running it has a side effect.
2. **List what changed in the product.** From the changelog entries since the examples were last touched, and from the diff of the public symbols (exports, spec, CLI flags) between the version the examples pin and the target version. Produce two lists: symbols renamed, removed or deprecated (candidates for broken or stale examples), and features added with no example (candidates for new ones).
3. **Check each example in three steps.** Static: every import, call, flag and option exists in the source at the target version. Run: install the target version in a scratch directory outside the repo and run the example with the sandbox key. Sync: a block in the docs is identical to the example file it came from.
4. **Respect side effects.** Never run an example that sends a message, charges money, deletes data, or reaches production. Run it in the product's test mode when one exists; otherwise list it as `not run` with the side effect named. Never use a production key.
5. **Check rendered examples** with the `browser` adapter when it is connected: open the docs page or playground, confirm the code shown equals the repo's, and that a run control, if there is one, produces the stated output.
6. **Classify each example.** Current (passes all checks), stale (works but uses a deprecated symbol or an older pattern), broken (fails, or calls a symbol that does not exist), unverified (a check could not run). Record the evidence for every status: the error text, the source line, or the output seen.
7. **Fix broken and stale examples** with the smallest change that restores them: rename the symbol, update the pinned version, add the expected output. Do not restructure an example that works.
8. **Write new examples** for features with none, in the shape in `references/method.md`: one concept, complete, copy-paste, credentials from an environment variable, a visible result with its expected output. Rank by journey stage (Onboarding Setup and First Value first) and by the feature's weight in the changelog. At most five per run; list the rest under Open decisions.
9. **Keep one source.** Where the same code lives in an example file and in a docs page, recommend the docs page include the file, and list those pairs.
10. **Score and draft.** Fill `references/code-examples-template.md` and score it against the rubric.

## Output

- **Deliverable.** Follows `references/code-examples-template.md`, every section in order and within its word range. Match the specificity of `references/example-ostrander.md`, not its lengths, product or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Code examples: <product> <version> <YYYY-MM-DD>", skill_used: "artemis:code-examples", tags: ["artemis", "code-examples", "<audience slug>"])`, holding the inventory, the fixes and the new files. A same-day rerun for the same version updates the saved artifact.
- **Score.** Against the rubric, routed by conventions section 6. A public result becomes a decision whatever the score.
- **Ends with.** One `yes_no` decision: "Open a PR with <n> example fixes and <m> new examples to <repo>?", with the score, the biggest reason (the count of broken examples), and the evidence link (the error output or source line behind the worst one). The action is `{ "skill": "code-examples", "params": { "artifact_id": "<id>", "repo": "<owner/name>" } }`.

### The closing block

End the run with the artifact link, a coverage line, the score and the Decisions block, as in conventions section 12. For this skill:

```text
Coverage: read 5 examples and 4 changelog entries; ran 3 in a scratch directory with the sandbox key; not run: delete example (deletes data); rendered pages not checked, because no browser adapter is connected (a browser adapter would check the docs page and playground).
Score: 29/35

## Decisions
- D1 | yes_no | code-examples | Open a PR with 2 example fixes and 1 new example to ostrander-example/ostrander? | recommend: yes | reason: the Python quickstart is Broken at 2.1.0 | score: 29/35 | evidence: ostrander/index.py:112 | artifact: cex-0023
```

### Carrying out a yes

This mode runs only on a decision answered yes. Through the `repo` adapter, open one PR from a new branch that changes only the example paths and docs blocks in the artifact, titled `docs: update code examples for <version>`, with the inventory table in the PR body. Do not merge. Then `complete_decision(id, result_url)` with the PR URL, or `complete_decision(id, error)` when the PR could not be opened.

## Pitfalls

- Marking an example current because it compiles. Run it, or list it unverified.
- Running examples against production, or with a key that has write access to real data.
- Fixing the example when the product regressed. A symbol removed without a changelog entry is a product finding for `dx-notes`.
- New examples that teach three things at once.
- Leaving the pinned version at the old release after the fix.
- Treating "not run" as a pass in the summary count.

## Related

- `artemis:readme-writer`: when the README's first success needs rewriting.
- `artemis:sample-app`: when the audience needs a starter project, not a snippet.
- `artemis:api-docs`: when the reference pages behind the examples are stale.
- `artemis:changelog`: when the product change that broke an example has no release note.
- `artemis:dx-notes`: when a broken example is the product's fault and needs a ticket.
