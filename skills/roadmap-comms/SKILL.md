---
name: roadmap-comms
description: "When the person wants a public roadmap update or a 'you asked, we built' post from feedback that shipped. Also use when they say 'write the roadmap update', 'you asked we built post', 'tell developers what we shipped from their feedback', 'update the public roadmap page', 'roadmap post for this month', or 'what can we say publicly about whats planned'. Publishes nothing without a decision. For the reply to each developer, see feedback-close. For release notes, see changelog."
metadata:
  artemis-inputs: "audience, period, items (planned items the owner confirms as public), channel (optional)"
  artemis-reads: "positioning, audience, messaging, voice, proof"
  artemis-pulls: "research, content"
  artemis-writes: "content, artifact, decision"
  artemis-adapters: "none"
  artemis-output-type: "roadmap-update, roadmap-comms-internal"
  artemis-public: "true"
  artemis-decision: "per-item yes_no"
---

# Roadmap comms

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

A public roadmap makes statements the workspace can be held to. This skill states what shipped, with evidence, and says only what the owner has confirmed about what has not.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, the audience entry (`audiences.<slug>`, else `icpDefinition`), `messagingPillars`, `keyDifferentiators`, `brandVoice`, `wordsToUse`, `wordsToAvoid`, `customerLanguage`, `proofPoints`.
2. **Lists.** `list_research_entries(product_signal: true, limit: 200)` (paged as conventions section 13 says: repeat with `limit` doubled while a call returns exactly `limit` rows), keeping feedback records whose `productNote` line (defined in `feedback-capture`, `references/method.md`) reads `status: closed` with a ticket, and the `feedback-close` artifacts over the period (`list_artifacts` tagged `feedback-close`) for which of those tickets shipped and in which release. `list_content(content_type: "changelog")` and `list_content(content_type: "doc")` filtered to titles starting "Roadmap update", for release links and the previous statuses.
3. **Planned items.** There is no adapter for this skill, so planned and in-progress items come from the person: pasted from the tracker, a planning doc or the previous roadmap update. Each must be marked public by its owner. When an item has no public mark, ask: "Which of these may be named publicly, and with what status: Shipped, In progress, Planned, Exploring or Not planned?" In the agent, raise an `answer` decision with the same question and stop before drafting the planned section.
4. **Memory.** `recall(query: "roadmap update", scope: "me")` and `recall(query: "roadmap update", scope: "workspace")` when the memory tools exist, for the channel and cadence the person uses.
5. **Rubrics.** Look up the workspace rubrics for `roadmap-update` (the post and the page) and `roadmap-comms-internal` (the evidence artifact), conventions section 5. When either is missing, offer the shipped one in `references/roadmap-update-rubric.md` or `references/roadmap-comms-internal-rubric.md`.
6. **Questions.** Ask only what Quiver and the person didn't answer: where the post will be published. Confirm in one line: "Update for 28 Oct to 27 Nov, audience backend-developers, 6 shipped records and 4 items you marked public. Right?"

## Method

Load `references/method.md` for the status vocabulary, the evidence rule and the draft anatomy.

1. **Collect what shipped.** Feedback problems whose records read `status: closed` with a ticket, and whose ticket a `feedback-close` artifact in the period records as shipped, with a release tag, a change link and a date. Declines are not shipped. A record with no verified release is excluded and listed under "Held back".
2. **Check developers have heard.** A shipped record with no posted reply has not been through `feedback-close`. Hold it back and say so, unless the person says to include it. Developers hear from the team first, then from the post.
3. **Pick the featured items.** Up to five shipped items for the post, ordered by distinct voices, then by severity. Choose items with two or more voices or a public thread. The rest go in the page's shipped list without a write-up. Partial fixes are labelled partial and say what is not covered.
4. **Handle sensitive fixes.** A fix to a security issue is described only as the security owner's disclosure policy allows. Ask the person for the approved wording. Without it, hold the item back.
5. **Set statuses for the rest.** Planned, in-progress and exploring items come only from step 3 of intake. Use the five-status vocabulary in `references/method.md`. Write each with a plain description of what it is and no date, unless the owner supplied a date in public wording, which is used verbatim. Never write a promise verb, a timing word or a quarter that the owner did not supply.
6. **Write "Not planned" honestly.** A declined request marked public has the owner's reason, from the tracker or `feedback-close`. Without a reason, hold it back.
7. **Draft the post.** "You asked, we built": per featured item, what developers asked (in their words from public threads where `credit: ok`, otherwise as a count), what shipped with the release link, and how to use it, with commands that run as written. Thanks to developers by name only with `credit: ok`. Claims about the product come from `proofPoints` and context, not from new wording.
8. **Draft the page update.** One table of items by status, with a link to the release for shipped items and to the public thread for the others. Compare with the previous update: list status changes, and flag items that have held one status through two updates for the owner to confirm or retire.
9. **Check counts.** Every number in the post is a count of distinct developers from the records. Say "9 developers" only when the records show 9. Never "many" or "hundreds".
10. **Score.** The post and the page against the `roadmap-update` rubric, the evidence artifact against the `roadmap-comms-internal` rubric, each routed by conventions section 6. Public results always become a decision, whatever the score.
11. **Save.** The post as content, the page as content, and the held-back list and evidence table as an artifact of output type `roadmap-comms-internal`.

## Output

- **Deliverables.** Two, each with its own template, every section in order and within its word range. The public pieces (output type `roadmap-update`) follow `references/roadmap-update-template.md`: the post is its section 1 and the page its section 2. The evidence artifact (output type `roadmap-comms-internal`) follows `references/roadmap-comms-internal-template.md`: the held-back list and the evidence table. Match the specificity of `references/example-wickerlane.md` (public) and `references/example-wickerlane-internal.md` (evidence), not their lengths, statuses or numbers.
- **Becomes.** Three Quiver objects. The post: `save_content(content_type: "blog_post", title: "<post title>", body, tags: ["artemis", "roadmap-comms", "<audience slug>"])`. The page update: `save_content(content_type: "doc", title: "Roadmap update: <period>", body, tags: ["artemis", "roadmap-comms"])`. Both save drafts. Neither passes `output_type` or `skill_used`: each body is one publishable piece without the template's section headings, and naming `roadmap-update` would have Quiver refuse the post for lacking the page and the page for lacking the post. They are scored against `roadmap-update`, and the score goes on each publish decision. The evidence: `save_artifact(type: "other", title: "Roadmap update evidence: <period>", content, output_type: "roadmap-comms-internal", skill_used: "artemis:roadmap-comms", tags: ["artemis", "roadmap-comms", "<audience slug>"])`, passing `output_type` explicitly so Quiver checks it against the internal template only, and holding only that template's sections, never the post or the page. A same-day rerun updates the pieces with `update_content` and the evidence with `update_artifact(artifact_id, content, output_type: "roadmap-comms-internal")`.
- **Score.** The public pieces against `roadmap-update`, the evidence against `roadmap-comms-internal`, each routed by conventions section 6.
- **Ends with.** One `yes_no` decision per public piece: "Publish 'You asked, we built: November' to the blog as drafted?" and "Publish the November roadmap page update as drafted?", each with the score, the biggest reason, the evidence link (the release list) and `action: { skill: "content-publish", params: { content_id: "<id>" } }`. A yes is carried out by `content-publish`, which completes the decision.

## Pitfalls

- Naming a date, quarter or vague timing for something the owner did not supply in public wording.
- Listing an item as Planned because it is in the tracker. Only items marked public.
- Featuring a fix that is merged but not in a release.
- Naming a developer who gave `credit: anonymous` or `credit: no`.
- Writing "many developers asked" with no count behind it.
- Posting before developers have been told through `feedback-close`.
- Writing "Not planned" with no reason.
- Reusing last update's wording for items whose status has changed.
- Saving the evidence without `output_type: "roadmap-comms-internal"`, or putting the post or the page in the evidence artifact.

## Related

- `artemis:feedback-close`: tells each developer first; the post follows.
- `artemis:feedback-trends`: shows which themes have the most voices when the owner picks what to feature.
- `artemis:changelog`: release notes for the changes themselves.
- `artemis:content-publish`: carries out the yes on each piece.
- `artemis:launch`: when a shipped item is a launch, not an update.
- `artemis:decisions`: answers the publish decisions.
