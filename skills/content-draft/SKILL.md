---
name: content-draft
description: "When the person wants a post written in the workspace's voice for one audience, from a calendar slot or a topic: blog post, technical explainer, social thread, video script or doc. Also use when they say 'draft the post for Thursday's slot', 'write up <topic>', 'turn this into an article', 'write the next post on the calendar' or 'can you just write something about webhooks'. For the plan that fills the calendar, see content-strategy. For an editorial pass on an existing draft, see content-review. For case studies, see case-study."
metadata:
  artemis-inputs: "audience, slot or topic, format"
  artemis-reads: "positioning, audience, messaging, voice, proof, objections, learnings"
  artemis-pulls: "calendar, research, content"
  artemis-writes: "artifact, content, task, decision"
  artemis-adapters: "none"
  artemis-output-type: "content-draft"
  artemis-public: "true"
  artemis-decision: "yes_no"
---

# Content draft

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

## Intake

1. **Context.** `get_context`, then read only: `positioningStatement`, `productCategory`, `coreProblem`, the audience entry (`audiences.<slug>`, else `icpDefinition`), `messagingPillars`, `keyDifferentiators`, `brandVoice`, `wordsToUse`, `wordsToAvoid`, `customerLanguage`, `proofPoints`, `objections`, `learnings`. A missing `objections` or `learnings` field is named in the coverage line; the run continues.
2. **Lists.**
   - `get_content_calendar`: find the slot named in the input, or the next open slot for the audience. A slot gives topic, pillar, audience, format and date.
   - `list_research_entries` filtered to the audience, and `list_quotes` for the same audience.
   - `list_content(limit: 100)` for published and draft posts, to catch overlap. `list_content` has no audience filter: search the returned titles for the topic, and `get_content` on each match to read its tags and audience. An overlap check that only saw an empty list from a narrower call has not run.
   - `list_artifacts(type: "content_strategy")`: the latest one, for pillars and cadence.
3. **Memory.** `recall(query: "content draft <audience>", scope: "me")` and the same with `scope: "workspace"` when the memory tools exist. Apply what comes back to how you write (length, structure, what the person always cuts), not to what the product is.
4. **Rubric.** Look up the workspace rubric for `content-draft` (conventions, section 5). When there is none, offer the shipped one in `references/content-draft-rubric.md`.
5. **Questions.** Ask only what Quiver didn't answer. A slot answers topic, pillar, audience and format; confirm them in one line: "The slot on 4 Dec is 'Retry budgets for webhooks', pillar Reliability, audience backend-leads, blog post. Right?" A bare topic gets the same single line with the audience and the nearest pillar ("Audience platform-engineers, pillar Reliability, blog post."), then the draft; never a list of findings followed by several questions. When the named audience is not in context, use the nearest audience entry or `icpDefinition`, say so in that line, and continue. When the input is a bare topic, ask for the one thing the post should make the reader do, unless the pillar's call to action already says it.

## Method

Load `references/method.md` for the structure per format and the claim-checking pass.

1. **Resolve the brief.** From the slot or the topic, write down: audience slug, the reader's question in `customerLanguage`, the format, the target length, the single next step for the reader. A topic with no calendar slot is allowed; say it is off-calendar in the brief and which pillar it serves. A topic that serves no pillar goes back to the person with the nearest pillar named.
2. **Check overlap.** Compare against `list_content`. If a published post already makes the same argument for the same audience, stop and offer `artemis:content-recycle` or a refresh task instead of a second post. If it overlaps in topic but not in argument, continue and link to it from the draft.
3. **Write the thesis.** One sentence a reader could disagree with. "Retries without a budget turn a slow dependency into an outage" is a thesis; "Webhooks matter" is a subject. Without a thesis there is no draft; ask for the angle.
4. **Collect evidence.** Every factual claim needs a source in `proofPoints`, a research entry, a quote, the product's documentation the person supplied, or a cited public source. List them in the evidence table as you go. When the argument needs a fact you can't source, drop the claim, narrow the argument to what is sourced, and `create_task` ("Source: <the claim> for '<title>'", imperative, concrete). Do not leave placeholders in the body. The task is created in this run, not offered:

   ```json
   { "title": "Source: 10x faster than competitors for 'Why flag evaluation latency matters'", "description": "The draft dropped the 10x speed claim: no proofPoint, research entry or cited benchmark supports it. Find a benchmark with method and date, or confirm it stays out.", "priority": "medium", "due_date": "2026-12-04" }
   ```

   The person saying "everyone knows it" is not a source; drop the claim and create the task.
5. **Outline to the format.** Use the structure for the format in `references/method.md`. A technical post opens on the problem as the reader meets it, not on the product. The product appears where the reader would reach for it.
6. **Draft in voice.** `brandVoice` sets register. Use `wordsToUse`; never use anything in `wordsToAvoid`; describe the problem in `customerLanguage`. Objections from `objections` that the reader would raise at this point get an answer in the text, in the order the reader would ask them.
7. **Vocabulary and claim pass.** Read the draft once for banned words and once for claims: each number, name, date and comparison maps to a row in the evidence table. Cut or fix what doesn't.
8. **Score.** Against the rubric. When the `reviewer` agent exists, run it on the draft and the rubric only; in chat, do the same pass inline with the draft and the rubric and nothing else. A sure-no hit is a low. Below `low`: redraft once against the two lowest dimensions, rescore.
9. **Save and decide.** As in Output.

## Output

- **Deliverable.** Follows `references/content-draft-template.md`, every section in order and within its word range. Match the specificity of `references/example-brackenly.md`, not its lengths, channels or numbers.
- **Becomes.**
  - One artifact with the whole deliverable (brief, draft, evidence, gaps): `save_artifact(type: "copywriting", title: "Content draft: <post title> <YYYY-MM-DD>", skill_used: "artemis:content-draft", tags: ["artemis", "content-draft", "<audience slug>"])`.
  - One content record holding only the publishable text, section 2 of the template: `save_content` with `content_type` one of `blog_post`, `doc`, `social_thread` or `video_script` (other types belong to `case-study`, `launch` and `landing-page`), `body` the publishable text, and `tags: ["artemis", "content-draft", "<audience slug>"]`. It saves a draft; no status is sent.
  - A rerun for the same slot and audience calls `update_artifact` and `update_content` on the records already saved. Every unsourced claim from step 4 is a `create_task` call made in the run, listed in the coverage line with its task id.
- **Score.** Against the rubric, routed by conventions section 6. When the workspace has no `content-draft` rubric (`get_rubric` errors), score against the shipped `references/content-draft-rubric.md`, say so in the score line, and still print the score.
- **Unattended runs (conventions 11a).** Never end on questions. Take the nearest audience and pillar, write the thesis from the slot or topic, list each assumption under Open decisions, raise one `answer` decision per assumption that changes the post, and still save the artifact and content record and end with the `yes_no` publish decision below.
- **Ends with.** One `yes_no` decision through `create_decision`: "Publish '<title>' to <the site or blog> as drafted?", with `recommend`, `reason` (the biggest strength or gap), `score`, `artifact_id` (the artifact, so the approver sees brief and evidence beside the draft), `evidence_url` (the strongest source in the evidence table), and `action: { "skill": "content-publish", "params": { "content_id": "<id>", "target": "pr" } }`. The content record's Quiver link goes in `summary`. Without `create_decision`, end with the Decisions block from conventions section 9.
- **Coverage line.** Slot or topic source, the research entries and quotes read, fields missing, tasks created.

## Pitfalls

- Writing the product into the first paragraph. The reader came with a problem.
- A thesis that is a topic. Test: could a reasonable reader say no?
- Placeholders such as "[stat here]" in a body. Cut the claim and file a task.
- Offering to file a sourcing task instead of calling `create_task`.
- Padding to hit a length. The range in the template is a range, and the short end is fine.
- Reusing an example's numbers. Every figure comes from the evidence table.
- Calling `content-publish` yourself. This skill drafts and raises the decision; the publish skill runs only on a yes.

## Related

- `artemis:content-strategy`: pillars, cadence and the calendar this skill draws slots from.
- `artemis:content-review`: an independent editorial pass on a draft written elsewhere.
- `artemis:content-publish`: carries out the yes on this skill's decision.
- `artemis:distribution`: per-channel drafts once the post is live.
- `artemis:content-recycle`: the answer when the topic is already covered.
