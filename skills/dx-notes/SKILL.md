---
name: dx-notes
description: "When the person hits friction while working with the product and wants it turned into a tracker ticket with the context a maintainer needs: the command, the output, the versions, the steps and the impact. Also use when they say 'log this friction', 'file a ticket for that error', 'note this DX problem', 'that was confusing, write it up', 'turn this into an issue', or casually 'ugh that hung again, log it'. For a full product walk, see journey-audit. For feedback from customers and inboxes, see feedback-capture."
metadata:
  artemis-inputs: "friction note, where it happened, what was being tried"
  artemis-reads: "audience"
  artemis-pulls: "research, tasks"
  artemis-writes: "artifact, research, decision"
  artemis-adapters: "tracker"
  artemis-output-type: "dx-note"
  artemis-public: "false"
  artemis-decision: "yes_no"
---

# DX notes

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

## Intake

1. **Context.** `get_context`, then read only the field in `artemis-reads`: the audience entry (`audiences.<slug>`, else `icpDefinition`), to judge whether a new developer in that audience would hit the same friction.
2. **Lists.** `list_research_entries(product_signal: true, limit: 200)` (paged as conventions section 13 says: repeat with `limit` doubled while a call returns exactly `limit` rows), keeping the feedback records (entries whose `productNote` starts with `feedback;`, the line defined in `feedback-capture`, `references/method.md`), and `list_tasks`, for the same friction already recorded.
3. **Memory.** `recall(query: "DX friction tickets", scope: "me")` and `recall(query: "DX friction tickets", scope: "workspace")` when the memory tools exist. Apply what comes back to how the ticket is written (where it is filed, the labels the person prefers), not to what the product is.
4. **Rubric.** Look up the workspace rubric for `dx-note` (conventions, section 5). When there is none, offer the shipped one in `references/dx-note-rubric.md`.
5. **Adapter.** Duplicates are searched and the ticket is filed through the workspace's `tracker` adapter (Linear, GitHub Issues or Jira). When it is missing, the skill drafts and saves the note through step 5 of the method, then stops and says: "This step needs tracker (Linear, GitHub Issues or Jira). Connect one and run again."
6. **Questions.** Take everything possible from the session first: the command that was run and its output, the error text, the files and URLs open. Ask at most one question, and only when the session does not hold the answer: "What were you trying to do?" Never ask for something the session can read.

## Method

Load `references/method.md` for the redaction list, the classification scale and the ticket body.

1. **Capture the note verbatim.** Quote the person's words exactly, before interpreting. One friction per note. When the person describes several, split them and run each separately, up to five, raising one decision per ticket.
2. **Gather context from the session.** The command, its full output, the error text, the product version, runtime and OS (read with the version commands the session can run), the file and line, the URL, and what the person was trying to do. Do not ask for what a command can read.
3. **Redact before writing anything down.** Tokens, API keys, passwords, cookies, email addresses other than the team's, customer names, internal hostnames and IP addresses become `<REDACTED:type>`. List what was redacted by type and location, never by value. The redaction happens before the draft is saved to Quiver, not only before it is filed.
4. **Reproduce once when it is safe.** Run the failing command again and record whether it reproduced. Never rerun anything that sends, deletes, charges or reaches production; write `not reproduced: <reason>` instead.
5. **Classify.** Type (bug, docs gap, confusing error, missing capability, slowness, inconsistency), journey stage (Discovery, First Impression, Onboarding Setup, First Value, Adoption, Expansion, Advocacy), severity on the scale (Blocker, Slow, Rough, defined in `references/method.md`), and whether a new developer in the audience would hit it. The last judgment is yes, no or unknown, with the reason in one line.
6. **Check for duplicates.** Through the `tracker` adapter, `find issue` twice: once on the exact error text, once on the key nouns and the command. Also check `list_tasks` and the feedback research entries. When a match exists, no new ticket is filed. The `tracker` interface has no comment operation, so record the new occurrence as a feedback record: `save_research_entry` titled `Feedback: <problem title>`, `product_signal: true`, `product_note: "feedback; status: routed; ticket: <existing issue URL>; theme: <slug>"` (the slug of a feedback record already on that issue, or a new one), with "Source: dx-notes" in the body, state the match in the output, and end with no decision. The person can add the evidence to the issue by hand.
7. **Write the ticket.** Title by the formula in `references/method.md`, at most 80 characters. Body sections in order: What happened, What was expected, Steps to reproduce, Environment, Evidence, Impact, Suggested direction. Suggested direction is optional, one line, and labelled as a suggestion. Use only labels the tracker already uses on the issues found in step 6.
8. **Score and draft.** Fill `references/dx-note-template.md` and score it against the rubric.

## Output

- **Deliverable.** Follows `references/dx-note-template.md`, every section in order and within its word range. Match the specificity of `references/example-calloway.md`, not its lengths, product or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "DX note: <short title> <YYYY-MM-DD>", skill_used: "artemis:dx-notes", tags: ["artemis", "dx-notes", "<audience slug>"])`, saved after redaction. A same-day rerun for the same friction updates the saved artifact.
- **Score.** Against the rubric, routed by conventions section 6.
- **Ends with.** One `yes_no` decision per ticket: "File '<title>' in <tracker> as drafted?", with the score, the severity as the reason, and the evidence link (the failing command's output saved in the artifact, or the docs page involved). Recommend yes for Blocker and Slow; recommend no for Rough with no new-developer impact. The action is `{ "skill": "dx-notes", "params": { "artifact_id": "<id>" } }`.

### The closing block

End the run with the artifact link, a coverage line, the score and the Decisions block, as in conventions section 12. For this skill:

```text
Coverage: read the session's command output, tracker search (2 queries), 0 matching tasks, 0 matching feedback entries.
Score: 30/35

## Decisions
- D1 | yes_no | dx-notes | File 'calloway run: hangs 90s with no output when cache key contains a slash' in GitHub Issues as drafted? | recommend: yes | reason: severity Slow, reproduced, new developers hit it in the caching guide | score: 30/35 | evidence: docs/cache.md | artifact: dxn-0058
```

### Carrying out a yes

This mode runs only on a decision answered yes. Through the `tracker` adapter, create one issue with the exact title and body in the artifact. Then `save_research_entry` for the friction as a feedback record: titled `Feedback: <problem title>`, `product_signal: true`, `product_note: "feedback; status: routed; ticket: <issue URL>; theme: <slug>"`, with "Source: dx-notes" in the body. Then `complete_decision(id, result_url)` with the issue URL, or `complete_decision(id, error)` when the issue could not be created.

## Pitfalls

- Pasting the whole terminal. The evidence is the command, the failing output and the lines around the failure.
- A key or a customer name left in the output. Redaction happens first.
- A title that says "Confusing error". The title names where and what.
- Filing a duplicate because the search used only the person's words and not the error text.
- Prescribing a fix in the body. The body states the friction; the suggestion is one labelled line.
- Treating every annoyance as a Blocker. Severity follows the scale.

## Related

- `artemis:journey-audit`: when the friction is one of many and the whole path needs walking.
- `artemis:docs-review`: when the friction is a wrong or unclear doc and the page needs a full check.
- `artemis:feedback-capture`: when the feedback comes from meetings, inboxes or public issues rather than your own work.
- `artemis:feedback-route`: when an existing feedback record needs a ticket.
