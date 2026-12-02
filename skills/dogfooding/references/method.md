# Method detail

## Friction log format

| Date | Person | Stage | Area | What I tried | What happened | What I did instead | Severity | Minutes lost |
|---|---|---|---|---|---|---|---|---|

Rules for the person logging:

- Write the row when it happens, in under a minute.
- Do not fix it in the log. The log records; the report decides.
- Log what you did instead, including asking a teammate. Asking a teammate is an insider workaround.
- Log delight too, with a row marked `works`, so the report can show what to protect.

## Severity

| Level | Meaning |
|---|---|
| Blocked | could not do the task without outside help or abandoning the path |
| Slowed | completed with extra steps, a workaround or more than twice the expected time |
| Annoyed | completed; the experience was worse than the audience would accept |
| Works | completed with no friction and worth protecting |

## Tracker dedupe

For each cluster, search the tracker by the symptom and the area, not by the cause you suspect.

| Match | Meaning | Action |
|---|---|---|
| Open issue, same symptom | known | add occurrences to the finding; no new task |
| Closed issue, same symptom, closed within 90 days | regression candidate | new task titled "Regression?" with the closed issue link |
| Closed issue, older | possibly fixed in another release | verify the version; new task if reproducible |
| No match | new | new task |

## Insider knowledge test

For each finding ask: could a developer from the audience have solved this without asking us? If not, the finding is an `insider workaround`. Report them as a separate table; each points to a docs or product gap.

## Choosing real work

Good: write and publish the changelog using the product's own CLI; investigate a real production incident with the product's logs; set up a new teammate's environment from the quickstart.
Poor: "try out the dashboard for a day"; re-run the demo script.

## Worked example

Three events: A asked a teammate where tokens are created; B searched the docs for "token" and gave up; C guessed from the CLI help. Cause: no link from the quickstart to token creation. One finding, three occurrences, severity blocked for B, slowed for A and C, insider workaround for A. Tracker search "token creation quickstart" finds issue 412, open, 40 days old: add the three occurrences to it and create no new task.
