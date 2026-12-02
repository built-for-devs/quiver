---
name: page-brief
description: "When the person wants a brief a designer can build a page from: the page's purpose, section order, copy status, assets, states, interactions, constraints and tracking. Also use when they say 'brief for the designer', 'page brief', 'design handoff', 'what does design need for this page', 'wireframe notes', or the casual 'can you write up what the designer needs for the pricing page'. For the copy itself, see site-copy. For which pages exist, see site-architecture. For which assets exist and which are stale, see asset-library."
metadata:
  artemis-inputs: "page (name or path), audience, designer's tool or format (optional)"
  artemis-reads: "positioning, audience, messaging, voice, proof, objections"
  artemis-pulls: "artifacts, content, research"
  artemis-writes: "artifact, task, decision"
  artemis-adapters: "none"
  artemis-output-type: "page-brief"
  artemis-public: "true"
  artemis-decision: "yes_no"
---

# Page brief

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

A page brief tells a designer what the page is for, what goes on it in what order, which copy is final, which assets exist and which must be made, what states the page has and what it must meet. The designer should be able to start without asking the writer a question.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, `productCategory`, the audience entry (`audiences.<slug>`, else `icpDefinition`), `messagingPillars`, `keyDifferentiators`, `brandVoice`, `wordsToUse`, `wordsToAvoid`, `customerLanguage`, `proofPoints`, `objections`.
2. **Page inputs.** `list_artifacts(type: "landing_page")` for site copy on this page ("Site copy: <path>") and earlier briefs ("Page brief: <path>"). `list_artifacts(type: "other")` for the site architecture, the brand guidelines ("Brand guidelines") and the asset inventory ("Asset library"). `list_content(content_type: "landing_page")` for the page's current text.
3. **Audience evidence.** `list_research_entries` and `list_quotes` for the audience, for the visitor's question and the doubts the page must settle.
4. **Memory.** `recall(query: "page brief", scope: "me")` and `recall(query: "page brief", scope: "workspace")` when the memory tools exist. A designer's preferred format ("Figma comments, not a doc") is a good thing to remember.
5. **Rubric.** `get_rubric(output_type: "page-brief", audience)`. When there is none, offer the shipped one in `references/page-brief-rubric.md`.
6. **Questions.** Ask only what Quiver didn't answer: the page and its job when the site architecture does not say, the designer's format, and engineering constraints (framework, component library, performance budget) that only the person knows. Confirm what Quiver settles: "The site architecture says /pricing is for choosing a plan, and the site copy is saved, score 8.2. Briefing from those?"

## Method

Load `references/method.md` for the section format, the state list and the tracking format.

1. **Fix the page's purpose.** One job, one primary call to action, one success measure the analytics tool can count, the audience, where visitors arrive from and the question in their head. Add the one thing the visitor must believe by the end. If the page has two jobs, say so and ask the person whether to split the brief.
2. **Lay out the content hierarchy.** Sections in order. Each section has a purpose, what the visitor must understand by its end, a priority (must, should, could) and the component it implies (hero, feature grid, code tabs, comparison table, pricing table, FAQ, closing call to action). Start from the site copy's sections when it exists; otherwise from the messaging pillars, and mark the hierarchy "proposed".
3. **Record the copy status per section.** `final` (the site copy artifact is approved and linked), `working` (written, not approved) or `missing`. Put the hero copy in the brief verbatim and link the rest. Never write final copy inside the brief, and never present working copy as final.
4. **List the assets.** For each section the assets it needs: logo, screenshot, diagram, code sample, illustration, video, icon, customer logo. For each, the specification (type, dimensions or ratio, format), the source, an owner and a status: `exists` (it is in the asset inventory or the person said so, with a link), `needs update` or `needs making`. If no inventory exists, every status reads `unverified` and the brief says so. Customer logos need a recorded permission; mark `permission unknown` when there is none.
5. **List the states and variants** that apply to this page only: default, loading, empty, error, long text, narrow and wide viewports, dark mode, no JavaScript, signed in and signed out, code block overflow, copy-button feedback. Each has the expected behavior in one sentence. States that do not apply are not listed.
6. **Describe interactions.** Tabs, copy buttons, expanding rows, interactive demos, form behavior. For each, the keyboard and focus behavior and the reduced-motion behavior. Interaction ideas that the person did not ask for are listed as questions, not requirements.
7. **State the constraints.** Brand (link to the guidelines and quote the visual rules that apply, including their status), accessibility (a proposal of WCAG 2.2 AA unless the person states a different target; flagged "confirm"), performance (only the budget the person gives; otherwise `not provided`), structure (one H1, heading order), and engineering limits the person names.
8. **Define the tracking.** Event names and properties that let analytics count the success measure and the main secondary actions. Names follow the workspace's existing naming if known; otherwise propose and say so.
9. **Add references and anti-references.** Pages the person names, with what to take and what to avoid. Do not choose competitor pages without saying why.
10. **List questions for design.** Real open points: what the designer decides, and what is still needed from the writer.
11. **Draft to the template**, score against the rubric, route by conventions section 6.

## Output

- **Deliverable.** Follows `references/page-brief-template.md`, every section in order and within its word range. Match the specificity of `references/example-sidewise.md`, not its channel mix, lengths or numbers.
- **Becomes.** One artifact: `save_artifact(type: "landing_page", title: "Page brief: <page path> <YYYY-MM-DD>", skill_used: "artemis:page-brief", tags: ["artemis", "page-brief", "<audience slug>"])`. A same-day rerun for the same page and audience calls `update_artifact`.
- **Tasks.** `create_task` for each asset marked `needs making` or `needs update` and for each section with `missing` copy, with the owner and a concrete request.
- **Score.** Against the rubric, routed by conventions section 6.
- **Ends with.** One `yes_no` decision: "Approve this brief for `<page>` as ready to hand to design?", with the score, the biggest reason and the evidence link. `action: { "skill": "page-brief", "params": { "step": "approve", "artifact_id": <id> } }`. On a yes, the `decisions` skill or the agent calls `update_artifact_status` to the workspace's approved status and `complete_decision(id, <artifact url>)`. The skill does not contact the designer; the person shares the brief.

## Pitfalls

- A brief that is the copy deck with section names added. The designer needs hierarchy, states and constraints too.
- Marking an asset `exists` because it seems likely. Verify against the inventory or the person.
- Writing copy in the brief that nobody approved.
- Listing every state for every page. Only the ones that apply.
- Inventing a performance budget or a color. Both come from the person or the brand guidelines.
- Interaction requirements the person never asked for.
- No success measure, so nobody can say whether the page worked.

## Related

- `artemis:site-copy`: the copy the brief links to, section by section.
- `artemis:site-architecture`: the page's place and job.
- `artemis:brand-guidelines`: the visual rules the constraints quote.
- `artemis:asset-library`: verifies which assets exist and which are stale.
- `artemis:cro`: when the brief is for a page being redesigned for conversion.
- `artemis:analytics`: the events the tracking section defines.
