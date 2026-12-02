---
name: rubric
description: "When the person wants to write, edit or save the rubric Artemis scores an output type against. Interviews the person, starts from a skill's shipped rubric when one exists, and saves the result to Quiver as the workspace's rubric. Also use when they say \"make a rubric for launch posts\", \"save the shipped rubric\", \"our scores are too generous\", \"what does a 5 look like\", \"edit the copywriting rubric\" or \"no rubric for this skill\". For first-time setup of several rubrics at once, see onboarding."
metadata:
  artemis-inputs: "output type, audience (optional), examples the person gives (optional)"
  artemis-reads: "positioning, audience, voice"
  artemis-pulls: "rubrics, artifacts"
  artemis-writes: "artifact"
  artemis-adapters: "none"
  artemis-output-type: "rubric"
  artemis-public: "false"
  artemis-decision: "yes_no"
---

# Rubric

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

A rubric says what a 0, 2, 4 and 5 look like on each dimension of one output type, plus the sure-yes and sure-no lines and the thresholds. Every scoring skill reads it. This skill writes one with the person, in the exact file format of `skills/_template/references/deliverable-rubric.md`, and saves it to Quiver.

## Intake

1. **Context.** `get_context`, then read only `brandVoice`, `wordsToUse`, `wordsToAvoid`, `positioningStatement` and the audience entry when an audience is set. The voice fields feed the sure-no lines; positioning helps write "what's scored" in the workspace's terms.
2. **Existing rubric.** `get_rubric(output_type, audience)` when that tool exists; otherwise `list_artifacts(type: "rubric")` and match the title `Rubric: <output_type>`. When one exists, this run edits it.
3. **Shipped rubric.** Find the skill whose `artemis-output-type` equals the output type and read its `references/<deliverable>-rubric.md`. That is the starting point offered to the person.
4. **Examples.** `list_artifacts(type: <the matching Quiver artifact type>, status: "live")` for outputs the workspace shipped; the person may also paste or link outputs.
5. **Memory.** `recall(query: "rubric for <output_type>", scope: "me")` and the same with `scope: "workspace"`, when the memory tools exist.
6. **Questions.** Ask only what Quiver didn't answer. When the person names an audience slug that context doesn't hold, use the slug as given (the rubric's `audience` is a label, not a lookup), say in one line that context has no entry by that name, and continue; never stop on it. When a workspace rubric exists, confirm instead of re-asking: "The workspace rubric for launch-kit has six dimensions and high at 8. Editing that one?"

## Method

The interview and the writing rules are in `references/method.md`.

1. **Pick the output type.** It must equal a skill's `artemis-output-type` slug, or a new slug the person names for a custom skill (lowercase kebab-case). Audience is optional; a rubric with an audience applies only to that audience's runs.
2. **Choose the starting point.** In order: the workspace rubric (edit it), the shipped rubric (offer it: "The launch skill ships a rubric with six dimensions. Start from it?"), or nothing (a custom output type). Recommend the shipped rubric whenever one exists; a rubric written from nothing drifts from the skill's method.
3. **Interview.** When a shipped rubric exists and the request names the output type, draft first: write the rubric from the shipped one plus context (steps 4 to 7), show it, and put the interview questions it did not answer under the draft as optional tuning, never before it. Otherwise six questions, one at a time, skipping any the starting point answers to the person's satisfaction:
   1. Who reads this output, and what do they do right after?
   2. Show me one you would ship as is. What makes it good?
   3. Show me one you would never ship. What is the first thing wrong?
   4. What would make you stop reading in the first ten seconds?
   5. What must be checkable without opening anything else (a link, a number, a command)?
   6. How strict: should most drafts land a decision, or most go straight through?
4. **Write the dimensions.** Four to eight. Each comes from the skill's method or from an interview answer, never from general taste. Each gets: name, **What's scored**, a 0/2/4/5 **Score guide** where every level is a concrete, observable description, and **Maps to** (one of the seven journey stages Discovery, First Impression, Onboarding Setup, First Value, Adoption, Expansion, Advocacy; an AARRR stage; or Cross-cutting). Judgment: when two answers point at the same property, merge them into one dimension; when a dimension can't be scored from the output alone, cut it.
5. **Write the lines.** Sure yes: two to four lines, each checkable in the output. Sure no: always "Uses a word from `wordsToAvoid`." and "States a figure, customer or quote not in context, research or a cited source.", plus one or two from question 3 and 4.
6. **Set thresholds.** `high` and `low` on the 0 to 10 scale. Default `high: 8`, `low: 5`. Stricter (question 6 says most should land a decision): `high: 9`. Looser: `low: 4`. Never below `low: 3` or above `high: 9`.
7. **Score the draft.** Score the drafted rubric against `references/rubric-rubric.md` (conventions section 6), inline: set aside the interview and score only the draft. Fix any dimension that scores 2 or lower before showing it.
8. **Show and confirm.** Show the full rubric and ask the decision question below. Apply edits the person gives and show it again.
9. **Save on yes.** New: `save_artifact(type: "rubric", title: "Rubric: <output_type>", content: <the rubric file>, skill_used: "artemis:rubric", tags: ["artemis", "rubric", "<output_type>", "<audience slug>"])`. When Quiver refuses the `rubric` type, save with `type: "other"`, the same title and tags, and say so. Existing: `update_artifact(artifact_id, content)`; the old version stays in its history. Set `shipped: false` in the saved file's frontmatter, and `audience` to the slug or `any`.

## Output

- **Deliverable.** One rubric file following `references/rubric-template.md`, which is the format of `skills/_template/references/deliverable-rubric.md`. Match the specificity of `references/example-quillstack.md`, not its dimensions or thresholds.
- **Becomes.** One Quiver artifact titled `Rubric: <output_type>`, type `rubric`, or an update of the existing one.
- **Score.** Against `references/rubric-rubric.md`, routed by conventions section 6. Below `low` after one redraft, show the score and the lowest dimension with the decision.
- **Unattended runs (conventions 11a).** Never stop on the interview or the audience: draft from the shipped rubric, list each assumption (audience label, thresholds) under the draft, score it, and end with the save decision below.
- **Ends with.** One `yes_no` decision, asked in the session because the person is present: "Save this as the workspace's rubric for <output_type>?" with the score and the biggest reason. In the agent this skill doesn't run; the agent raises an `answer` decision asking for the rubric to be confirmed (conventions section 5), and a person answers it by running this skill.

## Pitfalls

- Score guides that say "good", "strong" or "clear" without saying what the reader sees. Each level describes the output.
- Dimensions that need information outside the output ("drove signups"). Those are results, not quality.
- Dropping the two standard sure-no lines.
- Writing a rubric from nothing when a shipped one exists.
- Stopping to ask about an audience or the interview before any draft exists when a shipped rubric is there to start from.
- Changing the file format: frontmatter keys, the 0/2/4/5 levels, Total, Sure yes, Sure no, Shape. Scorers parse it.
- Saving a second rubric for an output type that already has one.

## Related

- `artemis:onboarding`: saves several shipped rubrics at once during setup.
- `artemis:context-health`: finds rubrics that contradict the voice or wordsToAvoid.
- `artemis:decisions`: when an agent decision asks for a rubric to be confirmed.
