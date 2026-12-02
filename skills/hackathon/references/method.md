# Method detail

## Outcome and measures

| Primary outcome | Measures to set before the event | Where the number comes from |
|---|---|---|
| First working apps on the product | Submissions that run; participants who reached the first working result; median time to it | Submission list, product analytics the person provides |
| Public proof | Projects strong enough to feature; consented quotes | Judging notes, participant replies |
| Feedback on a new API | Distinct problems reported; fixes shipped | Support channel, feedback records |
| Community | Participants who stay in the channel after the event; return rate | Community export the person provides |

Targets belong to the person. The plan records them or lists them as an open decision.

## Challenge construction

1. Take the three jobs the audience says they do most often from research entries and `customerLanguage`.
2. For each job, name the product surface that serves it.
3. Write the track as: the job, the surface, and what a good submission shows. Example: "Track: replace a cron job. Surface: scheduled functions. A good submission runs on a schedule, fails visibly and retries."
4. Cap tracks at four. Add a judges' pick and a "best first project" category when beginners are in the audience.

## Judging table

Defaults the person edits. Weights add to 100.

| Criterion | Weight | Scores high | Scores low |
|---|---|---|---|
| Works | 30 | Judges can run it from the README in under 10 minutes | Fails on a clean checkout |
| Uses the product well | 25 | Uses the surface for what it is good at | Product is a bolt-on |
| Useful | 20 | A developer in the audience would want it | A demo with no use |
| Original | 15 | A choice the judges did not expect | A copy of the starter kit |
| Presented | 10 | A clear README and a demo under 3 minutes | No explanation |

Process: two scorers per submission, scores compared, a third scorer for a gap of 20 points or more, ties broken by the "Works" score, then "Useful".

Conflict rule: a judge scores no submission from their own employer, team or a person they mentor. Team members who judge are named as such.

## Rules checklist

Each line is either stated by the person, or an open decision.

- Eligibility: who may enter, countries, age, employees of the company and of partners.
- New work: must the repository be created in the window, or may an existing project add to it?
- AI-assisted code: allowed, allowed with disclosure, or not allowed.
- Ownership: participants keep ownership; the license the team asks for, if any, for showing the work.
- Submission: repository link, a demo video of at most 3 minutes, a README that runs on a clean checkout, the product surfaces used.
- Team size cap and how teams form.
- Conduct: link to the code of conduct and who handles reports.
- Prizes: how winners are told, how prizes are delivered, who pays any tax or fee. Flag for counsel.

## Promotion offsets

Counted in days before kickoff, or after it for the close.

| Offset | Message | Channels |
|---|---|---|
| 28 | Announce theme, tracks, prizes, dates | Where the audience reads announcements |
| 14 | Starter kit and quickstart open for early work | Docs, community |
| 7 | One featured track, one example idea | Social, community |
| 1 | Kickoff details, how to get help | Email to registrants |
| 0 | Kickoff | Community channel |
| After close | Results post and showcase | Blog, social, community |

The person edits the offsets. Each row becomes a draft in the plan; none is sent from this skill.

## Participant path

A participant who registers should reach a working result without asking a person. Check that:

1. The quickstart runs on a clean machine from the starter kit.
2. A sandbox or credit code arrives with registration.
3. Rate limits during the event are stated.
4. The support channel and its hours are in the first email.
5. A known-issues page exists and has an owner.

A failed check becomes a task before the event.

## Decision payload

```json
{
  "type": "yes_no",
  "question": "Run this hackathon as planned?",
  "summary": "Seven-day online build event with 3 tracks, 4 prize categories and a judging panel of 5.",
  "artifact_id": "art_789",
  "evidence_url": "https://example.com/research/builders-interviews",
  "recommend": "yes",
  "reason": "Challenge ties each track to a surface the audience uses weekly; starter kit task is open.",
  "score": "25/30"
}
```
