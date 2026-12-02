---
name: listening
description: "When the person wants a recurring watch on the threads where the audience talks about the problem, including the threads AI assistants cited in the latest visibility run (Reddit, LinkedIn, YouTube, Quora, X), with reply drafts in the workspace voice and the top signals filed as research. Also use when they say 'check the mentions', 'find threads to reply to', 'what is being said about us and the problem', 'listening run', 'reply drafts', or the casual 'anything worth replying to'. For one-off research on a question, see signal-mining. For posting, see social."
metadata:
  artemis-inputs: "keywords, competitors, platforms, threshold"
  artemis-reads: "positioning, audience, competitors, voice, proof, aiVisibility"
  artemis-pulls: "research, competitors"
  artemis-writes: "artifact, research, decision"
  artemis-adapters: "listening, ai-visibility, treg (optional), social (optional)"
  artemis-output-type: "signals-report"
  artemis-public: "true"
  artemis-decision: "per-item yes_no"
---

# Listening

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, `coreProblem`, the audience entry (`audiences.<slug>`, else `icpDefinition`), `competitiveLandscape`, `brandVoice`, `wordsToUse`, `wordsToAvoid`, `customerLanguage`, `proofPoints`, and `aiVisibility` when present (the sets and the brand and competitor terms).
2. **Lists.** `list_competitors` for names to watch. `list_research_entries` for earlier signals on the same themes, so a repeat is counted, not re-reported.
3. **Run state.** Keep the `run_id` `get_skill` returned, if any (conventions section 11b). `last_seen("listening")` returns the mention ids already handled.
4. **Memory.** `recall(query: "listening replies", scope: "me")` and `recall(query: "listening replies", scope: "workspace")` when the memory tools exist. Apply reply preferences (length, sign-off, platforms to skip).
5. **Rubric.** Look up the workspace rubric for `signals-report` (conventions, section 5). When there is none, offer the shipped one in `references/signals-report-rubric.md`; in the agent, raise an `answer` decision asking for it to be confirmed and stop.
6. **Adapters.** The skill needs the workspace's `listening` adapter (MentionDrop, Common Room or Treg web monitoring) for mentions and pain signals, and `ai-visibility` for the threads the assistants cited. When a required adapter is missing, stop at that step and say what unlocks it: "This step needs listening (MentionDrop, Common Room or Treg web monitoring). Connect one and run again." Treg (optional) adds web monitoring across sites the listening tool does not cover.
7. **Questions.** Ask only what Quiver doesn't answer: platforms to include and the threshold if the workspace has none. Confirm the keywords from context in one line.

## Method

Load `references/method.md` for the qualification test, the reply rules and the ranking.

1. **Build the watch list.** Keywords from `customerLanguage` and `coreProblem` (the problem, in the audience's words), competitor names from `list_competitors`, and the brand and competitor terms from `aiVisibility.sets` when present. Never watch a phrase from `wordsToAvoid` as a keyword.
2. **Pull cited threads first.** Call `get_visibility_history(set, 1)` for the latest run. Take the third-party citations that are threads (Reddit, LinkedIn posts, YouTube videos, Quora questions, X posts). These are threads assistants already read and quote; a reply there is read twice. Mark them `cited`.
3. **Pull mentions.** From the `listening` adapter, mentions of the keywords and competitors since `last_seen`. Drop every id already in `last_seen`.
4. **Qualify.** A thread is reply-worthy only when all hold: a developer in the audience states or asks about the problem; the question is open or the answer is wrong or incomplete; the thread is recent enough to still be read (the method sets the window per platform); and the product genuinely addresses what is asked. Everything else is a signal, not a reply.
5. **Rank.** Cited threads first, then by fit with the problem, recency and the thread's reach. Keep the ranking factors visible.
6. **Draft replies.** For each reply-worthy thread, draft a reply in `brandVoice`: answer the question first, say who is writing and the affiliation, mention the product only when it answers what was asked, and link only when asked or when the page is the answer. Claims come from `proofPoints`. Drafts for platforms the `social` adapter covers (LinkedIn, X) name the adapter; for the rest the draft is for the person to post.
7. **Collect signals.** Across all items kept or dropped, note themes: repeated pains, competitor complaints, new vocabulary. Count distinct authors. The top three themes become research entries; others stay in the artifact.
8. **Apply the silent rule.** If there are no reply-worthy threads and no theme with three or more distinct authors, the whole output is `listening: nothing new (threshold 1 reply-worthy thread or 3 authors on a theme).` No artifact, no decision. Still call `mark_seen` for what was read, and `run_finished` when there is a `run_id`.
9. **Save.** `save_research_entry` for up to three top signals, `source_type: "social"` (or `"forum"` for forum threads), titled `Listening signal: <one line>`. Research entries have no tags; the title prefix finds it. `save_artifact` for the Signals artifact.
10. **Decisions.** One decision per reply draft (below). Then `mark_seen("listening", [<mention ids>])` and `run_finished(run_id, status, summary)` when there is a `run_id`.

## Output

- **Deliverable.** Follows `references/signals-report-template.md`, every section in order and within its word range. Match the specificity of `references/example-basaltdb.md`, not its lengths or numbers.
- **Becomes.** One artifact: `save_artifact(type: "social_content", title: "Signals: <keywords or theme> <YYYY-MM-DD>", skill_used: "artemis:listening", tags: ["artemis", "listening", "<audience slug>"])`, up to three research entries, and one decision per reply.
- **Score.** Against the rubric, routed by conventions section 6. Public results always become decisions, whatever the score.
- **Ends with.** One `yes_no` decision per reply, created with `create_decision` (or the Decisions block when the tool does not exist): "Post this reply to <thread title> on <platform>?", with `recommend`, a reason that names whether the thread was cited by an assistant, the score and the thread URL as evidence. For a platform the `social` adapter covers (LinkedIn, X), the action is `{ "skill": "decisions", "params": { "mode": "adapter", "adapter": "social", "operation": "post", "payload": { "account_id": "<the workspace's account id from the integrations config>", "text": "<the reply as drafted>", "reply_to": "<the thread's post id>" } } }`, and the decision's `summary` shows that payload in full: the account, the post replied to and the whole reply text (conventions section 9). A yes posts exactly that reply and the decision completes with the post URL the adapter returns. For a forum, Hacker News, Reddit or any platform no adapter can post to, the action is `{ "skill": "decisions", "params": { "mode": "handoff", "text": "<the reply as drafted>", "target_url": "<thread url>" } }`: the person posts it and gives back the link, which completes the decision. Nothing is posted, sent or contacted without the yes.

## Pitfalls

- Replying where the product is a stretch. A reply that does not answer the question harms the brand.
- Hiding the affiliation.
- Linking in every reply.
- Posting into a thread whose rules forbid it; check the rules.
- Counting one thread's replies as many authors.
- Re-reporting mentions already handled; `last_seen` exists for this.
- Skipping cited threads because they are old; an assistant is still reading them.

## Related

- `artemis:signal-mining`: one question across public sources.
- `artemis:ai-visibility`: the run whose citations this skill reads.
- `artemis:social`: posting and scheduling.
- `artemis:community-marketing`: replies inside the workspace's own community.
- `artemis:decisions`: carry out a yes in session.
