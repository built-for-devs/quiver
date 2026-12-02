---
name: case-study
description: "When the person wants a case study from a customer's results and research, with the post sets for the client, the creators who built it and the workspace. Also use when they say 'write up the <client> result', 'turn this interview into a case study', 'customer win we can publish', 'what do we say about what they built', 'posts for the customer to share', or, casually, 'harbourline got a great result, can we do something with it'. For shorter proof pieces from quotes, see customer-story. For interviews, see customer-research."
metadata:
  artemis-inputs: "client, results (with source), creators (the client's people who built it), permission status, audience (optional)"
  artemis-reads: "positioning, audience, messaging, voice, proof"
  artemis-pulls: "research, quotes, content"
  artemis-writes: "content, artifact, context-proposal, task, decision"
  artemis-adapters: "none"
  artemis-output-type: "case-study"
  artemis-public: "true"
  artemis-decision: "yes_no"
---

# Case study

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, the audience entry, `messagingPillars`, `keyDifferentiators`, `brandVoice`, `wordsToUse`, `wordsToAvoid`, `customerLanguage`, `proofPoints`.
2. **Research and quotes.** `list_research_entries` for the client (interview transcripts, call notes) and `get_research_entry` on each. `list_quotes` for the client. The story is built from what the client said, with its source link.
3. **Existing content.** `list_content(content_type: "case_study")` to avoid repeating a story and to match the workspace's structure. `list_artifacts(type: "social_content")` for earlier post sets in the same voice.
4. **Results.** Ask for the numbers unless a research entry holds them: each with its baseline, period, who measured it and whether the client has approved it.
5. **Memory.** `recall(query: "case study", scope: "me")` and `recall(query: "case study", scope: "workspace")` when the memory tools exist.
6. **Rubric.** Look up the workspace rubric for `case-study` (conventions, section 5). When there is none, offer the shipped one in `references/case-study-rubric.md`.
7. **Questions.** Ask only what Quiver didn't answer: the results with their sources, the creators' names and roles, the permission status, and the channels the client and creators will post from. Confirm the rest: "Research entry R-52 is the interview with Lena Voss at Harbourline. Is she a creator for the post set?"

## Method

Load `references/method.md` for the results rules, the structure and the post-set format.

1. **Find the spine.** Four moves, in the client's words where they exist: the situation before, the decision (what they tried, why they chose this), what they built or changed, what happened. If the research cannot supply one of them, the missing move is a question for the person or a follow-up interview task, not a gap to fill with plausible text.
2. **Fix the results first.** Each result is a row: the metric, the baseline, the new value, the period, who measured it, and the approval status. The headline uses the strongest result that is measured, approved and attributable. Words of attribution are exact: "after moving" is not "because of".
3. **Match the depth to the audience.** For a developer audience the approach section carries the technical specifics the client supplied: stack, the configuration or code, the number of services, the time it took. A reader should be able to see what the client actually did. Link to the docs page that describes it.
4. **Get permissions before polish.** A permissions table records, for the client, each named person and each quote: approved, pending, or declined, with the date and the contact. No quote is used unapproved. A name or logo is used only with approval. When approval is pending, the draft stays internal and the decision's recommendation is `no`.
5. **Write the case study.** Headline with the result, snapshot table, challenge, approach, results, one quote, the client's advice to a peer, and a call to action that points to the trial or docs. Use the client's vocabulary; keep the workspace's `wordsToAvoid` out of it, quotes included: a quote that contains one is paraphrased with the client's approval, never edited silently.
6. **Write three post sets.** For the client, for each creator, and for the workspace. Each post has the channel, the text, the link, the asset needed, the person who posts it and its approval status. The creators' posts are in their own voice, drawn from their own words in the research; each creator approves theirs. The workspace posts credit the client and the creators by name, with permission. Nothing posts from this skill.
7. **Propose the proof.** Each approved result goes to `propose_context_update` as a `proofPoints` entry: the claim, its evidence (the research entry), and where it may be used (website, sales, outbound, decks, name allowed or not). Call `get_context` first and never repeat an existing entry.
8. **Create the follow-up work.** `create_task` for each pending approval, each missing asset (screenshot, architecture diagram) and each unverified number, dated and addressed to a named owner.

## Output

- **Deliverable.** Follows `references/case-study-template.md`, every section in order and within its word range. Match the specificity of `references/example-plover.md`, not its lengths, channels or numbers.
- **Becomes.** Two Quiver objects: the case study as `save_content(content_type: "case_study", title: "<Client>: <headline result>", body, tags: ["artemis", "case-study", "<audience slug>"])` (a draft), and the three post sets as one artifact, `save_artifact(type: "social_content", title: "Case study posts: <client> <YYYY-MM-DD>", skill_used: "artemis:case-study", tags: ["artemis", "case-study", "<audience slug>"])`. A same-day rerun uses `update_content` and `update_artifact`.
- **Score.** Against the rubric, routed by conventions section 6.
- **Ends with.** One `yes_no` decision: "Publish the <client> case study and its three post sets as drafted?", with the score, the biggest reason, and the evidence link (the research entry holding the client's approval or the interview). The decision is `no` while any named person, quote or number is pending approval.

## Pitfalls

- Leading with a result the client has not approved or that rests on a baseline nobody can name.
- "X% faster" with no period and no definition of faster.
- A quote tidied into something the client did not say.
- Post sets written in the workspace's voice for the client and the creators. Each is in the voice of the person who posts.
- Treating the case study as finished once approved. The proof point enters context so sales and the website use the same claim.
- Naming the client's customers or internal systems the client did not clear.

## Related

- `artemis:customer-story`: shorter proof pieces from the same quotes.
- `artemis:customer-research`: the interview that supplies the spine and the quotes.
- `artemis:social-publish`: carries out the approved post sets.
- `artemis:content-publish`: opens the pull request for the approved case study.
- `artemis:sales-kit`: uses the proof point this skill proposes.
