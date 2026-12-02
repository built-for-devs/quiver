---
name: research-ingest
description: "When the person has a transcript, document, URL, call recording or pile of notes and wants it turned into a research entry with themes, quotes, sentiment and hypothesis signals, and wants context updates proposed when the evidence supports them. Also use when they say 'file this interview', 'add this call to research', 'what did we learn from this transcript', 'ingest these notes', or the casual 'here's a call, pull the good stuff out'. For writing the questions before an interview, see interview-guide. For many sources across the open web, see signal-mining."
metadata:
  artemis-inputs: "source (transcript, doc, URL or notes), source type, audience"
  artemis-reads: "audience, hypotheses, objections, switchingDynamics, voice"
  artemis-pulls: "research"
  artemis-writes: "research, context-proposal, task"
  artemis-adapters: "meetings (optional), treg (optional)"
  artemis-output-type: "research-entry"
  artemis-public: "false"
  artemis-decision: "none"
---

# Research ingest

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: the audience entry (`audiences.<slug>`, else `icpDefinition`), `activeHypotheses`, `objections`, `switchingDynamics`, and `customerLanguage` from the voice fields. These decide what counts as a signal.
2. **Lists.** `list_research_entries` for the audience, to find an entry that already covers this source and to see which themes already exist.
3. **Memory.** `recall(query: "research ingest", scope: "me")` and `recall(query: "research ingest", scope: "workspace")` when the memory tools exist. Apply how the person likes entries written, never facts about the market.
4. **Rubric.** Look up the workspace rubric for `research-entry` (conventions, section 5). When there is none, offer the shipped one in `references/research-entry-rubric.md`.
5. **Source.** Take the source as given. When it is a URL, fetch it; when the page needs scraping and the Treg connector is connected, use it. When it is a meeting, use the workspace's `meetings` adapter to list and pull the transcript. Without the adapter, ask the person to paste the transcript.
6. **Questions.** Ask only what Quiver and the source don't answer: who was this person (role, stack, company size) when the source doesn't say, and whether names may be stored. When context already names the audience, confirm it in one line: "Context says this is the platform-engineer audience. Still right for this call?"

## Method

Load `references/method.md` for the extraction frame and the thresholds.

1. **Dedupe.** Check `last_seen("research-ingest")` when the run-state tools exist, and the research list by source URL or title. A source already filed is updated with `update_research_entry`, not saved twice.
2. **Classify the source.** Interview, support thread, call, survey free text, public post, internal doc. The class sets how much weight the evidence gets: first-hand statements from the audience outweigh opinions about the audience.
3. **Strip identity.** Store the speaker as a role and context ("staff engineer, 40-person fintech, Go and Postgres"), not a name, unless the person says names may be stored. Company names stay only when the source is public.
4. **Extract in the audience's words.** Pull jobs, pains, triggers, alternatives tried, switching costs, objections and vocabulary. Every quote is verbatim, attributed to the role, and carries where it sits in the source (timestamp, paragraph or URL fragment). Never paraphrase inside quote marks.
5. **Theme.** Group by what the speaker is trying to get done, not by topic words. Three to seven themes. A theme with one mention is marked `single source`; do not promote it.
6. **Sentiment.** One label per theme (positive, mixed, negative, neutral) and one overall, each with the quote that decided it. Sentiment about a competitor is recorded under that competitor's name.
7. **Hypothesis signals.** For each item in `activeHypotheses`, mark supports, contradicts or silent, with the quote. A contradiction gets the same weight as a support; list it first.
8. **Propose context.** Propose a change only when a claim is backed by two or more independent sources in `list_research_entries` including this one, or this source contradicts a current context statement with a first-hand quote. Call `get_context` again, read the field, and call `propose_context_update` with the full proposed value and a rationale that cites the entries. Never repeat items already in the field. Marketing truth never goes to memory.
9. **Follow-ups.** `create_task` only for a concrete gap the source opened ("ask three more staff engineers whether on-call pages route through Slack"), imperative and dated by the person.
10. **Mark seen.** After the entry saves, `mark_seen("research-ingest", [<source key>])`.

When a step needs an adapter that is missing, stop at that step and name what unlocks it, per conventions section 3.

## Output

- **Deliverable.** Follows `references/research-entry-template.md`, every section in order and within its word range. Match the specificity of `references/example-brackenbill.md`, not its lengths or numbers.
- **Becomes.** One research entry: `save_research_entry` with the audience, source URL or reference, the themes, quotes, sentiment and hypothesis signals from the template. Same-day rerun of the same source: `update_research_entry`.
- **Context.** Proposals go through `propose_context_update`; a person approves them in Quiver. In an agent run the key cannot propose, so the proposed wording goes into the entry's section 6 and the run raises one `yes_no` decision: "Propose these context updates from <source>?" A person carries a yes out in a session.
- **Score.** Against the rubric, routed by conventions section 6. Below the `low` line, redraft once from the source and rescore.
- **Ends with.** No decision in a session. The run ends with the research entry link, the coverage line (source read in full or in part, adapters missing), the score, and the list of context proposals made.

## Pitfalls

- Summarising instead of extracting. A paragraph of "the user liked X" is not a research entry; themes and verbatim quotes are.
- Treating a hypothesis as confirmed because the source was polite. Silent is a valid answer.
- Promoting a single-source theme to context.
- Storing a person's name, email or company from a private call.
- Merging two speakers' quotes into one. Keep the role attribution per quote.
- Paraphrasing inside quote marks, which corrupts `customerLanguage`.

## Related

- `artemis:interview-guide`: the questions to ask before the next interview.
- `artemis:signal-mining`: public signals across forums, issues, reviews and job posts.
- `artemis:jtbd-workshop`: synthesise many entries into jobs.
- `artemis:audience-review`: check audiences against real user data.
- `artemis:context-health`: find research that was never filed.
