---
name: landing-page
description: "When the person wants a landing page brief and copy for a campaign, a feature or an audience: one goal, one call to action, proof placed against each claim, objections answered. Also use when they say 'write the landing page for', 'we need a page for this campaign', 'page copy for the new feature', 'what should the page say', or 'build me a lander'. For improving an existing page's conversion, see cro. For sign-up flow screens, see signup-cro. For comparison pages, see competitors."
metadata:
  artemis-inputs: "audience, goal, subject, traffic_source"
  artemis-reads: "positioning, audience, messaging, voice, proof, competitors, objections, switchingDynamics"
  artemis-pulls: "campaigns, research, quotes, content, competitors, content-metrics"
  artemis-writes: "artifact, content, task, decision"
  artemis-adapters: "none"
  artemis-output-type: "landing-page"
  artemis-public: "true"
  artemis-decision: "yes_no"
---

# Landing page

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

This skill writes the brief and the copy. It never publishes a page. A yes on the decision hands the copy to `artemis:content-publish`.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, `productCategory`, `coreProblem`, the audience entry, `messagingPillars`, `keyDifferentiators`, `brandVoice`, `wordsToUse`, `wordsToAvoid`, `customerLanguage`, `proofPoints`, `competitiveLandscape`, `whyAlternativesFallShort`, `objections`, `switchingDynamics`.
2. **Lists.**
   - `get_campaign` for the campaign named in `traffic_source` (the ad, post, email or event that sends people here), or `list_campaigns` when only a name is given.
   - `list_research_entries` and `list_quotes` filtered to the audience, for the words and the objections.
   - `list_content` for docs, guides and a changelog entry about the subject, and `list_content(content_type: "landing_page")` for existing landing pages.
   - `list_competitors` when the page answers "why not X".
   - `get_content_metrics` for earlier landing pages, to take a baseline.
3. **Memory.** `recall(query: "landing pages", scope: "me")` and `recall(query: "landing pages", scope: "workspace")` when the memory tools exist.
4. **Rubric.** Look up the workspace rubric for `landing-page` (conventions, section 5). When there is none, offer the shipped one in `references/landing-page-rubric.md`.
5. **Questions.** Ask only what Quiver didn't answer: the one action the page asks for, and where the visitors come from. Confirm the audience and the campaign in one line rather than asking again: "The campaign record says this page serves the Q1 Schedules API launch for platform engineers. Right?"

## Method

Load `references/method.md` for page length, section order and the proof slot rules.

1. **Name the one job.** One audience, one goal, one action. When the person names two goals ("sign up and book a demo"), pick the primary and make the other a secondary link for readers who are not ready, or write two pages. State the choice and the reason in the brief.
2. **Match the message.** Take the headline, offer and promise of the source (the ad, post, email or event slot) from `get_campaign` or the person. The page's first screen must continue that promise in the same words. When the source says "ship on-call rotations in 10 minutes", the page cannot open with a different claim.
3. **Read the visitor.** From the audience entry and research: what they know, what they were doing when they clicked, what they fear. Rank the objections from `objections` and `switchingDynamics` by how often research or quotes mention them. Each ranked objection gets a section, an answer and a source.
4. **Pick length.** Short for a low-commitment action (key, waitlist, newsletter, free tier with no card). Long when the action costs time, money or a security review (demo request, paid plan, SSO setup), because the objections need room. Say which and why.
5. **Write the first screen.** Headline: the outcome in `customerLanguage`. Subhead: how it works and for whom, in one sentence. Primary call to action: a verb and the thing they get, never "Submit". Write three headline variants and pick one; record the other two under skipped options with the reason.
6. **Order the sections.** Follow `references/method.md`. Developer pages show the real thing early: a command, a code sample or a screenshot of the product, taken from docs and marked verified or unverified.
7. **Fill the proof slots.** Each claim gets a proof slot. Fill it only from `proofPoints`, `list_quotes` or a cited source whose recorded permission allows use on a landing page. An empty slot stays empty, is labelled "gap: needs <what>", and becomes a `create_task`. Never invent a logo, a figure, a testimonial or a customer count.
8. **Answer objections in rank order.** One short section each: the objection in the visitor's words, the answer, the proof. An objection with no answer in context is a gap, not a paragraph of reassurance. State limits plainly on the page: "Supports OIDC. SAML is not supported."
9. **Find-ability and tracking.** Title tag (60 characters or fewer), meta description (155 or fewer), URL slug, one standalone sentence that states what the page offers and for whom, and the events to track: page view, primary CTA click, form submit, with UTM handling. State the baseline from `get_content_metrics` when one exists, and "no baseline" otherwise. Do not invent a target.
10. **Voice pass and sourcing.** Sweep `wordsToAvoid`. Every factual statement on the page has a row in the proof inventory.
11. **Score and route** by conventions section 6.

## Output

- **Deliverable.** Follows `references/landing-page-template.md`, every section in order and within its word range. Match the specificity of `references/example-pagerline.md`, not its lengths, channels or numbers.
- **Becomes.**
  - One artifact: `save_artifact(type: "landing_page", title: "Landing page: <subject> <YYYY-MM-DD>", skill_used: "artemis:landing-page", tags: ["artemis", "landing-page", "<audience slug>"])` holding the whole brief and copy. A same-day rerun for the same subject and audience calls `update_artifact`.
  - One content record: `save_content(content_type: "landing_page", title: "<subject>", body: <the page copy>, tags: ["artemis", "landing-page", "<audience slug>"])` holding only the page copy, saved as a draft, so `content-publish` can open the PR or CMS entry on a yes.
  - One `create_task` per proof gap: dated, imperative, with the owner when context names one.
- **Score.** Against the rubric, routed by conventions section 6.
- **Ends with.** One `yes_no` decision: "Publish the <subject> landing page as drafted, with <n> proof gaps open?" with the score, the biggest reason, and the campaign or research entry as evidence. Its action:

```json
{
  "skill": "content-publish",
  "params": {
    "content_id": "cnt_30e8b1",
    "artifact_id": "art_7e12c4",
    "target": "site",
    "path": "/schedules-api"
  }
}
```

  When proof gaps are open, the recommendation is `no` unless the gaps are filled or the person has said to publish with them.

## Pitfalls

- Two goals on one page. The second becomes a secondary link.
- A headline about the product when the visitor arrived with a problem.
- Proof invented to fill a slot, or a quote used where its permission does not allow.
- A code sample that has not been run. Mark it unverified and say so.
- An objections section that reassures without an answer.
- A navigation bar full of exits on a conversion page.
- Targets with no baseline.

## Related

- `artemis:content-publish`: carries out the approved page.
- `artemis:cro`: conversion changes to a page that is live.
- `artemis:copywriting`: line-level copy edits.
- `artemis:competitors`: comparison and alternative pages.
- `artemis:launch`: the announcement and posts that send traffic here.
- `artemis:ab-testing`: testing headline variants once there is traffic.
