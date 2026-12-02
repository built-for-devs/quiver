---
name: social-publish
description: "Carries out a social post decision that a person has answered yes: posts it now or schedules it on LinkedIn, X or another connected social tool, then completes the decision with the post's URL. Runs only on a decision answered yes. Also use when they say 'publish the approved posts', 'schedule the posts I said yes to', 'push the social queue'. For drafting the posts, see social-pipeline. For one live post into per-channel drafts, see distribution."
metadata:
  artemis-inputs: "decision_id"
  artemis-reads: "voice"
  artemis-pulls: "decisions, artifacts, content"
  artemis-writes: "decision, distribution"
  artemis-adapters: "social"
  artemis-output-type: "none"
  artemis-public: "false"
  artemis-decision: "none"
---

# Social publish

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

This skill carries out. It runs only on a decision whose answer is yes. It never drafts, never edits a draft's meaning and never acts on a decision that is pending, answered no or answered with changes. It ends every run with `complete_decision(id, result_url | error)`.

## Intake

1. **Decision.** The input is a decision id. When none is given, call `list_decisions(status: "answered")` and keep the ones whose `action.skill` is `social-publish`. Run them one at a time in order of `scheduled_at`.
2. **Context.** `get_context`, then read only `brandVoice`, `wordsToAvoid` and `wordsToUse`. They are used for one last check, not for redrafting.
3. **Artifact.** `get_artifact` for `action.params.artifact_id`. The approved text is the post with `action.params.post_id`.
4. **Content item.** When the post belongs to a content item, `get_content` for the id in `action.params.content_id`.
5. **Adapter.** The workspace's `social` adapter must be connected and must support `action.params.platform`. When it is not, stop at this step, complete the decision with the error, and say: "This step needs a social tool (LinkedIn, X, Typefully or Buffer). Connect one and run again."
6. **Memory.** `recall(query: "social publishing", scope: "workspace")` when the memory tools exist, for account rules such as a required first comment or a blackout day.
7. **Questions.** None. The decision holds every parameter. A missing parameter is an error on the decision, not a question.

## Method

Load `references/method.md` for the preflight checks and the error table.

1. **Check the decision.** Status must be `answered`, `answer.choice` must be yes, `action.skill` must be `social-publish`. A `done` or `failed` decision is skipped and reported. A `no`, a `yes_with_changes` or a pending one is not carried out: the skill reports it and moves on without completing it.
2. **Check parameters.** Required: `artifact_id`, `post_id`, `platform`, `mode` (`post` or `schedule`). `scheduled_at` (ISO 8601 with offset) is required when `mode` is `schedule`.
3. **Match the approved text.** The decision's `summary` quotes the opening line of the approved text. The artifact's post must start with that line. When it does not, the draft changed after approval. Do not publish. Complete the decision with the error "Draft changed after approval".
4. **Preflight the text.** Platform length limit, exactly one link with UTMs, no word in `wordsToAvoid`, no leftover placeholder text. A failure is an error on the decision with the specific check named. Never edit the text to make it pass.
5. **Check the time.** For `schedule`, `scheduled_at` must be after the current time. A past time is an error: "Scheduled time had passed". Do not post immediately in its place, because the approval was for that time.
6. **Send.** Use the workspace's `social` adapter: post, or schedule at `scheduled_at`. Send the approved text unchanged.
7. **Read back.** Take the URL or scheduled-post id the adapter returns. When it returns neither, the post is treated as not sent, and the error is "No URL returned by the social tool". Do not retry a send that may have succeeded: check the adapter for the post first.
8. **Record.** When the post has a content item, call `add_distribution` with that content id, the platform and the URL. A distribution record failing twice is noted in the coverage line and does not fail the decision.
9. **Complete.** `complete_decision` with the result URL, or with the error. Exactly one call per decision.

Retry a failing adapter call at most twice (conventions section 3).

## Output

- **Deliverable.** A publish record following `references/publish-record-template.md`, printed in the session. No artifact is created; the decision's `result_url` is the record in Quiver. Match the specificity of `references/example-fernhook.md`.
- **Becomes.** A completed decision, and a distribution record on the content item when there is one.
- **Score.** None. This skill does not score.
- **Ends with.** `complete_decision`. Success:

```json
{
  "id": "dec_8f3a21",
  "result_url": "https://www.linkedin.com/feed/update/urn:li:share:7141120987654321"
}
```

  Failure:

```json
{
  "id": "dec_8f3a22",
  "error": "Draft changed after approval: artifact art_5b02d7 post p2 no longer starts with the approved opening line"
}
```

## Pitfalls

- Fixing a typo in an approved draft before sending. Approval was for that text. Send it as approved or report the problem.
- Posting a scheduled item immediately because its time passed.
- Retrying after a timeout without checking whether the first send succeeded. A duplicate post is worse than a missing one.
- Completing a decision that was answered no. Only yes decisions are carried out.
- Treating a platform the adapter does not support as a small gap. It is an error on the decision with the unlock named.

## Related

- `artemis:social-pipeline`: drafts the week and raises the decisions this skill carries out.
- `artemis:distribution`: per-channel drafts for a live post.
- `artemis:community-reply`: replies to threads; a yes there is posted by the person, not here.
- `artemis:decisions`: shows pending decisions and calls this skill for each yes.
