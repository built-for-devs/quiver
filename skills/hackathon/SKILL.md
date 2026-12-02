---
name: hackathon
description: "When the person wants to plan a hackathon, build week or coding challenge for developers: the theme, tracks, rules, prizes, judging, promotion and follow-up. Also use when they say 'run a hackathon', 'build week', 'coding contest for our API', 'what prizes should we offer', 'how do we judge submissions', or 'we ran a hackathon and nothing came of it'. For a talk or workshop, see talk-and-workshop. For a webinar, see webinar. For credits for participants, see credits-program."
metadata:
  artemis-inputs: "audience, goal, format, prize budget, judges, kickoff and submission dates"
  artemis-reads: "positioning, audience, voice, proof, messaging"
  artemis-pulls: "research, calendar, campaigns"
  artemis-writes: "artifact, task, decision"
  artemis-adapters: "none"
  artemis-output-type: "hackathon-plan"
  artemis-public: "true"
  artemis-decision: "yes_no"
---

# Hackathon

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, `productCategory`, the audience entry, `messagingPillars`, `keyDifferentiators`, `brandVoice`, `wordsToUse`, `wordsToAvoid`, `proofPoints`, `customerLanguage`.
2. **Lists.** `list_research_entries` filtered to the audience (what they build, where they spend time). `get_content_calendar` and `list_campaigns` to see what already competes for the same dates.
3. **Memory.** `recall(query: "hackathon", scope: "me")` and `recall(query: "hackathon", scope: "workspace")` when the memory tools exist.
4. **Rubric.** Look up the workspace rubric for `hackathon-plan` (conventions, section 5). When there is none, offer the shipped one in `references/hackathon-rubric.md`.
5. **Questions.** Ask only what Quiver didn't answer: the one outcome the event is for, prize budget, who from the team can judge and support, and the dates. Confirm context in one line: "Context says the audience is full-stack developers building on managed databases. Should the challenge be aimed at them?"

## Method

Load `references/method.md` for the judging table, the rules checklist, the promotion offsets and the participant path.

1. **Pick one outcome.** First working apps on the product, public proof, feedback on a new API, or community. One is primary; the others are noted as side effects. Set the measures before the event: submissions, projects that use the product, participants who finish, participants who build again afterwards. Targets are the person's; an unstated target is an open decision.
2. **Write the challenge.** A theme drawn from what the audience builds (research, `customerLanguage`), with two to four tracks, each tied to a product surface. A track says what a good submission shows. "Build anything" fails because participants spend the first day choosing and judges cannot compare. A requirement to use the product is stated plainly and kept wide enough that the idea is the participant's.
3. **Choose the format.** Online or in person, length, solo or team and the team size cap, how submissions arrive. For developers the format includes the starter kit, a tested quickstart, sandbox access and rate limits. If credits or sandbox access depend on a program, link `artemis:credits-program`.
4. **Write the rules.** Eligibility, what counts as new work, whether AI-assisted code is allowed, ownership and license of submissions, submission contents (repository, short demo, README), conduct. The skill does not write legal terms. Anything touching prize tax, age limits, sanctions, publicity rights or employee entrants is flagged for counsel in Open decisions.
5. **Set the prizes.** From the budget the person gave. Spread prizes across tracks and a judges' pick so one strong team does not take everything. Non-cash prizes (credits, a call with the team, a mention) only when the person has confirmed them. Buying or shipping a prize is a task, not something the skill does.
6. **Set the judging.** Four to six weighted criteria, judges named with their role, a conflict rule (a judge scores no submission from their own employer or team), two scorers per submission, a tiebreak. Judges are named by the person; never invented.
7. **Write the promotion.** One draft per channel where the audience already is (research says where), in `brandVoice`, with send offsets counted in days before kickoff. Drafts only. Posting runs through `artemis:social-publish` and `artemis:distribution`, each with their own decisions.
8. **Plan support and the run of show.** Who answers what, where, in what hours; a known-issues page; office hours slots from `artemis:office-hours`; the kickoff, midpoint and demo moments.
9. **Plan the follow-up.** Results post, winner showcase, a survey of participants (`artemis:developer-survey`), research entry, case-study candidates (`artemis:case-study`), a sequence for participants who did not submit (`artemis:lifecycle-email`), and proof-point proposals when a project is strong evidence.
10. **Score and save.** Fill `references/hackathon-template.md`, score against the rubric and route by conventions section 6.

## Output

- **Deliverable.** Follows `references/hackathon-template.md`, every section in order and within its word range. Match the specificity of `references/example-tarnwick.md`, not its lengths, channels or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Hackathon plan: <event name> <YYYY-MM-DD>", skill_used: "artemis:hackathon", tags: ["artemis", "hackathon", "<audience slug>"])`. A rerun the same day on the same audience calls `update_artifact`. Each preparation item (starter kit tested, judges confirmed, rules reviewed by counsel) becomes a `create_task` with an owner and a date.
- **Score.** Against the rubric, routed by conventions section 6. The event is public, so the plan always becomes a decision.
- **Ends with.** D1, a `yes_no`: "Run this hackathon as planned?" with the score, the biggest reason and the evidence link. Promotion drafts and the announcement are not sent from this skill.

## Pitfalls

- A theme so open that participants spend the first day choosing.
- A prize pool with one winner. Teams that cannot win stop trying.
- Judging criteria that reward polish over a working demo.
- No tested starter kit. Participants lose the first hours to setup, and the team learns about the broken quickstart in public.
- Writing legal terms. Flag them.
- Counting registrations as the result. Count projects that run and developers who build again.
- Naming judges, sponsors or prizes the person did not confirm.

## Related

- `artemis:credits-program`: sandbox access and credits for participants.
- `artemis:office-hours`: support sessions during the event.
- `artemis:social-publish`: carries out approved promotion posts.
- `artemis:developer-survey`: the participant survey.
- `artemis:case-study`: strong projects as proof.
- `artemis:lifecycle-email`: the sequence for participants who registered and did not submit.
- `artemis:events`: the vendored guidance on event programs generally.
