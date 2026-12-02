---
name: vendor-tracker
description: "When the person wants the register of agencies, contractors and tools kept: scope, cost, owner, term, renewal and status, with a review of what needs attention. Also use when they say 'vendor tracker', 'add a vendor', 'who are we paying', 'what contracts do we have', 'log this agency', 'which tools overlap', or, casually, 'we signed up for a new tool, add it'. For spend against plan, see budget."
metadata:
  artemis-inputs: "vendor to add or change (name and fields), or 'review'"
  artemis-reads: "voice"
  artemis-pulls: "vendors, tasks, decisions"
  artemis-writes: "artifact, task"
  artemis-adapters: "none"
  artemis-output-type: "vendor-register"
  artemis-public: "false"
  artemis-decision: "none"
---

# Vendor tracker

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

This skill keeps one register of every agency, contractor and tool the marketing team pays for, and reviews it for gaps: no owner, a renewal close, scope with nothing delivered, two vendors doing the same job. It signs nothing and pays nothing.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `brandVoice`, `wordsToAvoid`.
2. **Lists.** `list_artifacts` filtered to the tag `vendor-tracker` for the register (one artifact, always updated in place); `list_tasks` for open renewal tasks; `list_decisions(since)` for the last 90 days, to find decisions that mention a vendor.
3. **Adapters.** None. Every field comes from the person or from a contract or invoice they paste. A field not given is left blank and listed under gaps; it is never filled in from memory or guessed.
4. **Memory.** `recall(query: <the task>, scope: "me")` and `recall(query: <the task>, scope: "workspace")` when the memory tools exist.
5. **Rubric.** `get_rubric(output_type: "vendor-register")`; else offer `references/vendor-register-rubric.md` (conventions, section 5).
6. **Questions.** For an add: the fields in the template's row that were not given, asked together in one message, once. For a review: none. If the register does not exist, say so and offer to create it from the first vendor.

## Method

Load `references/method.md` for the field definitions, the status values and the review checks.

1. **Find the register.** The one artifact tagged `vendor-tracker`. If there are two, stop and ask which to keep; never merge silently.
2. **Apply the change.** For an add, append a row with every field the person gave. For a change, edit only the named fields of the named row and record the change date in the row's `last changed` field. For an end, set the status to `ended` and keep the row; never delete a row.
3. **Normalise.** Dates as YYYY-MM-DD. Amounts as a number with a currency code and a period (`monthly` or `annual`). Owner as a person's name that exists in the workspace's team reference when one exists, else as given.
4. **Run the review.** Apply the checks in `references/method.md` to every row with a status other than `ended`: no owner, no amount, renewal within 90 days, notice-by within 30 days or past, scope with no recorded deliverable in 90 days, two active vendors of the same kind and function, a trial past its end date, a status that disagrees with the dates.
5. **Open tasks.** For each renewal flagged with no open task, `create_task` "Decide on <vendor> renewal before <notice-by date>", priority high, due 14 days before the notice-by date. For a vendor with no owner, `create_task` "Assign an owner to <vendor>", priority medium. Do not duplicate an open task.
6. **Score, save.** Fill `references/vendor-register-template.md`, score against the rubric, then `update_artifact` on the register. With no register yet, `save_artifact`.

## Output

- **Deliverable.** Follows `references/vendor-register-template.md`, every section in order and within its word range. Match the specificity of `references/example-pinecroft.md`, not its lengths, vendors or numbers.
- **Becomes.** One artifact, kept current: `save_artifact(type: "other", title: "Vendor register", skill_used: "artemis:vendor-tracker", tags: ["artemis", "vendor-tracker"])` the first time; `update_artifact` every time after. There is only ever one.
- **Score.** Against the rubric, routed by conventions section 6. This skill raises no decision of its own. Only when the redraft still scores below the low line does it raise one `answer` decision with the score and the biggest reason.
- **Ends with.** The artifact link, the changes made (rows added, rows edited, rows ended), the review flags count, the tasks created, the score.

## Pitfalls

- Deleting an ended vendor. The row stays, marked ended, so the history is there at the next renewal.
- Filling a missing amount, owner or renewal date from guesswork.
- Treating a monthly amount as annual or the reverse. The period is part of the field.
- Two registers. Keep one.
- Listing a tool under an agency's cost, or the reverse. Each is its own row.
- Creating a renewal task without a notice-by date, so it is due after the vendor can be told.

## Related

- `artemis:budget`: reads the register for actuals and renewals.
- `artemis:budget-proposal`: reads it for what each line costs and does.
- `artemis:team-reference`: the people and tools list the owners come from.
- `artemis:team-plan`: uses contractors and agencies when judging coverage by pillar.
