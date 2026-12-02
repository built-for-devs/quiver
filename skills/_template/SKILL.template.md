---
name: your-skill
description: "When the person wants <the job this skill does>. Also use when they say <three to six trigger phrases, one of them casual>. For <neighbouring job>, see <other-skill>."
metadata:
  artemis-inputs: "audience, <other inputs>"
  artemis-reads: "positioning, audience, voice, proof"
  artemis-pulls: "research, competitors"
  artemis-writes: "artifact, decision"
  artemis-adapters: "none"
  artemis-output-type: "your-deliverable"
  artemis-public: "true"
  artemis-decision: "yes_no"
---

# Your skill

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, the audience entry, `brandVoice`, `wordsToUse`, `wordsToAvoid`, `proofPoints`.
2. **Lists.** `list_research_entries` filtered to the audience; `list_competitors`.
3. **Memory.** `recall(query: <the task>, scope: "me")` and `recall(query: <the task>, scope: "workspace")` when the memory tools exist.
4. **Rubric.** Look up the workspace rubric for `your-deliverable` (conventions, section 5). When there is none, offer the shipped one in `references/deliverable-rubric.md`.
5. **Questions.** Ask only what Quiver didn't answer. When context already answers something, confirm it in one line rather than asking again: "Context says the audience is platform engineers at Series A companies. Still right for this one?"

## Method

The steps, in order, with each judgment call written out: what to weigh, what to skip and why, and what to do when the inputs disagree. Load `references/method.md` when a step needs framework detail.

1. ...
2. ...
3. ...

## Output

- **Deliverable.** Follows `references/deliverable-template.md`, every section in order and within its word range. Match the specificity of `references/example-deliverable.md`, not its lengths, channels or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "<Deliverable>: <subject> <YYYY-MM-DD>", skill_used: "artemis:your-skill", tags: ["artemis", "your-skill", "<audience slug>"])`.
- **Score.** Against the rubric, routed by conventions section 6.
- **Ends with.** One `yes_no` decision: "<Publish | Send | File> <the deliverable> as drafted?", with the score, the biggest reason, and the evidence link.

## Pitfalls

- ...
- ...

## Related

- `artemis:<skill>`: when the person wants <neighbouring job>.
