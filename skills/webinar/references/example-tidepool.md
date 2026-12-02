# Example: Webinar plan for Tidepool

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Tidepool is an invented tool that validates data contracts between services and warehouse tables. Its audience is analytics engineers who own warehouse models.

## Title block

# Webinar plan: Catch breaking schema changes before the dashboard does

Audience: analytics-engineers · Wed 16 Dec 2026 16:00 UTC · Hosts: Rosa Menendez (analytics engineer), Kofi Adjei (developer advocate) · Platform: the team's webinar tool · Owner: Kofi Adjei · Quiver: art_5a77d3 · Rubric score: 29/35 (8.3 of 10)

## 1. Goal and format

| Field | Value |
|---|---|
| Goal and its one measure | Attendees who run the contract quickstart within 7 days |
| Baseline | Last webinar (Oct): 212 registered, 79 attended (37%), 21 started the quickstart (get_content_metrics, content item cnt_61e0) |
| Topic and why it won | Breaking changes found by the dashboard: named in 9 of 14 interviews, usually as "I find out when finance messages me" (research entries r-40 to r-48) |
| Format and length | Talk with a live build, 30 minutes plus 15 of questions |
| Hosts and guests | Rosa and Kofi. No guest. |
| Date options and clash check | Wed 16 Dec, preferred. Tue 15 Dec is the alternative. The calendar shows the changelog send on Thu 17 Dec and nothing on either option. |

## 2. Outline and run of show

| Minute | Segment | Point | Content | Source |
|---|---|---|---|---|
| 0 to 3 | Welcome | You will be able to block a breaking column change in review | Hosts, where to ask | none needed |
| 3 to 8 | The problem | A renamed column breaks a dashboard days after the merge | Rosa's account of one incident | Rosa, supplied |
| 8 to 22 | Core teaching | A contract is a file in the repo that CI checks against the model | Three steps: write, check in CI, handle a deliberate break | docs: /docs/contracts |
| 22 to 27 | Live build | Add a contract to a model and watch a rename fail the PR | Follows demo script art_c9a2 | docs: /docs/ci-check |
| 27 to 30 | Close | Run the quickstart on one model | Link and where the recording will be | docs: /docs/quickstart |
| 30 to 45 | Questions | Questions from registration first | | |

## 3. Registration copy

Promise: After this session you can make a pull request fail when it renames or drops a column that a dashboard reads.

- Write a data contract for one warehouse model.
- Run the contract check in CI on a pull request.
- Handle a planned breaking change without breaking readers.

Rosa Menendez is an analytics engineer who owns the finance models at Tidepool. Kofi Adjei is the developer advocate and has run the contract rollout with 12 customer teams.

## 4. Promotion plan

| Day before | Channel | Piece | UTM campaign and content | Decision |
|---|---|---|---|---|
| 14 | Email list | Invite | webinar-dec / e1 | D2 |
| 14 | LinkedIn | Post p1 | webinar-dec / p1 | D3 |
| 7 | Email list | Reminder to non-registrants | webinar-dec / e2 | D2 |
| 7 | X | Post p2 | webinar-dec / p2 | D4 |
| 1 | Email, registrants | Reminder with join link | webinar-dec / e3 | D2 |

The workspace has no community channel connected, so no community post is planned.

## 5. Promotion drafts

### Email e1 · day 14

Subject options: "Block a breaking column change in review" / "Your dashboard should not be your test suite"

> On Wed 16 Dec at 16:00 UTC, Rosa and Kofi show how to make a pull request fail when it renames or drops a column a dashboard reads. They build it live in 30 minutes, then take questions for 15.
>
> Register: https://tidepool.example/webinars/contracts?utm_source=email&utm_medium=email&utm_campaign=webinar-dec&utm_content=e1

### LinkedIn p1 · day 14

> Nine of the 14 analytics engineers we interviewed find out about a breaking column change from a person, not a test. On 16 Dec we build the check that finds it in the pull request. Register: https://tidepool.example/webinars/contracts?utm_source=linkedin&utm_medium=social&utm_campaign=webinar-dec&utm_content=p1

Emails e2 and e3 and post p2 follow in the artifact in the same form.

## 6. Follow-up sequence

| Send | Segment | Subject | Purpose | Next step |
|---|---|---|---|---|
| Within 24 hours | Attended | The recording and the contract file from the build | Recording, slides, the repo | Run the quickstart on one model |
| Within 24 hours | Did not attend | The 30-minute build, on video | Recording and a three-line summary | Watch the recording |
| Day 3 | Both | A guide: handling a planned breaking change | Continues the third step | Read the guide |
| Day 7 | Clicked or watched | Run it on a second model | Offer to look at their first contract | Reply with the repo link |

## 7. Measurement

| Metric | Source | Baseline | Collected by |
|---|---|---|---|
| Registrations and attendance | Webinar platform report | 212 and 37% in Oct | Kofi, 17 Dec |
| Watched more than half | Platform report | 31 of 79 in Oct | Kofi, 17 Dec |
| Quickstart started within 7 days | UTM webinar-dec in analytics | 21 in Oct | Kofi, 23 Dec |

## 8. Skipped options

| Option | Reason skipped |
|---|---|
| "What is a data contract" | 3 of 14 interviews ask this; 9 of 14 already know and want the failure case |
| Panel with a customer | No customer has confirmed; no guest is named without confirmation |
| Thu 10 Dec | Calendar has the product launch post that day |

## Open decisions

1. Run the webinar on Wed 16 Dec at 16:00 UTC with this outline? Recommend: yes.
2. Create the three promotion emails in the email tool as drafts? Recommend: yes.
3. Schedule LinkedIn p1 for Wed 2 Dec 09:00 UTC? Recommend: yes.
4. Schedule X p2 for Wed 9 Dec 14:00 UTC? Recommend: yes.
