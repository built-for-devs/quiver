---
name: ambassador-program
description: "When the person wants to design a champions or ambassador program: who qualifies, what they are asked to do, what they get, how they apply and how they are welcomed. Also use when they say 'ambassador program', 'champions program', 'developer advocates from the community', 'how do we reward our top members', 'application and welcome flow for champions', 'what do we give ambassadors', or casually 'we want a champions thing'. For the community itself, see community-marketing. For referral rewards, see referrals."
metadata:
  artemis-inputs: "audience, the behaviours wanted (optional), team hours per week available, budget per year (optional), program owner"
  artemis-reads: "positioning, audience, voice, proof, learnings"
  artemis-pulls: "research, quotes, content, artifacts"
  artemis-writes: "artifact, task, decision"
  artemis-adapters: "none"
  artemis-output-type: "ambassador-program"
  artemis-public: "true"
  artemis-decision: "yes_no"
---

# Ambassador program

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

## Intake

1. **Context.** `get_context`, then read only: `positioningStatement`, the audience entry (`audiences.<slug>`, else `icpDefinition`), `brandVoice`, `wordsToUse`, `wordsToAvoid`, `customerLanguage`, `proofPoints`, `learnings` when present.
2. **Lists.** `list_artifacts` for `community-health-report` artifacts (who already helps, and how often) and any `community-marketing` artifact (where the community lives and its rules). `list_research_entries` and `list_quotes` for members who praise the product unprompted or describe helping others. `list_content` for posts, talks and examples written by people outside the team.
3. **Memory.** `recall(query: "ambassador or champions program", scope: "me")` and `recall(query: "ambassador or champions program", scope: "workspace")` when the memory tools exist.
4. **Rubric.** `get_rubric(output_type: "ambassador-program", audience: <slug>)`. When the workspace has none, offer the shipped one in `references/ambassador-program-rubric.md`.
5. **Questions.** Ask only what Quiver didn't answer: the behaviours the team wants, the hours per week a named person has for the program, the budget per year and its source, and who owns it. Confirm context where it speaks: "Context says the audience is platform engineers and the community is the Oakline forum. Still right?"

## Method

Load `references/method.md` for the criteria format, benefit costing, the disclosure rule and the review test.

1. **Name the goal and the constraint.** The goal is one or two behaviours the team wants more of (answering questions, writing posts, testing betas, giving structured feedback, speaking). The constraint is the program owner's hours per week. A program the owner can't run in those hours is redesigned smaller, not left as drafted. Map the goal to the Advocacy stage and to the business reason in `learnings` or `activeHypotheses`.
2. **Find who already does the behaviour.** From the latest `community-health-report` (helpers by answers given), quotes, research entries and external content. Count them. This number sets the size of the first cohort and the realism of the criteria: criteria that the existing helpers don't meet are too strict.
3. **Write criteria as observable facts.** Each criterion is something a reviewer can check from public activity or the application: "gave 10 or more answers to other members in the last 90 days", "published one post or talk about the product", "uses it in production, stated in the application". No criterion about follower count or seniority. Each criterion lists the evidence base from step 2.
4. **Define up to three roles.** Each role has a behaviour, a measurable commitment and a review point: Helper (answers questions), Writer (publishes), Tester (tries betas and files structured feedback). A role with no commitment is dropped.
5. **Cost the benefits.** List what the team can give and what each costs: early access (no cost), a direct channel with engineers (engineering hours per week), a named listing on the site (consent required), conference tickets or swag (a budget amount the person supplies), credits. Never invent a budget. A benefit with a cost and no budget source goes in Open decisions. Rewards for individual posts or answers are skipped, since they shift behaviour toward volume.
6. **Write the rules.** Conduct rule from the community's rules; a disclosure line that ambassadors use when posting about the product, because they receive benefits; no speaking for the company on pricing, release dates or security; no access to private data; how an ambassador leaves and what happens to inactive ones.
7. **Design the application and welcome flow.** At most 6 application fields. Review criteria and the reviewer. A response commitment the owner can meet. A welcome message of 80 to 120 words in `brandVoice`. A first-week checklist of three items: join the private channel, meet the engineer contact, pick a first behaviour.
8. **Set the measures and the review test.** Three measures with sources (threads answered, content published, feedback items filed) and a quarterly keep, change or stop test.
9. **List skipped options.** Points and leaderboards, paid per-post rewards, open applications with no criteria, a tiered ladder. Each with the reason.
10. **Save and raise one decision.** A yes creates tasks for the owner; the skill opens no applications and contacts no one.

## Output

- **Deliverable.** Follows `references/ambassador-program-template.md`, every section in order and within its word range. Match the specificity of `references/example-oakline.md`, not its roles, lengths or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Ambassador program: <audience name> <YYYY-MM-DD>", skill_used: "artemis:ambassador-program", tags: ["artemis", "ambassador-program", "<audience slug>"])`. A same-day rerun for the same audience uses `update_artifact`.
- **Score.** Against the rubric, routed by conventions section 6. Public results always become a decision.
- **Ends with.** One `yes_no` decision: "Adopt the Oakline Stewards program as drafted and open applications?" with the score, the biggest reason and the evidence link.

```json
{
  "type": "yes_no",
  "question": "Adopt the Oakline Stewards program as drafted and open applications?",
  "summary": "Three roles, six existing helpers meet the criteria, 5 owner hours per week, 3,000 USD per year for conference tickets.",
  "artifact_id": "a_2f7c13",
  "evidence_url": "https://app.quiver.example/artifacts/a_6a90de",
  "recommend": "yes",
  "reason": "The criteria are met by six members who answer threads in the forum, and the owner's hours cover the review and welcome flow.",
  "score": 8,
  "action": { "skill": "ambassador-program", "params": { "step": "create-tasks", "owner": "Priya Natarajan" } }
}
```

On a yes, the carry-out step runs `create_task` for the owner: publish the application page, review the first applications, send the welcome message. It completes the decision with the task link. The skill does not publish the page or contact a member.

When `create_decision` does not exist, end the artifact with the Decisions block from conventions section 9.

End the run with the artifact link, a coverage line (community reports found, helper count and its source, quotes read), the score and the decisions.

## Pitfalls

- A program built on a wish list of benefits with no budget or hours behind them.
- Criteria set by seniority or follower counts. Check behaviour.
- Paying for individual answers or posts. It rewards volume and weakens trust in the answers.
- Ambassadors who post about the product with no disclosure line.
- A leaderboard. It turns help into a score.
- A response promise the owner can't keep: an applicant who waits teaches the community what the program is worth.
- Naming members in the artifact who haven't agreed. Use counts before consent exists.

## Related

- `artemis:community-marketing`: where the community lives and how it works.
- `artemis:community-health`: the report that finds who already helps.
- `artemis:referrals`: reward structures for referrals, which this program leaves out.
- `artemis:credits-program`: credits and grants for startups, students and open source.
- `artemis:brand-guidelines`: the voice the welcome message follows.
