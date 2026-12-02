---
name: sample-app
description: "When the person wants a starter repo or template app built for an audience's first project: a small app that runs in three commands, uses the product's core loop and is verified to run. Also use when they say 'build a starter project', 'make a template app', 'we need a sample app for Express users', 'a boilerplate people can clone', 'starter kit for the SDK', or casually 'give devs something to clone and run'. For short snippets, see code-examples. For the repo's front page, see readme-writer."
metadata:
  artemis-inputs: "audience, repo, first project, stack"
  artemis-reads: "positioning, audience, voice, proof"
  artemis-pulls: "research"
  artemis-writes: "artifact, decision"
  artemis-adapters: "repo"
  artemis-output-type: "sample-app"
  artemis-public: "true"
  artemis-decision: "yes_no"
---

# Sample app

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, `productCategory`, `coreProblem`, the audience entry (`audiences.<slug>`, else `icpDefinition`) with its `customerLanguage` and stack, `brandVoice`, `wordsToUse`, `wordsToAvoid` and `proofPoints`.
2. **Lists.** `list_research_entries` filtered to the audience, for what they build first and with which tools.
3. **Memory.** `recall(query: "sample app", scope: "me")` and `recall(query: "sample app", scope: "workspace")` when the memory tools exist.
4. **Rubric.** Look up the workspace rubric for `sample-app` (conventions, section 5). When there is none, offer the shipped one in `references/sample-app-rubric.md`.
5. **Adapter.** The product's repo is read, and the sample is delivered as a PR, through the workspace's `repo` adapter. When it is missing, stop here and say: "This step needs repo (GitHub or GitLab). Connect one and run again."
6. **Questions.** Ask only what Quiver didn't answer: the repo that will hold the sample (an existing examples or starters repo), and permission to install and run the sample in a scratch directory with a sandbox key and the key's environment variable name. Never ask for the key's value in chat. Confirm the first project and stack in one line: "Research says backend engineers start with a small Express API. Build that?"

## Method

Load `references/method.md` for the scope rules, the file budget and the verification run.

1. **Choose the first project.** List three candidates the audience builds first, from research: the job, the stack, what each shows of the product. Choose one and record why the others were skipped. When two tie, choose the one that exercises more of the core loop in `coreProblem` and put the other under Open decisions.
2. **Set the scope.** The sample exercises the product's core loop and exactly one production concern: authentication, error handling, configuration or tests. Write the out-of-scope list: no UI polish, no database unless the core loop needs one, no deploy button, no second language.
3. **Pick the stack** the audience uses most, from research and the audience entry. One stack per sample. Prefer the stack's default tooling (its package manager, its built-in test runner) over adding tools.
4. **Design to the budget.** At most fifteen files. Three commands from clone to a running app: install, copy the env file, start. Configuration is an `.env.example` with named placeholders, never a real or realistic-looking key.
5. **Write the files.** Complete contents, no stubs. Dependencies the product's own manifests or lockfiles already use take those versions. A third-party package the product's repo does not use is installed during verification and pinned to the version the install resolved.
6. **Write the README by the `readme-writer` rules.** First success first, with expected output, and commands that match the manifest scripts.
7. **Verify by running it.** In a scratch directory outside the repo with the person's sandbox key: install, run the tests, start the app, make one request or action that exercises the core loop, and compare the output with the README's expected output. Record each command and its result. Where a runtime or key is not available, mark the check `not run` and do not recommend yes on the decision.
8. **Write the maintenance map.** The product symbols, endpoints and flags the sample touches, so a release that changes one shows up in `code-examples`.
9. **Decide where it lives.** A path in an existing repo. Creating a new repository is outside the `repo` adapter's interface; when no repo exists, raise it under Open decisions for a person.
10. **Score and draft.** Fill `references/sample-app-template.md` and score it against the rubric.

## Output

- **Deliverable.** Follows `references/sample-app-template.md`, every section in order and within its word range. Match the specificity of `references/example-thornley.md`, not its lengths, product or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Sample app: <name> <YYYY-MM-DD>", skill_used: "artemis:sample-app", tags: ["artemis", "sample-app", "<audience slug>"])`, holding every file's contents. A same-day rerun for the same sample updates the saved artifact.
- **Score.** Against the rubric, routed by conventions section 6. A public result becomes a decision whatever the score.
- **Ends with.** One `yes_no` decision: "Open a PR adding the <name> sample app to <repo>/<path>?", with the score, the biggest reason, and the evidence link (the verification run's output or the product file that defines the core loop). The action is `{ "skill": "sample-app", "params": { "artifact_id": "<id>", "repo": "<owner/name>", "path": "<directory>" } }`.

### The closing block

End the run with the artifact link, a coverage line, the score and the Decisions block, as in conventions section 12. For this skill:

```text
Coverage: read the SDK's package.json, examples and CI; ran install, test and start in a scratch directory; core loop with a session not run.
Score: 31/40

## Decisions
- D1 | yes_no | sample-app | Open a PR adding the express sample app to thornley-example/starters? | recommend: no | reason: the core loop with a valid session was not run | score: 31/40 | evidence: npm install and npm test output in the artifact | artifact: spp-0009
```

### Carrying out a yes

This mode runs only on a decision answered yes. Through the `repo` adapter, open one PR from a new branch that adds only the sample's directory, titled `feat: add <name> sample app`, with the Verification table in the PR body. Do not merge. Then `complete_decision(id, result_url)` with the PR URL, or `complete_decision(id, error)` when the PR could not be opened.

## Pitfalls

- A sample that shows off every feature. It teaches nothing and breaks on every release.
- Starting from a framework generator's output, then adding the product. The reader cannot tell what is theirs and what is the product's.
- A `.env.example` that contains a key that looks real.
- Unpinned dependencies, so the sample breaks the day a package ships a major version.
- Declaring it works because it compiled. Run it and make the request.
- No maintenance map, so nothing checks the sample after the next release.

## Related

- `artemis:readme-writer`: when the sample's README or the main repo's needs the first-success treatment.
- `artemis:code-examples`: when snippets rather than a project are needed, and to keep the sample current.
- `artemis:docs-architecture`: when the sample needs a place in the docs.
- `artemis:oss-program`: when the sample belongs in a wider open source plan.
