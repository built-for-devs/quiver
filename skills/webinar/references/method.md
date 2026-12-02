# Method detail

## Promotion timeline (days before the event)

| Day | Channel | Piece |
|---|---|---|
| 14 | Email list | Invite: the outcome, the date, one registration link |
| 14 | LinkedIn | Post p1: the problem and the outcome, registration link |
| 10 | Community | A post naming the question the webinar answers, disclosure of host affiliation |
| 7 | X | Post p2: one specific takeaway from the session, link |
| 7 | Email list | Reminder to those who have not registered, with one detail added |
| 3 | LinkedIn | Post p3: a question the host will answer live; invite questions at registration |
| 1 | Email, registrants | Reminder: time in their timezone, join link |
| 0, 1 hour before | Email, registrants | Join link, nothing else |

Skip a row when the workspace has no such channel. Two promotion emails to the list are the minimum; one is not a promotion plan.

## Run of show for 45 minutes

| Minute | Segment | Content |
|---|---|---|
| 0 to 3 | Welcome | Who is speaking, what attendees will be able to do, where to ask questions |
| 3 to 8 | The problem | The situation in `customerLanguage`, one piece of evidence |
| 8 to 22 | Core teaching | Two or three steps, each with its source |
| 22 to 27 | Live element | Demo, build or poll; follows `artemis:demo-script` for a demo |
| 27 to 30 | Close | The one next step, where the recording will be |
| 30 to 45 | Questions | Questions collected at registration come first |

For a different length, scale core teaching and questions; keep welcome, live element and close the same.

## Email rules

- One next step per email.
- Subject line 50 characters or fewer; write two options and choose one.
- Invite emails state the outcome and the date in the first two lines, with time zone.
- Follow-up emails go within 24 hours of the end for attendees and no-shows.

## Follow-up tracks

| Send | Segment | Purpose | Next step |
|---|---|---|---|
| Within 24 hours | Attended | Thank, recording, slides | One: quickstart, demo or docs page chosen by the goal |
| Within 24 hours | Did not attend | Recording and the three-line summary | Watch the recording |
| Day 3 | Both | A resource that continues the topic (a guide from `list_content`) | The guide |
| Day 7 | Clicked or watched | Offer of the goal's next step | The goal action |

## Date check

1. Read `get_content_calendar` for the proposed week and the week before.
2. A clash is any launch, newsletter send or event on the same day, or a promotion row landing on a launch day.
3. Offer two dates with no clash. Say which one is preferred and why.

## Measurement

| Metric | Source | Baseline |
|---|---|---|
| Registrations | Webinar platform report, pasted by the person | `get_content_metrics` or "no baseline" |
| Attendance rate | Attendees divided by registrations | same |
| Watched more than half | Platform report | same |
| Questions asked | Platform report | same |
| Next-step clicks | UTM campaign in analytics | same |
