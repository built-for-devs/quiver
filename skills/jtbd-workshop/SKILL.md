---
name: jtbd-workshop
description: "When the person wants to run a jobs-to-be-done workshop with their team or with developers, or to synthesise one that already happened: prep from existing research, a facilitation guide, then jobs written out and context changes proposed. Also use when they say 'JTBD workshop', 'run a jobs session', 'synthesise the workshop', 'what jobs are our developers hiring us for', 'workshop notes to jobs', or the casual 'we did a sticky note session, now what'. For one-to-one calls, see interview-guide. For filing raw notes, see research-ingest."
metadata:
  artemis-inputs: "audience, mode (prepare or synthesise), participants, session length, workshop notes (synthesise mode)"
  artemis-reads: "positioning, audience, hypotheses, objections, switchingDynamics, voice"
  artemis-pulls: "research"
  artemis-writes: "artifact, research, context-proposal, task, decision"
  artemis-adapters: "none"
  artemis-output-type: "jtbd-workshop"
  artemis-public: "false"
  artemis-decision: "yes_no"
---

# JTBD workshop

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, `coreProblem`, the audience entry (`audiences.<slug>`, else `icpDefinition`), `activeHypotheses`, `objections`, `switchingDynamics`, `customerLanguage`.
2. **Lists.** `list_research_entries(segment: <audience slug>)`, and `list_quotes`. Prep reads these; the workshop does not start from a blank wall.
3. **Memory.** `recall(query: "jtbd workshop", scope: "me")` and `recall(query: "jtbd workshop", scope: "workspace")` when the memory tools exist.
4. **Rubric.** Look up the workspace rubric for `jtbd-workshop` (conventions, section 5). When there is none, offer the shipped one in `references/jtbd-workshop-rubric.md`.
5. **Mode.** Prepare (no workshop yet) or synthesise (notes exist). If an artifact titled "JTBD workshop: <audience>" already exists, `get_artifact` it and continue it in synthesise mode.
6. **Questions.** Ask only what Quiver doesn't answer: who will be in the room (team, customers, or both), how long, and for synthesise mode, the notes or photos transcribed. Confirm the audience from context in one line.

## Method

Load `references/method.md` for the job statement format, the clustering rules and the session agenda.

**Prepare mode**

1. **Read the evidence first.** From the research list, pull the jobs, triggers and alternatives already recorded. These become the starting wall, labelled by source, so the room corrects them rather than invents them.
2. **Choose the question.** One question per workshop: "What are developers hiring <product category> to do?" or "Why do they stop?" Do not run both.
3. **Select participants.** Customers and team in separate rounds when both attend, so the team does not speak for the customer. Ask for at least three people who have used the product in the last 90 days.
4. **Write the agenda.** Use the 90-minute shape in the method: frame, individual writing, share and cluster, job statements, force mapping, vote, close. Mark what to cut at 60 minutes.
5. **Write the facilitation notes.** Silent writing before talking, one idea per note, no product names on notes, how to handle a loud participant and how to capture the room afterwards (photo of each cluster plus a typed transcript).

**Synthesise mode**

6. **Transcribe.** Turn the notes into a list, one idea per line, tagged with who wrote it (role) and which round.
7. **Cluster by job, not topic.** Group notes by the progress the developer wants. Name each cluster as a job statement: "When <situation>, I want to <motivation>, so I can <outcome>." The situation comes from the notes, in the participants' words.
8. **Check each job against the evidence.** For each job, count independent sources in the research list plus this workshop. A job with only workshop support from the team is `team belief`; a job with participant or research support is `supported`. Do not merge the two.
9. **Map forces.** For each supported job, write push, pull, anxiety and habit from the notes and `switchingDynamics`.
10. **Rank.** By frequency (how many participants named it) and importance (the participant vote). Show both, never a single blended number.
11. **Propose context.** For jobs that clear the threshold (two independent sources), compare with `coreProblem`, `icpDefinition` or the audience entry, call `get_context`, and prepare `propose_context_update` payloads with complete values and cited evidence. Team beliefs never become proposals.
12. **File the workshop.** `save_research_entry(title: "JTBD workshop: <audience> <YYYY-MM-DD>", source_type: "other", raw_notes: <the synthesis>, contact_segment: <audience slug>)` for the synthesis, so other skills can pull it by that title prefix. Research entries have no tags. `create_task` for each gap ("validate job 3 with five developers who stopped using the product").

## Output

- **Deliverable.** Follows `references/jtbd-workshop-template.md`, every section in order and within its word range. Match the specificity of `references/example-kestrel-queue.md`, not its lengths or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "JTBD workshop: <audience> <YYYY-MM-DD>", skill_used: "artemis:jtbd-workshop", tags: ["artemis", "jtbd-workshop", "<audience slug>"])`; the same artifact is updated with `update_artifact` when synthesise mode runs. A research entry for the synthesis.
- **Score.** Against the rubric, routed by conventions section 6. Prepare mode scores sections 1 to 5; synthesise mode scores the whole.
- **Ends with.** In synthesise mode, one `yes_no` decision: "Propose these <n> context updates from the <audience> workshop?", with the score, the biggest reason and the evidence link. A yes calls `propose_context_update` once per field; a person approves in Quiver. In an agent run the key cannot propose, so the wording stays in section 8 and a person carries the yes out in a session. Prepare mode ends with no decision.

## Pitfalls

- Clustering by topic ("onboarding", "docs") instead of by job.
- Letting the team's beliefs outvote what customers said.
- Skipping silent writing, which hands the room to the loudest person.
- One blended ranking number that hides the difference between frequent and important.
- Proposing context from a workshop with no customers in it.
- Job statements that describe a feature ("when I use the dashboard").

## Related

- `artemis:interview-guide`: one-to-one calls that test the jobs found here.
- `artemis:research-ingest`: file notes and transcripts.
- `artemis:audience-review`: check whether the jobs belong to the audiences on file.
- `artemis:positioning-memo`: turn confirmed jobs into positioning options.
