> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

# Example: Hackathon plan for Tarnwick

Tarnwick is an invented company: an edge database for full-stack developers. The plan is for a seven-day online build week called "Tarnwick Build Week".

## Title block

# Hackathon plan: Tarnwick Build Week

Audience: full-stack-developers · 2026-11-27 · Owner: Priya Venkataraman (developer relations) · Quiver: art_hack_0551

## 1. Goal and measures

Primary outcome: first working apps on Tarnwick. Side effect: two projects strong enough for case studies.

| Measure | Target | Source | Owner |
|---|---|---|---|
| Submissions that run from the README | 60 | Judge run log | Priya |
| Participants who reached a first query in under 20 minutes | Majority of registrants | Product analytics, shared by Callum Ng | Callum |
| Participants who create a second project in the 30 days after close | To be set | Product analytics | Callum |
| Case-study candidates | 2 | Judging notes | Priya |

## 2. Challenge and tracks

Theme: "Move the slow part to the edge." Each track is a job from the "Edge latency interviews" research entry.

| Track | The job | Product surface | What a good submission shows | Source |
|---|---|---|---|---|
| Fast reads | "Make my product page load from the user's region" | Read replicas, SDK cache | A page with measured read latency from two regions | Research entry, 7 of 11 interviews |
| Sync | "Let two people edit without a server I run" | Change streams | Two clients converging with a visible conflict case | Research entry, 5 of 11 |
| Replace a cron | "Stop running a job box for one nightly task" | Scheduled functions | A job that runs, fails visibly and retries | Research entry, 6 of 11 |

Skipped: an AI track. No research entry shows the audience asking for it, and the surface is not in the product.

## 3. Format and logistics

| Item | Decision | Owner | Status |
|---|---|---|---|
| Mode | Online, 7 days | Priya | Confirmed by Priya |
| Teams | Solo or up to 4 | Priya | Confirmed |
| Submission | Repository, 3-minute demo, README | Priya | Confirmed |
| Starter kit | One template per track | Callum | Task open |
| Sandbox | Free project per registrant | Callum | Needs credits-program decision |
| Rate limits | Raised 10x for registrants | Callum | Open |

## 4. Rules and eligibility

| Rule | Text | Stated by | Needs counsel |
|---|---|---|---|
| Eligibility | Anyone 18 or older, outside sanctioned countries | Priya | Yes |
| New work | Repository may predate the event; the submission must add new work during it | Priya | No |
| AI-assisted code | Allowed; disclose in the README | Priya | No |
| Ownership | Participants keep ownership; Tarnwick may show the demo with credit | Priya | Yes |
| Employees | Tarnwick employees may not win prizes | Priya | Yes |
| Prize tax | Winners are responsible | Open | Yes |

## 5. Prizes

| Prize | Count | Value | Goes to | Provided by | Task |
|---|---|---|---|---|---|
| Track winner | 3 | 1,500 | One per track | Priya's budget | Buy and ship, Priya |
| Judges' pick | 1 | 1,000 | Any submission | Priya's budget | Same |
| Best first project | 1 | 500 | A participant new to Tarnwick | Priya's budget | Same |

Total 6,000 against a budget of 6,000.

## 6. Judging

| Criterion | Weight | Scores high | Scores low |
|---|---|---|---|
| Works | 30 | Runs from README in 10 minutes | Fails on a clean checkout |
| Uses Tarnwick well | 25 | Uses the surface for its strength | Bolt-on |
| Useful | 20 | A full-stack developer would adopt it | Demo only |
| Original | 15 | An unexpected choice | Copy of the starter kit |
| Presented | 10 | Clear README, demo under 3 minutes | None |

| Judge | Role | Conflicts | Confirmed |
|---|---|---|---|
| Callum Ng | Tarnwick staff engineer | Scores no team he mentors | Yes |
| Mei Sato | Independent developer | None known | Yes |
| Judge 3 | Maintainer of a web framework | Unknown | Not confirmed |

Two scorers per submission; a third when scores differ by 20 or more; ties broken by Works, then Useful.

## 7. Promotion

| Offset | Channel | Message | Owner | Carried out by |
|---|---|---|---|---|
| 28 days before | Blog, X, community | "Build Week: three jobs, seven days. Start from a template." | Priya | social-publish |
| 14 days before | Docs, community | "The starter kits are open." | Callum | content-publish |
| 1 day before | Email to registrants | Kickoff details, support hours | Priya | decisions, email |

The full draft text for each row is in the Quiver artifact.

## 8. Support and run of show

| Moment | What happens | Who | Where | Hours |
|---|---|---|---|---|
| Kickoff | Walkthrough of tracks | Priya | Community voice channel | One hour |
| Support | Answer questions in a thread per track | Callum, Dee | Community server | Working hours in two time zones |
| Midpoint | Office hours | Callum | Voice channel | One hour |
| Demos | Short live demos from finalists | Priya | Voice channel | One hour |

Known-issues page owner: Dee Alvarado.

## 9. Follow-up

| Action | Skill or owner | Input | Output | Measure it moves |
|---|---|---|---|---|
| Results post | content-draft | Judging notes | Blog post | Submissions |
| Participant survey | developer-survey | Registrant list | Research entry | Second project |
| Case-study asks | case-study | The 2 top projects | Two drafts | Case-study candidates |
| Non-submitters sequence | lifecycle-email | Registrants who did not submit | Sequence | Second project |

## Open decisions

1. Does the free sandbox per registrant need a credits-program decision first? Recommend: yes, run credits-program before the announcement.
2. Which counsel reviews eligibility, ownership and employee rules? Recommend: the firm that reviewed the terms of service.
3. Third judge: confirm or replace. Recommend: confirm by the day before the 28-day announcement.
