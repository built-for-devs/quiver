---
name: newsletter
description: "When the person wants a newsletter issue written from the period's published content, launches and signals, in the workspace's voice, and pushed to the email tool as a draft. Also use when they say 'write this month's newsletter', 'put together the issue', 'what should go in the next send', 'newsletter draft', 'roundup of what we shipped and wrote' or 'push the issue to Loops'. For lifecycle and drip sequences, see emails. For a one-off announcement email, see launch. For cold outreach, see cold-email."
metadata:
  artemis-inputs: "audience, period, issue number"
  artemis-reads: "positioning, audience, voice, proof"
  artemis-pulls: "content, calendar, research, quotes, artifacts"
  artemis-writes: "artifact, content, decision"
  artemis-adapters: "email"
  artemis-output-type: "newsletter"
  artemis-public: "true"
  artemis-decision: "yes_no"
---

# Newsletter

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

## Intake

1. **Context.** `get_context`, then read only: `positioningStatement`, the audience entry, `brandVoice`, `wordsToUse`, `wordsToAvoid`, `customerLanguage`, `proofPoints`.
2. **Period and number.** `list_content(content_type: "newsletter")`: the latest issue gives the number and the end of the last period. The new period runs from that date to the issue date. With no earlier issue, ask for the period and the number.
3. **Lists for the period.**
   - `list_content(status: "published")` rows with `published_at` in the period, then `get_content` to keep those tagged with the audience: posts, guides, changelog entries.
   - `list_artifacts` tagged `launch` in the period: announcements and release material.
   - `get_content_calendar` for the period: what was planned and published.
   - `list_research_entries` and `list_quotes` for the audience in the period: the signals (questions customers asked, problems they named).
4. **Adapter.** The workspace's `email` adapter (Resend, Loops or Customer.io) with the list and sender from the integrations config. Drafting needs no adapter; pushing does.
5. **Memory.** `recall(query: "newsletter <audience>", scope: "me")` and `scope: "workspace"` when the memory tools exist: send day, length the person prefers, sections they cut.
6. **Rubric.** Look up the workspace rubric for `newsletter` (conventions, section 5); otherwise offer the shipped one in `references/newsletter-rubric.md`.
7. **Questions.** Confirm period and number in one line: "Issue 15, covering 29 Oct to 26 Nov, for platform-engineers. Right?" Ask only when the latest issue can't be found.

## Method

Load `references/method.md` for item selection, subject lines and the carry-out modes.

1. **Pool the items.** Every published piece, launch and signal in the period, each with its source id and link.
2. **Select.** One lead, two to four items. An item stays when it is new in the period, relevant to the audience entry, linkable, and has a next step for the reader. Everything else goes in the "left out" table with a reason. A thin period gets a shorter issue, not filler. When fewer than two items qualify, say so and stop: "Only one item qualifies this period. A newsletter of one item is a post; run `artemis:distribution` on it instead."
3. **Pick the lead.** The item with the most value to the reader without the product: a finding, a procedure, an answer to a question the audience asked. A launch leads only when the audience entry says they follow releases closely.
4. **Write.** Lead in 120 to 200 words; other items in 40 to 90 words each, each ending in one link. Use `brandVoice`, `wordsToUse`, `customerLanguage`; never `wordsToAvoid`. Signals appear as "A question we got" with the question as the customer asked it and the answer, sourced to the research entry or quote.
5. **Subject and preview.** Three subject options, the strongest recommended, each under 50 characters and specific to the lead. Preview text of 40 to 90 characters that adds to the subject.
6. **Links.** One link per item. UTMs: `utm_source=newsletter`, `utm_medium=email`, `utm_campaign=newsletter-<number>`, `utm_content=<item slot>`.
7. **Check claims.** Every number, name and comparison traces to the item's source or `proofPoints`. The newsletter may shorten a source's claim; it may not strengthen it.
8. **Score** against the rubric. A sure-no hit is a low. Below `low`: redraft once against the two lowest dimensions and rescore.
9. **Save and decide.** As in Output.

## Output

- **Deliverable.** Follows `references/newsletter-template.md`, every section in order and within its word range. Match the specificity of `references/example-ostrander.md`, not its section mix, lengths or numbers.
- **Becomes.**
  - One artifact with the whole deliverable (plan, subject options, issue, links, sources): `save_artifact(type: "social_content", title: "Newsletter: issue <n> <YYYY-MM-DD>", skill_used: "artemis:newsletter", tags: ["artemis", "newsletter", "<audience slug>"])`.
  - One content record holding what is sent, the recommended subject, the preview text and the issue body: `save_content(content_type: "newsletter", title, body, tags: ["artemis", "newsletter", "<audience slug>", "issue-<number>"])`, which saves a draft.
  - Same-day rerun for the same issue and audience: `update_artifact` and `update_content`.
- **Score.** Against the rubric, routed by conventions section 6.
- **Ends with.** With an `email` adapter connected: one `yes_no` decision through `create_decision`: "Push issue <n> to <email tool> as a draft for <list name>?", with `recommend`, `reason`, `score`, `artifact_id` (the artifact), `evidence_url` (the lead item's source) and `action: { "skill": "newsletter", "params": { "mode": "push", "content_id": "<id>" } }`. The decision's `summary` links the content record. Without an `email` adapter: save and print the issue, raise no decision, and say: "This step needs email (Resend, Loops or Customer.io). Connect one and run `artemis:newsletter` again to push issue <n>." Without `create_decision`, end with the Decisions block from conventions section 9.
- **Coverage line.** Period, items pooled, items used, signals read, adapter.

## Carrying out a yes

This skill also runs on its own decisions, in two modes. It runs only when the decision's answer is a plain yes and its `action.skill` is `newsletter`.

- **`mode: "push"`.** Through the `email` adapter, create the issue as a draft broadcast to the list named in the integrations config, with the subject, preview text, body and links from the record. Read it back. Then `create_decision` a second `yes_no`: "Send issue <n> to <list name> (<subscriber count> subscribers)?", `evidence_url` the draft's URL, `action: { "skill": "newsletter", "params": { "mode": "send", "content_id": "<id>", "draft_url": "<url>" } }`. Then `complete_decision(<first id>, result_url: "<draft URL>")`. On failure, `complete_decision(<first id>, error: "<step>: <message>")`. Nothing is sent in this mode.
- **`mode: "send"`.** Through the `email` adapter, send the draft named in `draft_url` to its list. Read the send state back. `complete_decision(id, result_url: "<the send report or issue URL>")`, or `error` on failure. Set the content record's status to the published value its records use.

## Pitfalls

- Padding a thin period with items that are not new.
- A launch as the lead when the audience reads for substance.
- Five links per item. One link, one next step.
- A subject line that promises more than the lead delivers.
- Strengthening a claim while shortening it.
- Pushing and sending in one step. The push creates a draft; the send is its own decision.
- Counting subscribers from memory. Read the count from the adapter.

## Related

- `artemis:content-draft`: the posts that become items.
- `artemis:distribution`: for a single post, in place of a newsletter of one item.
- `artemis:launch`: the launch material an issue pulls from.
- `artemis:emails`: lifecycle and drip sequences, as opposed to periodic issues.
- `artemis:decisions`: answers the push and send decisions in a session.
