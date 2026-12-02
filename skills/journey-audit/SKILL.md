---
name: journey-audit
description: "When the person wants the product walked end to end as a new developer: the seven stages from Discovery to Advocacy, each timed, every friction point logged with evidence, and a ranked list of fixes. Also use when they say 'audit the developer journey', 'sign up like a new user and tell me where it breaks', 'how long does a new dev take to get value', 'where do people get stuck', or casually 'try our product like a stranger and tell me what sucks'. For scoring the docs alone, see docs-audit. For one friction note, see dx-notes."
metadata:
  artemis-inputs: "audience, product URL, first goal, test account"
  artemis-reads: "positioning, audience, proof, learnings"
  artemis-pulls: "research, tasks"
  artemis-writes: "artifact, research, task, context-proposal, decision"
  artemis-adapters: "browser"
  artemis-output-type: "journey-audit"
  artemis-public: "false"
  artemis-decision: "per-item yes_no"
---

# Journey audit

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, `productCategory`, `coreProblem`, the audience entry (`audiences.<slug>`, else `icpDefinition`) with its `customerLanguage`, `proofPoints`, and `learnings` when present. The proof points that state a speed or an ease ("first job in five minutes") are the claims this audit measures.
2. **Lists.** `list_research_entries(product_signal: true, limit: 200)` (paged as conventions section 13 says: repeat with `limit` doubled while a call returns exactly `limit` rows), keeping the feedback records (entries whose `productNote` starts with `feedback;`, the line defined in `feedback-capture`, `references/method.md`), kept to the audience by `contactSegment`, to see friction already known. `list_tasks` for open tasks, so a fix already queued is cited rather than raised again.
3. **Memory.** `recall(query: "developer journey audit", scope: "me")` and `recall(query: "developer journey audit", scope: "workspace")` when the memory tools exist.
4. **Rubric.** Look up the workspace rubric for `journey-audit` (conventions, section 5). When there is none, offer the shipped one in `references/journey-audit-rubric.md`.
5. **Adapter.** The walk needs the workspace's `browser` adapter. When it is missing, stop here and say: "This step needs browser (Browserbase or Playwright local). Connect one and run again."
6. **Questions.** Ask only what Quiver didn't answer. Confirm in one line what context says: "Context says the audience is backend engineers at seed-stage startups, and the first job is getting a background job to run. Still right?" Then ask for what only the person has: the start URL if it is not the public site, and a test account or sandbox credentials if signup needs an inbox the walker cannot read. Never sign up with a real person's email address.

## Method

Load `references/method.md` for the stage table, the severity scale and the ranking rule.

1. **Write the walker brief.** Three lines at the top of your notes: who the developer is (stack, experience), the first job they want done, and what they cannot know. The walker uses only what a stranger can reach from the start point: public pages, the product, public docs, public search. No internal docs, no team chat, no asking anyone.
2. **Fix the clock events before walking.** Each stage has a start event and a stop event in `references/method.md`. Use those. Do not redefine a stop event after seeing how the walk went, because a moved goalpost makes two audits incomparable.
3. **Walk the seven stages in order**: Discovery, First Impression, Onboarding Setup, First Value, Adoption, Expansion, Advocacy. Record the clock at every step with the browser adapter's step timestamps. Waiting counts: a verification email that takes two minutes is two minutes of Onboarding Setup.
4. **Log friction as it happens.** Log an entry when the walker meets an error message, needs information the page did not give, backtracks, waits over 60 seconds with no progress shown, faces a choice with no guidance, finds the docs and the product disagreeing, or follows a link to a dead end. Each entry has the URL, the verbatim text on screen, a screenshot reference, and a severity from the scale.
5. **Apply the stuck rule.** After three attempts or ten minutes on one step, log a Blocker. Use a workaround only if a public page documents it. When there is none, mark the stage `stopped`, say why, and continue the next stage from a seeded state (a pre-made account or key supplied by the person), labelled `seeded` in the stage table. A seeded stage's time is reported but not added to the total.
6. **Stop at the edge of anything irreversible.** Never enter payment details, upgrade a plan, post publicly, invite a real person or send a message to anyone. Expansion stops at the checkout page; Advocacy stops at the share or post control. List these in "Not walked" with what would unlock them.
7. **Compare the walk to the claims.** For each `proofPoints` or positioning claim about speed or ease, state the measured number from the same start and stop events. A mismatch is a finding and a candidate context proposal (step 10).
8. **Cluster and rank.** Group entries that share a cause. Rank: Blockers first; within a severity, the earliest stage first, because everything after an early blocker is lost; then by time cost. Keep at most five top fixes. Entries outside the five stay in the friction log.
9. **Draft each fix.** What to change, on which page or screen, who owns it (docs, product, marketing site, API), effort (S under a day, M under a week, L longer), and which measured time it removes. A fix without an owner or a time is not a fix.
10. **Write to Quiver.** One research entry for the audit: `save_research_entry(title: "Journey audit: <product> <YYYY-MM-DD>", source_type: "other", raw_notes: <themes by stage, verbatim error messages as quotes>, contact_segment: <audience slug>)`. Research entries have no tags; the title prefix finds it. When a measured time contradicts a proof point, call `get_context` again and `propose_context_update` for `proofPoints` with the complete proposed value and the measured evidence as the rationale.
11. **Score and draft.** Fill `references/journey-audit-template.md`, then score against the rubric.

## Output

- **Deliverable.** Follows `references/journey-audit-template.md`, every section in order and within its word range. Match the specificity of `references/example-tarnbridge-queue.md`, not its lengths, product or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Journey audit: <product> <YYYY-MM-DD>", skill_used: "artemis:journey-audit", tags: ["artemis", "journey-audit", "<audience slug>"])`, plus one research entry from step 10. A same-day rerun for the same audience updates the saved artifact.
- **Score.** Against the rubric, routed by conventions section 6.
- **Ends with.** Up to five `yes_no` decisions, one per top fix: "Create a task to <the fix> (<stage>, <severity>)?", with the score, the measured time the fix removes, and the evidence URL where the friction happened. Recommend yes for every Blocker and for any fix that removes more than two minutes from First Value.

### The closing block

End the run with the artifact link, a coverage line, the score and the Decisions block, as in conventions section 12. For this skill:

```text
Coverage: walked 7 stages in 22 steps with the browser adapter; read 4 feedback research entries and 3 open tasks; not walked: Expansion checkout, Advocacy share control.
Score: 33/40

## Decisions
- D1 | yes_no | journey-audit | Create a task to change the quickstart import to `TarnbridgeQueue`? | recommend: yes | reason: Blocker at First Value, 04:40 of the 17:52 measured | score: 33/40 | evidence: https://tarnbridgequeue.example/docs/quickstart | artifact: jrn-0142
```

### Carrying out a yes

This mode runs only on a decision answered yes. Call `create_task` with the fix as an imperative title, the friction entries and the artifact link in the description, and the due date from the answer's note when it has one. Then `complete_decision(id, result_url)` with the task's URL, or `complete_decision(id, error)` when the task could not be created.

## Pitfalls

- Walking with knowledge the stranger lacks. If the walker knew which button to press because the team named it, the entry is lost.
- Timing only the stages that went well. A stopped stage is reported with its time to the stop.
- Reporting a cause as fact. The cause column holds a hypothesis; the evidence column holds what was seen.
- Folding Adoption, Expansion and Advocacy into a single "after setup" paragraph. Each gets its own stage entry, even when the entry is "walked 4 steps, no friction".
- Using the production account of a real customer or a real person's inbox.
- Judging the product against competitors. That is `competitor-teardown`.

## Related

- `artemis:docs-audit`: when the question is the docs alone, scored by stage.
- `artemis:dx-notes`: when one friction point needs a ticket and no full walk.
- `artemis:onboarding-cro`: when the first-run flow needs conversion changes drafted.
- `artemis:signup-cro`: when the signup flow is the stage that needs work.
- `artemis:journey-metrics`: when stage conversion and time in stage need measuring from analytics rather than a walk.
