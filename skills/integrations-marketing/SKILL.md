---
name: integrations-marketing
description: "When the person wants an integration marketed: a page for it, a post announcing it and a draft for the partner's side. Also use when they say 'we built an integration with X', 'write up the X integration', 'integration page', 'partner announcement', or, casually, 'we shipped the X thing, what do we publish'. For joint campaigns with a partner, see co-marketing. For release announcements, see launch."
metadata:
  artemis-inputs: "audience, partner, integration docs URL, status (beta or general)"
  artemis-reads: "positioning, audience, messaging, voice, proof"
  artemis-pulls: "research, competitors, content"
  artemis-writes: "artifact, content, task, decision"
  artemis-adapters: "none"
  artemis-output-type: "integration-kit"
  artemis-public: "true"
  artemis-decision: "per-item yes_no"
---

# Integrations marketing

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

One integration becomes three pieces: a page on our site that answers "what does it do and how do I set it up", a post that announces it with one real use case, and a draft for the partner's side (their listing blurb, a message to their contact, the asks). The skill drafts. It never contacts the partner and never publishes.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, `productCategory`, the audience entry (`audiences.<slug>`, else `icpDefinition`), `messagingPillars`, `keyDifferentiators`, `brandVoice`, `wordsToUse`, `wordsToAvoid`, `customerLanguage`, `proofPoints`.
2. **Lists.** `list_research_entries` filtered to the audience, searching for the partner's name and the workflow the two products share. `list_competitors` and `get_competitor` for any competitor that lists the same integration. `list_content`, then the returned titles, for existing pages and posts that mention the partner, so the page links to them and the post does not repeat them.
3. **Memory.** `recall(query: <the task>, scope: "me")` and `recall(query: <the task>, scope: "workspace")` when the memory tools exist.
4. **Rubric.** `get_rubric(output_type: "integration-kit")`. When the workspace has none, offer the shipped one in `references/integration-kit-rubric.md` (conventions, section 5).
5. **Questions.** Ask only what Quiver and the person's input don't answer: the partner's name, the docs URL or pasted docs for the integration, whether it is in beta or general availability, who at the partner is the contact, and who on our side owns it. Confirm context in one line rather than asking again: "Context says the audience is backend engineers at Series A companies. Still right for this integration?"

Integration facts come only from the docs the person supplies or links. Without docs, stop at step 1 of the method and ask for them.

## Method

Load `references/method.md` for the fact table, the page outline and the tracking links.

1. **Fix the facts.** Fill the fact table: what the integration does, which direction data moves, what the developer needs (accounts, scopes, keys), the setup steps as the docs list them, the limits, the status, who maintains it, the docs URL. Every row has a source. A row with no source is left empty and raised as an open decision; it is never filled from guesswork. Copy code samples verbatim from the docs; never write API calls that are not in them.
2. **Find the shared job.** The reason a developer uses both products together, in one sentence in `customerLanguage`. Look in research for quotes that name the partner or the workflow. If research has none, say so in the coverage line and use the docs' own use cases, labelled as from the docs. If the two products overlap or compete on part of the job, name that part in the page's limits instead of hiding it.
3. **Pick one reader.** One audience entry per kit. If the integration serves two audiences with different jobs, write the kit for the larger one and list the other as a skipped option with the reason.
4. **Write the page.** The first 50 words say what the integration does and who it is for, so an assistant that reads only the top of the page can answer. Then: what you can do with it, setup in the docs' order, what it does not do, a short FAQ drawn from research questions, links to both docs. Use `wordsToUse`; avoid `wordsToAvoid`. Claims about our product come from `proofPoints`; claims about the partner's product come from the partner's public docs, cited.
5. **Write the post.** One angle: a single use case, from research or the docs, told in the order a developer would do it. Link to the page. No launch language the facts do not support: a beta integration is called beta in the first paragraph.
6. **Write the partner-side draft.** Three parts: the listing blurb for the partner's integrations directory (written to fit what they list, as given by the person), a short message to the named contact, and the asks, each concrete (a listing, a link from their docs, a mention in one channel they name). Add what we do in return, with an owner. Partners are not told what to say about their own product beyond the blurb.
7. **Build the links.** Every link between the kit's pieces and to the partner carries `utm_source=<partner-slug>`, `utm_medium=integration`, `utm_campaign=<integration-slug>`. List them in one table so the person can paste them.
8. **Check against what exists.** Compare against the pages and posts found in `list_content`. If an integration page for this partner exists, this run updates it; say which sections changed.
9. **Score and decide.** Score against the rubric, then raise the decisions below.

## Output

- **Deliverable.** Follows `references/integration-kit-template.md`, every section in order and within its word range. Match the specificity of `references/example-tallyhook.md`, not its lengths, partner or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Integration kit: <partner> <YYYY-MM-DD>", skill_used: "artemis:integrations-marketing", tags: ["artemis", "integrations-marketing", "<audience slug>"])`. A rerun the same day on the same partner and audience uses `update_artifact`. The page and the post are also saved as content so they can be published: `save_content(content_type: "landing_page", title: "<Partner> integration", body: <the page>, tags: ["artemis", "integrations-marketing", "<audience slug>"])` and `save_content(content_type: "blog_post", title: "<post title>", body: <the post>, tags: ["artemis", "integrations-marketing", "<audience slug>"])`; `save_content` always saves a draft.
- **Score.** Against the rubric, routed by conventions section 6.
- **Ends with.** Per-item `yes_no` decisions, one action each:
  - D1: "Publish the <partner> integration page as drafted?" action `{ "skill": "content-publish", "params": { "content_id": "<the page's content id>" } }`.
  - D2: "Publish the <partner> announcement post as drafted?" action `{ "skill": "content-publish", "params": { "content_id": "<the post's content id>" } }`.
  - D3: "Hand the partner-side draft to <owner> to send to <contact>?" action `{ "skill": "integrations-marketing", "params": { "mode": "handoff", "artifact_id": "<id>" } }`.
- Each decision carries the score, the biggest reason and the evidence link (the docs URL).

### Handoff mode

Runs only on a decision answered yes. `create_task` for the named owner with the final partner-side draft, the contact and the links table, then `complete_decision(id, result_url)` with the task URL. If the task cannot be created, `complete_decision(id, error)`. The skill never sends the draft.

## Pitfalls

- Writing capabilities the docs do not list. Leave the row empty and ask.
- Treating a beta integration as general availability in the headline.
- A page that opens with the partner's name and a logo row instead of what the integration does.
- A post that announces and does not show one working use case.
- Asking the partner for things with no stated return. Every ask has an offer beside it.
- Using one audience's language for another's job.

## Related

- `artemis:co-marketing`: when the person wants joint campaigns or new partner candidates.
- `artemis:launch`: when the integration ships with a release and needs the full launch set.
- `artemis:marketplace-listings`: when the integration is also listed in a marketplace.
- `artemis:content-publish`: carries out D1 and D2 on a yes.
- `artemis:partner-program`: when integration partners need tiers and benefits.
