---
skill: agent-readiness
cadence: weekly
day: wednesday
host: scheduled
---

# Schedule recipe: agent-readiness

Run `agent-readiness` on a schedule as a Claude scheduled task. Create the task in the Claude app (Cowork) or with `/schedule` in Claude Code, on an account where the Quiver connector (`https://www.quivergtm.dev/api/mcp`) is connected. Each run is its own session on your plan. Self-hosters can run the same skill as an [artemis-agent](https://github.com/built-for-devs/artemis-agent) job instead.

## Cadence

Weekly (Wednesday).

## Prompt

Paste this as the task's prompt, with the values in angle brackets filled in:

```text
Run the Artemis skill agent-readiness on my Quiver workspace.

1. Call get_skill(name: "agent-readiness", host: "scheduled") on the Quiver connector. Follow the conventions and the method it returns, with these inputs: site: "<https://your-site.example>"; pages: the key pages from context.
2. This is a scheduled run and no person will answer. Never stop to ask. State each assumption in one line, continue, and list the assumptions under Open decisions.
3. Create decisions for anything that needs a person. Carry nothing out: do not publish, post, send, schedule, merge, open a pull request, spend over a cap set in onboarding, or contact anyone.
4. get_skill opens the run. Do not call run_started. Use the run_id it returned for every write that takes one.
5. When the skill's silent rule applies, save nothing and end with its one "nothing new" line.
6. Finish with run_finished(run_id, status, summary), with the skill's finding record as the summary, or one line saying what was produced when the skill has none, even when the run failed or was silent. If get_skill returned no run_id, skip run records.
```

## What a run does

Runs the twenty checks, saves the audit with evidence per check, and raises one decision per fix.

## Before you rely on it

Run the prompt once by hand, then once more. The second run should update what the first saved or end with the "nothing new" line, never save a duplicate (conventions section 11c). To stop the schedule, pause or delete the scheduled task.

## Unattended rule

A scheduled run creates decisions and carries nothing out. Every public action (a post, an email, a pull request, a CRM write, a paid call over the cap) waits as a decision until a person answers it on Quiver's Decisions page or in a Claude conversation, where the `decisions` skill carries out each yes. The run never answers a decision itself.

## Limits

- At most one run per hour. Claude scheduled tasks refuse anything more frequent.
- Each MCP call finishes in under 300 seconds.
- Each tool result stays under 150,000 characters.

Fetches one page per call. A site with many key pages checks the home page and the top landing pages, as the method lists, and names the rest in the coverage line.
