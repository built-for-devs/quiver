---
name: distribution
description: "When the person wants a live post turned into per-channel drafts with tracked links: LinkedIn, X, community threads, a newsletter blurb, each written natively, each with its own UTMs. Also use when they say 'distribute this post', 'promote the article we just published', 'write the social posts for this', 'where should this go and what do we say', 'make the UTM links' or 'we published it, now what'. For the weekly social calendar, see social. For a full launch, see launch. For turning old posts into new formats, see content-recycle."
metadata:
  artemis-inputs: "audience, content id or live URL, channels"
  artemis-reads: "audience, messaging, voice, proof"
  artemis-pulls: "content, campaigns"
  artemis-writes: "artifact, decision"
  artemis-adapters: "none"
  artemis-output-type: "distribution-kit"
  artemis-public: "true"
  artemis-decision: "per-item yes_no"
---

# Distribution

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

## Intake

1. **Context.** `get_context`, then read only: the audience entry (where they read, what they follow, how they describe the problem), `messagingPillars`, `keyDifferentiators`, `brandVoice`, `wordsToUse`, `wordsToAvoid`, `customerLanguage`, `proofPoints`.
2. **The post.** `get_content` for the content id, or the live URL when the post is not in Quiver. The record must be published and carry its live URL. A draft, or a published record with no URL, stops the run: "This post isn't live yet. Publish it first with `artemis:content-publish`, then run this again."
3. **Lists.** `list_campaigns`: a campaign the post belongs to supplies the `utm_campaign` value. `list_content`, then `get_content` on the rows whose tags name the same audience: earlier kits' channels and wording, so drafts don't repeat them.
4. **Memory.** `recall(query: "distribution <audience>", scope: "me")` and `scope: "workspace"` when the memory tools exist: which channels this person skips, who posts from which account.
5. **Rubric.** Look up the workspace rubric for `distribution-kit` (conventions, section 5); otherwise offer the shipped one in `references/distribution-kit-rubric.md`.
6. **Questions.** Confirm the channels in one line from the audience entry and memory: "Context says this audience reads LinkedIn, X and the r/devops thread. Draft those three?" Ask who posts each draft only when memory doesn't say.

## Method

Load `references/method.md` for channel formats, the UTM rule and the community rules.

1. **Find the post's one finding.** The sentence a reader would repeat. Take it from the post's thesis and its evidence table, not from its title. Every draft leads with a different angle on it, or the same finding in a different form.
2. **Pick channels.** Keep channels where the audience entry or research says they read; drop the rest and write the reason in the "skipped" table. A channel with no evidence that the audience is there is skipped, not guessed.
3. **Draft natively.** Follow the format of each channel in `references/method.md`. Never post the same text on two channels. One link per draft, always the post's live URL with that channel's UTMs.
4. **Build the UTMs.** `utm_source` is the channel, `utm_medium` the kind, `utm_campaign` the campaign slug or the post slug, `utm_content` the angle. Lowercase, hyphens, no spaces. Write the full URLs in the UTM table; a reader copies from the table.
5. **Check claims.** Every number, name and comparison in a draft is in the post's evidence table or `proofPoints`. A draft may leave claims out; it may not add them.
6. **Check voice and vocabulary.** `brandVoice`, `wordsToUse`, `wordsToAvoid`. Drafts for a person's account are first person and say what that person did; drafts for the company account say "we".
7. **Disclose.** A draft in a community says the poster works at the company in its first or second sentence, and leads with something useful to the thread without the link.
8. **Score.** Against the rubric. A sure-no hit is a low. Below `low`: redraft once against the two lowest dimensions and rescore.
9. **Save and decide.** As in Output.

## Output

- **Deliverable.** Follows `references/distribution-kit-template.md`, every section in order and within its word range. Match the specificity of `references/example-lumenfold.md`, not its channel mix, lengths or numbers.
- **Becomes.** One artifact: `save_artifact(type: "social_content", title: "Distribution kit: <post title> <YYYY-MM-DD>", skill_used: "artemis:distribution", tags: ["artemis", "distribution", "<audience slug>"])`. Same-day rerun on the same post and audience: `update_artifact`.
- **Score.** Against the rubric, routed by conventions section 6.
- **Ends with.** One `yes_no` decision per channel draft, through `create_decision`: "Post this <channel> draft from <account> as written?", with `recommend`, `reason`, `score`, `artifact_id` (the kit), `evidence_url` (the post's live URL). For LinkedIn and X the `action` is `{ "skill": "social-publish", "params": { "artifact_id": "<kit id>", "channel": "<channel>" } }`. For community threads and the newsletter blurb there is no `action`: the person posts it by hand and answers the decision. Without `create_decision`, end with the Decisions block from conventions section 9, one line per channel.
- **Coverage line.** Post read and its live URL (not fetched), channels kept and skipped, memory used.

## Pitfalls

- The same text pasted into four channels with the handle changed.
- A link in the first line of a community post.
- UTMs with capitals or spaces, or a missing `utm_campaign`, so the analytics page splits one campaign into three.
- Adding a claim that is in the draft but not in the post.
- Running on a post that isn't live.
- Posting. This skill writes drafts and decisions; `social-publish` carries out a yes on LinkedIn and X.
- Treating a channel as "standard" with no evidence the audience is there.

## Related

- `artemis:content-publish`: makes the post live before this skill runs.
- `artemis:social-publish`: carries out a yes on LinkedIn and X drafts.
- `artemis:newsletter`: takes the blurb for the next issue.
- `artemis:content-recycle`: new formats from older posts.
- `artemis:community-reply`: replies in a thread, as opposed to a new post.
