---
name: webinar
description: "When the person wants to plan a webinar: the topic, an outline with run of show, registration copy, promotion drafts across email, social and community, and the follow-up sequence for attendees and no-shows. Also use when they say 'plan a webinar on', 'we want to run a live session', 'webinar promo emails', 'follow-up emails for the webinar', 'set up a live demo session', or 'what should our webinar be about'. For the registration page itself, see landing-page. For a conference slot, see talk-and-workshop. For results after the event, see event-roi."
metadata:
  artemis-inputs: "audience, topic, goal, date, hosts"
  artemis-reads: "positioning, audience, messaging, voice, proof, objections"
  artemis-pulls: "research, quotes, content, calendar, campaigns, content-metrics"
  artemis-writes: "artifact, task, decision"
  artemis-adapters: "email (optional)"
  artemis-output-type: "webinar-plan"
  artemis-public: "true"
  artemis-decision: "per-item yes_no"
---

# Webinar

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

This skill plans and drafts. It never sends an email, posts, or schedules anything. Each public piece becomes a decision, and the carry-out happens only on a yes.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, `coreProblem`, the audience entry, `messagingPillars`, `brandVoice`, `wordsToUse`, `wordsToAvoid`, `customerLanguage`, `proofPoints`, `objections` when present.
2. **Lists.**
   - `list_research_entries` and `list_quotes` filtered to the audience: the questions they ask and the words they use.
   - `list_content` for posts, docs and earlier webinar recordings or plans on the topic.
   - `get_content_calendar` for the weeks around the proposed date, to avoid clashes with launches and sends.
   - `list_campaigns` for the campaign this webinar belongs to, if any.
   - `get_content_metrics` for earlier webinars: registrations, attendance, watch time, if they were logged.
3. **Memory.** `recall(query: "webinars", scope: "me")` and `recall(query: "webinars", scope: "workspace")` when the memory tools exist. Preferred days, hosts and platform rules come back here.
4. **Rubric.** Look up the workspace rubric for `webinar-plan` (conventions, section 5). When there is none, offer the shipped one in `references/webinar-plan-rubric.md`.
5. **Adapter.** The workspace's `email` adapter (optional). With it, the follow-up sequence can be created in the email tool as drafts when its decision is answered yes, and list names can be read. Without it, the sequence stays in the artifact as copy-ready text; name that in the coverage line.
6. **Questions.** Ask only what Quiver didn't answer: the goal (pipeline, activation or education) and its one measure, the hosts and any guests, the webinar platform, and the date window. Confirm the audience in one line rather than asking again.

## Method

Load `references/method.md` for the timeline, run-of-show timings and email rules.

1. **State the job.** One goal and one measure: registrations that become trials, attendees who start a quickstart, or questions answered. Take a baseline from earlier webinars in `get_content_metrics`; when none, write "no baseline" and set no target.
2. **Choose the topic.** List three candidates from research, quotes and objections, each with the words the audience uses for it and where it appears. Choose the one with the strongest evidence of demand. Title it as the outcome the attendee gets, in `customerLanguage`. Record the other two under skipped options.
3. **Fix the format and length.** Talk with questions, live build, panel, or workshop. Default 30 minutes of content and 15 of questions; longer needs a reason. Guests are named only when the person names them; never invent a guest.
4. **Pick the date.** Two options, midweek, at a time inside working hours for the audience's main timezone from the audience entry, clear of launches and sends on `get_content_calendar`. State the clash check.
5. **Write the outline and run of show.** Minute-by-minute: welcome, the problem, the core teaching, one live element (demo, build or poll), questions, close. Each segment gives its point and its source. No claim without a source in `proofPoints`, docs or research.
6. **Write the registration promise.** One sentence on what the attendee will be able to do, three bullets, host lines (role and what they did, from context or the host). The page is built with `artemis:landing-page`.
7. **Plan the promotion.** A timeline in days before the event, from `references/method.md`, over the channels the workspace has: email list, LinkedIn and X, community, a partner. Draft each piece with UTMs. A channel the workspace lacks is left out and named in coverage.
8. **Write the follow-up sequence.** Two tracks: attendees and no-shows. Each email has one next step and links the recording. Segment by behavior only if the person says the platform exports it.
9. **Define measurement.** Registrations, attendance rate, watched more than half, questions asked, next-step clicks, and the one measure from step 1. Create a task to paste the platform's report the day after.
10. **Record what was skipped.** Topics, formats and dates dropped, with reasons.
11. **Score and route** by conventions section 6.

## Output

- **Deliverable.** Follows `references/webinar-plan-template.md`, every section in order and within its word range. Match the specificity of `references/example-tidepool.md`, not its lengths, channels or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Webinar plan: <title> <YYYY-MM-DD>", skill_used: "artemis:webinar", tags: ["artemis", "webinar", "<audience slug>"])`, where the date is the event date. A same-day rerun calls `update_artifact`. Tasks with `create_task`: confirm each guest, build the registration page, paste the attendance report the day after the event.
- **Score.** Against the rubric, routed by conventions section 6.
- **Ends with.** One `yes_no` decision per item, grouped as follows. The plan is one item. The promotion emails are one item. Each social or community post is its own item. The follow-up sequence is one item. Examples:
  - "Run the webinar 'Catch breaking schema changes before the dashboard does' on Wed 16 Dec 16:00 UTC with this outline?"
  - "Create the two promotion emails in the email tool as drafts for the Tidepool list?"
  - "Schedule the LinkedIn post p1 for Wed 2 Dec 09:00 UTC as drafted?"
  - "Create the follow-up sequence in the email tool as drafts?"

  Each carries `recommend`, `reason`, `score` and `evidence_url` (the research entry that shows demand). Actions: the plan uses `{ "skill": "decisions", "params": { "mode": "set_status", "artifact_id": "art_5a77d3", "status": "approved" } }`; each post uses `social-publish` as in `artemis:social-pipeline`; the email items use:

```json
{
  "skill": "webinar",
  "params": {
    "mode": "create_email_sequence",
    "artifact_id": "art_5a77d3",
    "sequence": "follow-up",
    "state": "draft"
  }
}
```

  **Carry-out, `mode: "create_email_sequence"`.** Runs only for a decision answered yes. Read the artifact, take the named sequence's emails, and call the workspace's `email` adapter `create_sequence` with them as drafts (`state: "draft"`), never sending. Then `complete_decision(id, result_url)` with the sequence's URL in the email tool, or `complete_decision(id, error)` on failure.

  Without the `email` adapter, an email decision's action is `"mode": "handoff"` and a yes hands the copy to the person to load into their tool.

## Pitfalls

- A title that names the product instead of the outcome.
- Inventing a guest, a registration figure or a show-up rate. Without a baseline there is no target.
- A run of show with no live element, or with a demo that has no `artemis:demo-script`.
- Promotion with one email and no reminder.
- A follow-up that sends the same email to attendees and no-shows.
- More than one next step in a follow-up email.
- A date that collides with a launch on the calendar.

## Related

- `artemis:landing-page`: the registration page.
- `artemis:demo-script`: the live demo inside the session.
- `artemis:social-publish`: carries out approved promotion posts.
- `artemis:event-roi`: cost, contacts and pipeline after the event.
- `artemis:content-recycle`: turns the recording into posts and clips.
- `artemis:decisions`: answers and carries out each item.
