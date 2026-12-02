---
name: change-pipeline
description: "When a merge or deploy happens in a watched product repo and the team wants to know which changes users will notice, with each user-facing change handed to launch for the announcement, changelog and posts. Reads the repo diff, classifies every merged change as user-facing or internal with evidence, and runs launch for the user-facing ones. Also use when they say 'what shipped', 'classify this release', 'anything user-facing in the last deploy', 'run the change pipeline on main', or the casual 'did we ship anything worth announcing'. For writing the launch itself, see launch. For a changelog page kept current, see changelog."
metadata:
  artemis-inputs: "event (merge or deploy: repo, base and head SHA, or PR numbers)"
  artemis-reads: "positioning, audience, messaging"
  artemis-pulls: "artifacts, content"
  artemis-writes: "artifact, seen"
  artemis-adapters: "repo"
  artemis-output-type: "change-classification"
  artemis-public: "false"
  artemis-decision: "none"
---

# Change pipeline

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

Runs in the agent on the deploy webhook (`/api/hooks/deploy`, GitHub merge events and hosting deploy notifications) or the repo poll, and in a session when a person names a repo and a range. It classifies; `launch` drafts; nothing here leaves the workspace.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, `productCategory` and `coreProblem` (what the product is for decides what a user would notice), the `audiences` map or `icpDefinition` (which audience a change serves), and `messagingPillars` and `keyDifferentiators` (a change that lands on a pillar is a launch candidate).
2. **Lists.** `list_artifacts` filtered to the tags `launch` and `change-pipeline`, and `list_content(content_type: "changelog")`, so a change already announced is not handed to launch twice.
3. **Run state.** `last_seen("change-pipeline:<owner>/<repo>")` for the SHAs already classified. Keep the `run_id` `get_skill` returned, if any, and finish it with `run_finished` (conventions section 11b).
4. **Memory.** `recall(query: "change pipeline classification", scope: "me")` and `recall(query: "change pipeline classification", scope: "workspace")` when the memory tools exist. Apply working preferences (labels the team uses, paths that are always internal), never facts about the product.
5. **Rubric.** Look up the workspace rubric for `change-classification` (conventions, section 5). When there is none, offer the shipped one in `references/change-classification-rubric.md`; in the agent, raise the `answer` decision conventions section 5 asks for and stop.
6. **Questions.** None in the agent. In a session, ask only for the repo and range when the person gives neither: "Which repo and which range or PRs? The last classified SHA on acme/api is 4e1b9c0."

## Method

Load `references/method.md` for the signal table, the tiers and the launch handoff.

1. **Read the diff** with the `repo` adapter: every PR merged between the base and head SHA (title, body, labels, linked issues, commits, files changed with line counts), plus direct commits not in a PR. Without the repo adapter, stop: "This needs repo (GitHub or GitLab). Connect one and run again."
2. **Skip what was seen.** Drop SHAs in `last_seen`. When everything was seen, the run is silent.
3. **One change per merged PR.** Direct commits are grouped by their conventional-commit scope, else one change per commit.
4. **Classify each change** as user-facing or internal from the evidence in the diff, in this order: files touched on a public surface (CLI commands and flags, public API routes, the OpenAPI spec, SDK exported symbols, UI routes and components, error messages, pricing or plan config, migrations that change customer data), then labels and conventional-commit type, then the linked issue (an issue opened by a user is a signal the user will notice the fix). Every classification cites at least one file path or diff line.
5. **Tier each user-facing change.** `launch`: a new capability, a new integration, a pricing or plan change, or a breaking change with a migration. `release`: an improvement or fix a user would notice, a deprecation, a security fix in something the user runs. Everything else is `internal`.
6. **Judgment calls.**
   - Mixed evidence: classify user-facing at `release`. A missed user-facing change costs more than a draft, and `launch`'s own decisions gate anything leaving the workspace.
   - Behind a feature flag that is off in production config: `internal`, recorded with the flag name. The event that turns the flag on is classified as the user-facing change.
   - Dependency bumps: `internal` unless the bump fixes a published vulnerability in something the user runs, or changes output the user sees.
   - Docs-only changes: `internal` unless they document a capability that shipped in the same event, in which case they belong to that change.
   - A revert cancels the change it reverts when both are in the same event; neither is handed to launch.
7. **Pick the audience** for each user-facing change: the `audiences` entry whose problem the change touches; the single audience when there is one; say which and why in one line.
8. **Hand off to launch.** One `launch` run per `launch`-tier change. One `launch` run for all `release`-tier changes in the event together, as one release. Pass the handoff in `references/method.md`: PR links, a plain-words summary of what changed for the user, the tier, the audience, and the evidence lines. Skip a change that already has a launch artifact or changelog entry. `launch` saves its own artifact and raises its own decisions.
9. **Mark seen** with `mark_seen("change-pipeline:<owner>/<repo>", [<every SHA classified>])` only after the classification artifact saves and the launch runs start, so a crash before that point redoes the event.

When a step needs an adapter that is missing, stop at that step and name what unlocks it, per conventions section 3.

## Output

- **Deliverable.** Follows `references/change-classification-template.md`: the event, user-facing changes, internal changes, changes behind flags, launch runs started. Match the specificity of `references/example-shalebranch.md`, not its repo or numbers.
- **Becomes.** One artifact per event with at least one user-facing change: `save_artifact(type: "other", title: "Change classification: <owner>/<repo> <short base>..<short head> <YYYY-MM-DD>", skill_used: "artemis:change-pipeline", tags: ["artemis", "change-pipeline", "<audience slug>"])`. The SHAs go to `mark_seen`. The launch drafts are `launch`'s artifacts.
- **Silent rule.** No user-facing change in the event: no artifact, no launch run, `mark_seen` for the SHAs, and one line: `change-pipeline: nothing new (threshold 1 user-facing change).`
- **Score.** The classification against the rubric, routed by conventions section 6. Below the `low` line, reclassify once from the diff; still low, raise the `answer` decision section 6 calls for ("Which of these changes are user-facing?") and hand nothing to launch for the changes in doubt.
- **Ends with.** No decision of its own. The run ends with the artifact link, the launch runs started, the coverage line (PRs read, SHAs skipped as seen) and the score. The decisions come from `launch`.

## Pitfalls

- Classifying from the PR title alone. The files on a public surface decide; titles mislead.
- Announcing a change behind a flag that is off. Users cannot see it.
- One launch run per small fix. Release-tier changes from one event go to launch together.
- Marking SHAs seen before the artifact saves, which loses the event on a crash.
- Handing a change to launch that already has a launch artifact or changelog entry.
- Treating a dependency bump as user-facing because the version number changed.
- Publishing, posting or opening a PR from this skill. It classifies and hands off; nothing leaves the workspace here.

## Related

- `artemis:launch`: drafts the announcement, changelog, social and email for each handoff, and raises the decisions.
- `artemis:changelog`: keeps the changelog page current from merged changes.
- `artemis:feedback-close`: writes shipped fixes back to the feedback records they came from.
- `artemis:roadmap-comms`: "you asked, we built" posts from shipped feedback.
