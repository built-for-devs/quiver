---
name: content-publish
description: "Carries out an approved publish decision: opens the pull request or creates the CMS entry for a content item, then completes the decision with the result link. Runs only on a decision answered yes. Also use when the person says 'publish the approved post', 'open the PR for that article', 'put the post in the CMS' or 'carry out the yes on the blog post'. For drafting the content, see content-draft. For answering decisions in a session, see decisions."
metadata:
  artemis-inputs: "decision id"
  artemis-reads: "none"
  artemis-pulls: "decisions, content"
  artemis-writes: "content, decision"
  artemis-adapters: "publish"
  artemis-output-type: "none"
  artemis-public: "false"
  artemis-decision: "none"
---

# Content publish

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

This skill carries out a decision. It runs only on a decision whose answer is yes, and it ends with `complete_decision(id, result_url | error)`. It drafts nothing, scores nothing and raises no decision of its own. Without a yes, it does nothing.

## Intake

1. **The decision.** A decision id from the input, from the `decisions` skill or from the agent's carry-out. With no id, `list_decisions(status: "answered")` and keep those whose `action.skill` is `content-publish`; if there are several, list them and ask which, one line each.
2. **Context.** None. This skill reads no marketing context. The content record carries the text; the workspace's `integrations` config (read through the `publish` adapter) carries paths and field mappings.
3. **Content.** `get_content` for `action.params.content_id`.
4. **Adapter.** The workspace's `publish` adapter: GitHub repo, Quiver content API or Webflow.
5. **Questions.** None when the decision names the content and the target. When `target` is missing from `action.params`, use `pr` if the adapter is a repo and `cms` otherwise, and say so in the record.

## Method

Load `references/method.md` for the checks, the PR and CMS mappings and the failure messages.

1. **Check the decision.** Every check must pass, or the skill stops and does nothing else:
   - `status` is `answered` (not `pending`, `done` or `failed`).
   - The answer is a plain yes. `yes_with_changes` is not a yes: say the redraft belongs to `artemis:content-draft` and stop. A no does nothing.
   - `action.skill` is `content-publish`.
   - The content record has not changed since the decision was created. If it has, call `complete_decision(id, error: "content changed after the decision was created; redraft or re-raise the decision")` and stop.
2. **Check the content.** The record has a title, a slug and a body, and its tags name the audience. A record whose status is `published` or that already carries `published_at` stops the run: `complete_decision(id, error: "content already published at <canonical_url>")`.
3. **Check the adapter.** Without a connected `publish` adapter, stop at this step and call `complete_decision(id, error: "no publish adapter connected")`. Say what unlocks it: a GitHub repo, the Quiver content API or Webflow, connected in the plugin settings.
4. **Map the content.** For `pr`: the file path from the integrations config plus the slug (`<blog path>/<slug>.md`), front matter built from the content's front-matter fields, body unchanged. For `cms`: the collection and field mapping from the integrations config. Map text as it is. Never edit, shorten or "fix" the body at this step.
5. **Refuse overwrites.** If the file path or the CMS entry slug already exists, stop with `complete_decision(id, error: "<path or slug> already exists")`. Updating an existing page is a different job and needs its own decision.
6. **Publish.** For `pr`: a branch named `artemis/<slug>`, one commit, one pull request against the default branch. Open it; never merge it, never force-push. For `cms`: create the entry as a draft, and set it live only when `action.params.live` is `true`.
7. **Verify.** Read back through the adapter: the PR's changed files are exactly the one content file (and any assets the content record lists), or the CMS entry's title, slug and body equal the record's. A mismatch is an error: report it in `complete_decision`, leave the PR or entry in place and name it.
8. **Record.** Only when the piece is live at a public URL (a CMS entry set live, or a PR the adapter reads back as merged and deployed), call `update_content(content_id: "<id>", canonical_url: "<live url>", published_at: "<ISO 8601 time it went live>")`. An open PR or a draft CMS entry is not live: write nothing to the content record. Never send a status: `update_content` has no status parameter, and a piece's status moves only in the Quiver app.
9. **Complete.** `complete_decision(id, result_url: "<live URL>")` for a live piece; `complete_decision(id, result_url: "<PR or draft entry URL>")` when the result is an open PR or a draft entry. A failure at any step above: `complete_decision(id, error: "<step>: <message>")`. Retry a failing adapter call at most twice before that.
10. **Tell the person.** One line: "Mark '<title>' published in Quiver: no tool can set a piece's status." For an open PR or a draft entry, the line says the piece goes live when the PR is merged or the entry is set live, and that the person then marks it published in Quiver.

When `get_skill` returned a `run_id`, `run_finished(run_id, status, summary)` closes the run with the decision id in the summary, whatever the host (conventions section 11b).

## Output

- **Deliverable.** A publish record, following `references/publish-record-template.md`: it is the PR description, or the CMS entry's notes, and it is printed in the session. Match the specificity of `references/example-mossbank.md`, not its paths or fields.
- **Becomes.** No Quiver artifact. The writes are `update_content(content_id, canonical_url, published_at)` on the content record when the piece is live, and `complete_decision` on the decision.
- **Score.** None. The score was set by the skill that raised the decision; this skill copies it into the record.
- **Ends with.** `complete_decision(id, result_url)` or `complete_decision(id, error)`, then one line: the result link or the error, the line asking the person to mark the piece published in Quiver, and the coverage line (adapter used, checks passed).

## Pitfalls

- Treating a pending or `yes_with_changes` decision as approval.
- Editing the body to fit the target. A body that doesn't fit goes back as an error.
- Merging the PR. A person merges.
- Overwriting an existing page because the slug matched.
- Setting a CMS entry live because the question said "publish". Live needs `params.live: true`.
- Completing the decision with a link that was not read back.
- Trying to set the piece's status through `update_content`. Status moves only in the Quiver app; the person marks it published there.
- Running on a decision whose action names another skill.

## Related

- `artemis:content-draft` and `artemis:migration-guide`: raise the decisions this skill carries out.
- `artemis:decisions`: answers decisions in a session and calls this skill on each yes.
- `artemis:distribution`: per-channel drafts once the content is live.
- `artemis:content-review`: an editorial pass before the decision is answered.
