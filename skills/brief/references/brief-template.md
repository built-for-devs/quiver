# Brief template

What the brief prints at session start. The whole brief is 20 to 300 words. All five numbered sections print every run, in order; an empty section is its heading and the line `none.` (for Last agent runs, `No agent runs in this workspace.` when there is no run state). Each section has **Purpose**, **Length**, **Structure** and **Voice notes**.

## Title block

- **Purpose:** tells the person which workspace and week this is.
- **Length:** 5 to 15 words.
- **Structure:** `**Brief: <workspace>, week of <YYYY-MM-DD>**` on one line.
- **Voice notes:** no greeting.

## 1. Due

- **Purpose:** the person sees what is overdue or due this week and picks what to do.
- **Length:** 5 to 90 words.
- **Structure:** heading `Due`, then a list, overdue first: `<title> · <owner or "no owner"> · <due date> · <link>`. Overdue lines start with `Overdue:`.
- **Voice notes:** no commentary on why something is late.

## 2. Pending decisions

- **Purpose:** the person sees what waits on them and answers it in `/artemis:decisions`.
- **Length:** 5 to 100 words.
- **Structure:** heading `Pending decisions`, then a numbered list `D1. <question> · recommend: <answer> · score: <n>/10`, then one line `<n> answered, waiting for the agent.` when non-zero.
- **Voice notes:** the question exactly as the decision states it.

## 3. In review

- **Purpose:** the person sees which artifacts wait on a review.
- **Length:** 5 to 60 words.
- **Structure:** heading `In review`, then `<title> · <type> · <n> days in review · <link>`.
- **Voice notes:** no summary of the artifact.

## 4. Context proposals

- **Purpose:** the person sees which context changes wait for approval in Quiver.
- **Length:** 5 to 70 words.
- **Structure:** heading `Context proposals`, then `<field>: <one-line change> · from <skill or person>`, then `Approve or reject them on the Context page in Quiver.`
- **Voice notes:** never restate the full proposed value.

## 5. Last agent runs

- **Purpose:** the person sees what the agent did and what failed, without opening logs.
- **Length:** 5 to 90 words.
- **Structure:** heading `Last agent runs`, then one line per job `<job>: <headline>. <line>`, failed jobs first with `failed at <failed_step>`, unusual `noted` metrics indented under their job, then `Cost this week: $<n>.`
- **Voice notes:** quote the finding; add no verdict.

## Open decisions

- **Purpose:** points at the one command that acts on what the brief showed.
- **Length:** 0 to 15 words.
- **Structure:** one line: `Run /artemis:decisions to answer D1 to D<n>.`
- **Voice notes:** leave the section out when nothing is pending. Never pad it.
