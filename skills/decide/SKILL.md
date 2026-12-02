---
name: decide
description: "When the person has a decision to make and wants a structured workflow that picks the load-bearing questions, walks through them, reaches a call (or \"wait\"), and records the rationale with a revisit date. Based on the 37signals Guide to Making Decisions (38 questions) plus house additions such as Q39 opportunity cost. Triages to 6 to 8 relevant questions per decision instead of forcing the full set. Also use when they say \"help me decide\", \"should I [X]\", \"I need to make a decision about\", \"stuck on a decision\", \"deciding between\", \"go/no-go on\", or the casual \"what should I do about this\". Making the decision is the act of logging it. For approving decisions Artemis raised, see decisions. For turning an impossible-looking problem into options first, see unstuck."
metadata:
  version: "0.3.0"
  artemis-inputs: "the decision, stakes, reversibility, deadline, context"
  artemis-reads: "positioning, hypotheses, learnings"
  artemis-pulls: "artifacts, research"
  artemis-writes: "artifact, task, decision"
  artemis-adapters: "none"
  artemis-output-type: "decision-record"
  artemis-public: "false"
  artemis-decision: "pick_one"
  artemis-source: "coreyhaines31/makerskills skills/decide @1868b81"
  artemis-license: "MIT"
---

# Decide: structured decision workflow and decision log

> Vendored from [coreyhaines31/makerskills](https://github.com/coreyhaines31/makerskills) (`skills/decide`, MIT, Corey Haines). Intake and output rewritten for Quiver; method kept as published.

Load `artemis:conventions` first.

Picks load-bearing questions from the 37signals guide, walks through them, reaches a call, archives the rationale with a revisit date.

## Intake

Where the method below says to archive to `~/.config/makerskills/decide/archive/`, append to `INDEX.md`, or load `feedback_*.md` memory files, use Quiver instead, as set out here and in Output. Never write a local file.

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, `productCategory`, `coreProblem`, `activeHypotheses`, and `learnings` when present. These are facts the answers can lean on; the call itself is the person's.
2. **Lists.** `list_artifacts` for earlier decision records (type `other`, tagged `decide`), to answer Q11 ("what did we decide last time?") and to find a record whose revisit date has passed. `list_research_entries` only when a question needs evidence (Q19, Q25).
3. **Memory.** `recall(query: <the decision>, scope: "me")` and `recall(query: <the decision>, scope: "workspace")` when the memory tools exist. This stands in for the method's `feedback_*.md` files: principles that may be at play for Q34.
4. **Rubric.** Look up the workspace rubric for `decision-record` (conventions, section 5). When there is none, offer the shipped one in `references/decision-record-rubric.md`.
5. **Adapters.** None.
6. **Questions.** Step 1 below lists what to capture. Ask only what Quiver and the person's message did not answer, and confirm in one line what context already says. In an unattended run (conventions, section 11a), never stop to ask: record each missing field as an assumption, leave Q9 (first instinct) marked "not captured, unattended run", and end with the `pick_one` decision so the person makes the call.

## Step 1 — Capture the decision

Get from the user:
- **The decision** in one sentence (what are we deciding between?)
- **Stakes**: low / medium / high (how much does this matter?)
- **Reversibility**: easy / hard / one-way door
- **Deadline**: when does this need to be decided? Or "open"?
- **Context** (optional, 1–3 sentences)

If any are missing, ask. Don't proceed with vague framing.

## Step 2 — Triage the question set

Read `references/questions.md` for the full set (the 37signals 38 + house additions, e.g. Q39 opportunity cost) and category mapping. Pick 6–8 based on the decision's characteristics:

**Default 5 (always ask):**
- Q1 — Does this decision actually need to be made?
- Q2 — Is the right person making this decision?
- Q8 — How easily can we reverse it?
- Q9 — First instinct? (capture before "thinking" muddies it)
- Q3 — A year from now, how will we feel about this?

**Add based on type:**

| If… | Add |
|---|---|
| Reversibility = hard / one-way door | Q14 (is there a wrong decision?), Q17 (knock-on effects), Q34 (principles bent) |
| Time pressure | Q5 (why hesitating?), Q15 (different tomorrow?), Q22 (when do we have to decide?) |
| Multiple people involved | Q21 (someone else's practice rep?), Q27 (would another opinion help?), Q35 (multiple people deciding what one should?) |
| Lots of data / analysis | Q19 (what missing info would change it?), Q26 (data vs gut?), Q9 deepened |
| Recurring decision | Q11 (last time?), Q23 (one-and-done or repeating?) |
| Customer-facing | Q24 (anyone outside depending?), Q25 (customer vs us impact?) |
| Money decision | Q38 (in the end, is this about money?), Q36 (return on effort?), Q39 (what does yes displace?) |
| Big time / focus commitment | Q39 (opportunity cost), Q36 (return on effort?), Q20 (creates or eliminates work?) |
| Stuck / not deciding | Q4 (why hasn't it been made already?), Q10 (what if we don't decide?), Q31 (do you even care?) |

Cap at ~8 questions. More than that turns into analysis paralysis (which is itself one of the things this skill exists to prevent).

Tell the user which questions you picked and why, then proceed.

## Step 3 — Walk through

Ask the questions one at a time, or in a tight cluster if the user wants to write fast. Capture their answers verbatim — don't paraphrase into corporate-speak.

For Q9 (first instinct), get the answer BEFORE diving into analysis. The point is to surface the gut call so we can later check if "analysis" was just rationalization.

## Step 4 — Reach a call

Synthesize the answers into a decision. Options:

- **Decide now** — answers point to a clear call
- **Decide smaller** — break into 2–3 smaller decisions (Q7)
- **Wait** — flag what info / time would change the answer (Q19, Q15)
- **Don't decide** — the decision doesn't need to be made (Q1, Q10)
- **Wrong person** — kick to the right decider (Q2, Q35)

State the call clearly. No hedging.

## Step 5 — Set the revisit

Pick a revisit date based on when consequences would show up:
- Decisions about tools/processes: 30 days
- Decisions about strategy/positioning: 90 days
- Decisions about hires/partnerships: 90–180 days
- Decisions about products/launches: 30–60 days post-launch

Write what to look for on the revisit ("did MRR move? did the partner ship? do clients still ask for X?").

## Step 6 — Archive

In Artemis the archive is Quiver (see Output): the decision record is an artifact following `references/decision-record-template.md`, and the revisit is a task with a due date. The upstream file layout is kept below because the template follows it section for section.

```markdown
# Decision: <one-line>

**Date:** YYYY-MM-DD
**Decide by:** <date or "open">
**Reversibility:** easy / hard / one-way door
**Stakes:** low / medium / high

## Context
<1–3 sentences>

## Questions

### <Q3 phrasing>
<answer>

### <Q8 phrasing>
<answer>

(only questions actually applied — heading is the question text, not "Q3")

## Decision
**<the call, stated clearly>**

## Rationale
<2–3 sentences synthesizing the answers>

## Expected outcome
<what should be true if this was right, by <date>>

## Revisit
**<YYYY-MM-DD>** — <what to look for>

## Source
Questions adapted from [The 37signals Guide to Making Decisions](https://37signals.com/how-we-make-decisions)
```

## Step 7 — Surface

Show the decision record in the session with its Quiver link, and the revisit task with its due date. Offer:

- *"Need a follow-up decision after this one?"*
- *"Want the council's view first?"* (`artemis:marketing-council` for marketing calls)

## Notes on quality

- **Don't ask all 38.** The point of triage is to skip questions that don't apply. Eight relevant questions > thirty-eight padded ones.
- **Don't soften the call.** "Probably yes, lean toward, maybe should" wastes the skill. Pick.
- **The first instinct (Q9) is sacred.** Always capture it before analysis. If the final call differs from the first instinct, the rationale needs to explain why — that's the whole point of the question.
- **Archive every decision, even small ones.** The compounding value comes from being able to search "what did I decide about pricing last year" — and that requires writing them down even when they feel obvious in the moment.

## Output

- **Deliverable.** Follows `references/decision-record-template.md`: title block, context, the questions applied with verbatim answers, the call, rationale, expected outcome, revisit. Match the specificity of `references/example-lanternwork.md`, not its decision, questions or dates.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Decision: <one line> <YYYY-MM-DD>", skill_used: "artemis:decide", tags: ["artemis", "decide", "<call slug: decide-now | decide-smaller | wait | dont-decide | wrong-person>"])`. A same-day rerun on the same decision is `update_artifact`. The revisit is `create_task(title: "Revisit decision: <one line>", description: "<what to look for> <artifact url>", priority: "medium", due_date: <revisit date>)`. A fact the decision settles about the product, market or an audience is a `propose_context_update`, never a memory.
- **Revisit run.** When the person asks to revisit, or a decision record's revisit date has passed, read the record, ask what happened against the expected outcome, and `update_artifact` with an `## Outcome` section. A record whose call proved wrong raises a context proposal when it changes a fact in context.
- **Score.** Against the `decision-record` rubric, routed by conventions section 6. A call stated with hedging ("lean toward", "probably") or a missing Q9 in an attended run is an automatic low.
- **Ends with.** One `pick_one` decision: "Which call on <the decision>?", `options` being the calls Step 4 left standing (keys `decide-now`, `decide-smaller`, `wait`, `dont-decide`, `wrong-person`, or the named alternatives when the call is between two), `recommend` being the synthesised call, with the score, the biggest reason and the evidence link (the research entry or metric the call relied on, else the artifact). In an attended run where the person has already made the call in the session, the decision is still raised with the person's call as `recommend`, so the log and the Decisions page agree.

## Related

- `artemis:marketing-council`: several marketing perspectives before a marketing call.
- `artemis:deep-research`: when the decision is waiting on information (Q19).
- `artemis:decisions`: answering the decisions Artemis skills raise.
