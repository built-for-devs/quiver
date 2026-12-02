---
name: teammate-onboarding
description: "When the person wants a guide for a new teammate to set up and learn the workspace: what to install, what to read in order, who to meet, and the first tasks. Also use when they say 'onboard a new teammate', 'new hire setup', 'what should Priya read first', 'set up the new marketer', 'welcome guide for the workspace', or, casually, 'someone's starting Monday, what do they need'. For the plan of what the new person delivers, see plan-30-60-90. For the Artemis setup of a whole workspace, see onboarding."
metadata:
  artemis-inputs: "name, role, start date, tools they will use (Claude Code, Cowork, chat), assignee id (optional)"
  artemis-reads: "positioning, audience, voice"
  artemis-pulls: "team reference, strategy, rubrics, weekly report, decisions, tasks"
  artemis-writes: "artifact, task"
  artemis-adapters: "none"
  artemis-output-type: "teammate-onboarding"
  artemis-public: "false"
  artemis-decision: "none"
---

# Teammate onboarding

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

This skill writes the guide a new teammate follows to work in the workspace: what to install and connect, what to read and in what order, who to meet, which commands to run first, and a short list of starter tasks. It reads the team reference, the strategy and the saved rubrics, and it invents none of them.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, the audience entries (names only), `brandVoice`, `wordsToAvoid`.
2. **Lists.** `list_artifacts` filtered to the tags `team-reference`, `strategy` and `weekly-report` (latest of each) and `type: "rubric"` (the titles); `list_decisions(since)` for the last 30 days, to show what decisions look like; `list_tasks` for tasks labelled starter, if the workspace uses them.
3. **Adapters.** None.
4. **Memory.** `recall(query: <the task>, scope: "me")` and `recall(query: <the task>, scope: "workspace")` when the memory tools exist. Apply stored preferences about how the workspace likes onboarding done.
5. **Rubric.** `get_rubric(output_type: "teammate-onboarding")`; else offer `references/teammate-onboarding-rubric.md` (conventions, section 5).
6. **Questions.** Name, role and which tools the person will use, if not given. Confirm the start date in one line. If there is no team reference, say that `artemis:team-reference` fills the people and tools sections and continue with what exists, listing the missing sections under gaps.

## Method

Load `references/method.md` for the reading order, the access list and the starter task rules.

1. **Set the person's path.** Role decides the reading order and the commands. A content role reads the voice and the latest content strategy first; a community role reads the community-health report; a partnerships role reads the partner list. The core order in `references/method.md` is the default.
2. **Access list.** From the team reference's tools table: each tool the role needs, who grants access, and the link. Tools with no link are listed as "ask <owner>". Never write credentials or share keys; per-user Quiver keys are issued by the workspace owner and the guide says so.
3. **Install and connect.** The steps in the order the person's tools need: add Quiver's MCP as a connector in Claude (https://www.quivergtm.dev/api/mcp, OAuth sign-in with a Quiver account, then pick the workspace), and run `/artemis:brief` to confirm the connection. Claude Code users may also install the optional Artemis plugin, which adds the same connector. If the workspace has a connected adapter the role uses, the guide names it from the team reference.
4. **Reading order.** Titles with links: positioning, voice, audiences, the current strategy, the latest weekly report, the team reference, the rubrics for the outputs this role will review. Each with one line on what to take from it. Nothing else.
5. **Commands to try.** Three to five Artemis commands for the role, in order, each with what it returns and what to check. Always `/artemis:brief` first and `/artemis:decisions` second.
6. **People.** From the team reference: who to meet, why, and what to ask each. Mark any row marked stale in the reference.
7. **Starter tasks.** At most five, from the list in `references/method.md`, each small enough to finish in a day, each with a reason and a reviewer. Create each with `create_task` assigned to the new person when an assignee id is given; otherwise leave unassigned and say so.
8. **Write, score, save.** Fill `references/teammate-onboarding-template.md`, score against the rubric, save.

## Output

- **Deliverable.** Follows `references/teammate-onboarding-template.md`, every section in order and within its word range. Match the specificity of `references/example-marlowe-works.md`, not its lengths, tools or names.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Onboarding: <name>, <role>", skill_used: "artemis:teammate-onboarding", tags: ["artemis", "teammate-onboarding", "<role slug>"])`. The starter tasks are created with `create_task`. A same-day rerun uses `update_artifact`.
- **Score.** Against the rubric, routed by conventions section 6. This skill raises no decision of its own. Only when the redraft still scores below the low line does it raise one `answer` decision with the score and the biggest reason.
- **Ends with.** The artifact link, the tasks created with links, the sections missing for lack of a team reference, the score.

## Pitfalls

- Sending a new person everything. Five reading items and five commands are enough.
- Writing credentials, API keys or recovery steps into the guide.
- Naming a person as a contact who left, or whose row is stale, without saying so.
- Starter tasks that need access the person does not have yet on day one. List the access first, the task second.
- Inventing a link or an install command. Use the ones the workspace owner shares.
- Copying the strategy into the guide. Link it.

## Related

- `artemis:team-reference`: the people, tools and reviewers this guide reads.
- `artemis:plan-30-60-90`: what the new person is expected to deliver.
- `artemis:onboarding`: connects Quiver and sets up the workspace itself.
- `artemis:brief`: the session-start command the guide sends them to first.
- `artemis:decisions`: how they will answer decisions.
