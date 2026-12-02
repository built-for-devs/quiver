---
name: demo-script
description: "When the person wants a scripted product demo for one scenario: the steps, what to say, what to show on screen, timing, fallbacks and the questions to expect. Also use when they say 'write a demo script', 'script the demo for the call', 'what do we show in a 10 minute demo', 'demo walkthrough for the conference', or 'prep me for a demo'. For the talk the demo sits inside, see talk-and-workshop. For sales collateral after the demo, see sales-enablement."
metadata:
  artemis-inputs: "audience, scenario, length_minutes, setting"
  artemis-reads: "positioning, audience, messaging, voice, proof, objections"
  artemis-pulls: "content, research, quotes"
  artemis-writes: "artifact, decision"
  artemis-adapters: "browser (optional)"
  artemis-output-type: "demo-script"
  artemis-public: "false"
  artemis-decision: "yes_no"
---

# Demo script

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, `coreProblem`, the audience entry, `messagingPillars`, `keyDifferentiators`, `brandVoice`, `wordsToUse`, `wordsToAvoid`, `customerLanguage`, `proofPoints`, `objections` when present.
2. **Lists.**
   - `list_content` for docs pages, quickstarts and changelog entries about the product areas the scenario touches. These are the source of every step.
   - `list_research_entries` and `list_quotes` filtered to the audience, for the situation they arrive with and the questions they ask.
3. **Memory.** `recall(query: "product demos", scope: "me")` and `recall(query: "product demos", scope: "workspace")` when the memory tools exist. A presenter's preferences (no live typing, always a recorded fallback) come back here.
4. **Rubric.** Look up the workspace rubric for `demo-script` (conventions, section 5). When there is none, offer the shipped one in `references/demo-script-rubric.md`.
5. **Adapter.** The workspace's `browser` adapter (optional). With it, every step is run in the product and checked. Without it, every step is marked unverified and the output carries a "check before use" list. Say which case applies in the coverage line.
6. **Questions.** Ask only what Quiver didn't answer: the scenario if the person gave a topic and not a situation, the length in minutes, the setting (live call, recorded, stage), and the environment the demo runs in (sandbox, staging, production demo account). Confirm the audience in one line.

## Method

Load `references/method.md` for the timing rule, the step format and the verification procedure.

1. **One scenario, one outcome.** A scenario is a situation the audience is in ("a backend engineer comparing job queues on a Postgres they already run") and an outcome the demo ends on ("a failed job retried with backoff, visible in the dashboard"). If the person lists several, write one script per scenario and say so.
2. **Set the budget.** Total minutes minus 15% for questions and transitions. Narration runs at about 130 words per minute while the screen is moving; budget words per step from that, in `references/method.md`.
3. **Gather the product facts.** Take every step from docs and changelog pages in `list_content`. Record the page each step comes from. A step with no docs page is marked unverified and nothing about its labels is invented.
4. **Verify in the product.** With the `browser` adapter: open the environment, run each step in order, record the exact labels, the time each step takes and a screenshot name. A step that fails or differs from docs is reported in the verification log with what happened, and the script is written to what the product does. Without the adapter: mark each step unverified.
5. **Place first value early.** The moment the audience sees the outcome they came for comes within the first third of the time. Setup that has to happen first is done before the demo starts (prep), not during it.
6. **Write each step in the same form.** Show (the screen and the exact click path), Say (the words), Time, Claim source, If it goes wrong. Say is written to be spoken: short sentences, the audience's vocabulary from `customerLanguage`, no reading of the screen back to them.
7. **Source the claims.** Anything said that is a claim about the product's behavior, speed, scale or comparison comes from `proofPoints` or a docs page. No unreleased features. No figure that is not on file.
8. **Prepare for interruptions.** Pick the two to four questions the audience most often asks, from `objections` and research. Write each answer with its source and the screen to switch to, if any. An objection with no answer in context is listed as a gap for the presenter.
9. **Plan the failure.** For each step that depends on the network, a third-party service or live data, name the fallback: a recorded clip, a screenshot, or a skip with a line to say. Write the prep checklist: account state, seed data, tabs open, feature flags, notifications off, and the reset step.
10. **Close on one next action.** The last 30 seconds state what the viewer can do now, taken from the quickstart or the call to action in context.
11. **Check the sum.** Step times plus the question buffer equal the length within 10%. Say the total.
12. **Score and route** by conventions section 6.

## Output

- **Deliverable.** Follows `references/demo-script-template.md`, every section in order and within its word range. Match the specificity of `references/example-corvid-queue.md`, not its lengths, channels or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Demo script: <scenario> <YYYY-MM-DD>", skill_used: "artemis:demo-script", tags: ["artemis", "demo-script", "<audience slug>"])`. A same-day rerun for the same scenario and audience calls `update_artifact`.
- **Score.** Against the rubric, routed by conventions section 6.
- **Ends with.** One `yes_no` decision: "Approve this script as the team's <length>-minute demo for <scenario>?" with the score, the biggest reason and the docs page or research entry as evidence. A yes is carried out by `decisions`, which sets the artifact's status to approved with `update_artifact_status`:

```json
{
  "skill": "decisions",
  "params": {
    "mode": "set_status",
    "artifact_id": "art_c41f08",
    "status": "approved"
  }
}
```

## Pitfalls

- Demoing features instead of one outcome.
- Setup inside the demo. Do it in prep.
- Writing UI labels from memory. Take them from the product or mark the step unverified.
- A Say column that reads the screen aloud.
- A script that sums to more than the slot.
- A claim made on stage that the docs do not support.
- No fallback for the step that needs a third-party service.

## Related

- `artemis:talk-and-workshop`: the talk or workshop a demo is part of.
- `artemis:sales-enablement`: follow-up material for the people who watched.
- `artemis:onboarding-cro`: the in-product path the demo's steps mirror.
- `artemis:launch`: the posts and announcement that point to the recorded demo.
- `artemis:decisions`: answers the approval and sets the status.
