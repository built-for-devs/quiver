---
name: onboarding
description: "When the person is setting up Artemis for a Quiver workspace: connecting Quiver, drafting context from the website, defining audiences, writing the voice and the first rubrics, filling the integrations config, offering Treg for paid data, and turning on decision notifications. Also use when they say \"set up artemis\", \"connect quiver\", \"get me started\", \"the quiver tools are missing\", \"no active context version found\", or \"which tools do I connect\". For writing one rubric on its own, see rubric. For one context change, see context-proposal."
metadata:
  artemis-inputs: "website URL (optional)"
  artemis-reads: "positioning, audience, voice"
  artemis-pulls: "rubrics, proposals"
  artemis-writes: "context-proposal, artifact, integrations, memory"
  artemis-adapters: "treg (optional), crm (optional), tracker (optional), analytics (optional), search-console (optional), ai-visibility (optional), magister (optional), listening (optional), community (optional), support (optional), email (optional), social (optional), publish (optional), browser (optional), enrichment (optional), meetings (optional), repo (optional)"
  artemis-output-type: "none"
  artemis-public: "false"
  artemis-decision: "none"
---

# Onboarding

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

Onboarding runs on first use and any time the person asks to set up again. It is a conversation. It never shows a file path or a terminal command to a person in Claude chat or Cowork. A person in Claude Code may be given exactly one command: the `claude mcp add` line in step 1. Treat the session as Claude Code when it has a shell tool; otherwise treat it as chat or Cowork.

Every step checks Quiver first and skips what is already done, saying so in one line. A rerun on a set-up workspace is a short pass of confirmations.

## Intake

1. **Connection.** Try `get_context`. Three outcomes: it returns context (connected, context exists); it errors with "No active context version found" (connected, context empty); the Quiver tools are missing or return 401 (not connected, go to step 1 of the method).
2. **Context.** When context exists, read only `positioningStatement`, `productCategory`, `coreProblem`, `icpDefinition`, `audiences` (when present), `brandVoice`, `wordsToUse`, `wordsToAvoid`. Nothing else.
3. **Lists.** `list_proposals(status: "pending")`, so nothing already proposed is proposed twice. `list_artifacts(type: "other")` filtered to the tag `onboarding`, so a setup summary saved earlier the same day is updated, not duplicated. `list_artifacts(type: "rubric")` (or `get_rubric` per output type when that tool exists), so a rubric the workspace already has is never overwritten.
4. **Memory.** `recall(query: "artemis onboarding and setup preferences", scope: "me")` and the same with `scope: "workspace"`, when the memory tools exist.
5. **Rubric.** Onboarding does not score, so it looks up no rubric for itself. It saves other skills' shipped rubrics (step 4).
6. **Questions.** Ask one step at a time, never a list of all questions at once. When the person names what they want from this run ("add rubrics for launch and copywriting and hook up Slack"), do exactly those steps in this run, in method order, and confirm the rest in one line each; never defer a named step to another turn. Questions that are optional to a step (example posts for a rubric) never block it. When Quiver answers a step, confirm in one line: "Context has one audience, platform engineers at Series A companies. Any others?"

## Method

Eight steps. Steps 1 to 4, 7 and 8 are the spec's six onboarding steps; steps 5 and 6 fill the integrations config and offer Treg. Detail for each is in `references/method.md`.

1. **Connect Quiver.**
   - Connected: say "Quiver is connected to <workspace name>." and move on.
   - Not connected, and a `quiver` connector is listed but not signed in (Claude Code users who installed the optional plugin get one): tell them to open it in their Claude connector settings, sign in with their Quiver account, pick the workspace on the consent screen, and come back. Stop the run there; the tools load once they sign in.
   - Not connected, and no `quiver` connector: in chat or Cowork, "Open Settings, then Connectors, then Add custom connector. Name it quiver, paste https://www.quivergtm.dev/api/mcp, sign in, and pick your workspace." In Claude Code, give the one command in `references/method.md`, then say to run `/mcp` and sign in. Stop the run there. The URL is the same for every workspace; the consent screen picks the workspace.
   - Never ask for an API key or paste one into the conversation. Sign-in is OAuth.
2. **Context.** When context is empty, offer two paths and recommend the first: (a) Quiver drafts context from the website itself, from the Context page in Quiver, and the person comes back when it is generated; (b) draft it in this session from the site's pages (home, pricing, docs index, about) when the `browser` adapter or a web fetch is available, then walk through it field by field and submit it with `propose_context_update`. Either way the person approves context in Quiver; onboarding never applies it. When context exists, show the positioning line and the category and ask "Still right?" Corrections become proposals, with the person's words as the rationale.
3. **Audiences.** Ask which groups of developers or buyers they market to. For each, capture slug, name, who they are, what they are measured on, what they fear, the words they use. Propose them as the `audiences` map with `propose_context_update` (op `add`). When Quiver refuses the `audiences` field, propose the single main audience as `icpDefinition` (sub-keys `definition`, `decisionMaker`, `primaryUseCase`, `jobsToBeDone`) and say the workspace has one audience slot. Judgment: three audiences is a normal maximum; past five, ask which ones get their own messaging, and keep the rest as notes in the nearest audience.
4. **Voice and first rubrics.**
   - Ask for three posts they love and three they would never publish (links or pasted text; their own or anyone's). From the six, write `brandVoice` (four to six sentences on register, sentence length, stance, what it never does) and up to five `wordsToUse` and five `wordsToAvoid`, each traced to a post. Propose them with `propose_context_update`: `brandVoice` as op `correct` with the full value, the word lists as op `add`. Rationale names the six posts.
   - When the person already named the skills, skip the question. Otherwise ask which skills they expect to run first (offer the four most common for developer tools: `content-strategy`, `copywriting`, `launch`, `cold-email`, and accept any skill folder name). For each, read that skill's shipped rubric in its `references/` folder, add one sure-yes line from the posts they love and one sure-no line from the posts they would never publish when either fits, When the person has not given posts, use the shipped rubric unchanged and say the sure-yes and sure-no lines can be tuned with `/artemis:rubric`; the posts are optional and never hold up the save. When the person named the skills and asked for their rubrics, that request is the yes: save each without a further question. Otherwise show the result, and on their yes save it: `save_artifact(type: "rubric", title: "Rubric: <output_type>", content: <the rubric file with shipped: false>, skill_used: "artemis:onboarding", tags: ["artemis", "rubric", "<output_type>"])`. When Quiver refuses the `rubric` type, save with `type: "other"` and the same title and tags, and say so. Skip any output type that already has a workspace rubric.
5. **Integrations config.** List the connectors the person has on their account and match each to an adapter category from the catalog (crm, tracker, analytics, search-console, ai-visibility, treg, magister, listening, community, support, email, social, publish, browser, enrichment, meetings, repo). For each matched tool, read its fields with the adapter's own read operation, propose the mapping from interface fields to the tool's fields, confirm it with the person in one table, and write it with `set_integrations`. Then ask the settings only a person sets, one at a time, and store each as a string in that category's `fields` (details in `references/method.md`):
   - **CRM auto-sync**, when a `crm` tool is mapped: "Writing to your CRM can start its automations, and those can email people. Should routine CRM syncs write without asking you each time? The first sync and any large change always ask." Yes stores `auto_sync: "true"`; no, or no answer, stores nothing, and every sync ends in a decision.
   - **AI visibility cap**, when the workspace will run `ai-visibility` on its own model keys or Magister: "Up to how many dollars may one AI visibility run spend without asking you?" Stores `cap_usd_per_run` (e.g. `"2.00"`) in the `ai-visibility` entry. No answer stores nothing, and every paid run asks first.
   - **Dev Trace**, when the person works in Claude Code or runs artemis-agent (Dev Trace needs a shell): ask, one at a time, where the Dev Trace checkout lives on that host (or whether to clone it pinned, as the adapter's "Install, pinned" step shows), which paid layers to allow (`hunter`, `tabstack`, `sixtyfour`; none is a fine answer), and, when any paid layer is allowed, "Up to how many dollars may one enrichment run spend on paid layers without asking you?" Store them with `set_integrations(category: "enrichment", tool: "dev-trace", fields: { "checkout": "<path>", "paid_layers": "<layers>", "cap_usd_per_run": "<amount>" })`, with only the keys the person answered. SixtyFour stays a decision per lookup whatever the cap. The free layers run without any of this.
   Categories with no tool get one line naming which skills need them. A tool with no shipped adapter gets one line: "No adapter for <tool>; a technical teammate can write one from the adapter template, or connect a supported tool."
6. **Treg.** When Treg is not connected, explain in two sentences that it is one account in front of the paid data providers (SERP, keyword volume and difficulty, backlinks, Google AI Overviews and AI Mode, social follower data, enrichment, scraping, web monitoring), billed as Treg credits or the team's own provider keys. Show the table of skills it unlocks from `references/method.md`. Offer it; on yes, the connector URL is `https://treg.to/mcp/`, added the same way as Quiver in step 1. On no, say that every skill runs on its base path and names what Treg would add. Never push twice. When Treg is connected, ask: "Up to how many dollars may one Treg-backed run (an AI visibility run, for example) spend without asking you?" and store it with `set_integrations(category: "treg", tool: "treg", fields: { "cap_usd_per_run": "<amount>" })`. No answer stores nothing, and every paid run asks first.
7. **Notifications.** When the person already asked for Slack or email, skip the question. Otherwise ask whether they want Slack or email when new decisions arrive. The setting is a webhook URL on the workspace, set in Quiver's workspace settings under decision notifications. Tell them where it is and what to paste (a Slack incoming webhook URL, or the email address their tool gives them). Record the answer in the setup summary.
8. **The agent.** Two sentences: the Artemis agent runs the same skills on a schedule or on deploy events and carries out decisions answered on Quiver's Decisions page; it lives at https://github.com/built-for-devs/artemis-agent and a technical teammate sets it up. Do not walk through it.

Working preferences the person states during onboarding ("keep it short", "ask me one thing at a time") go to `remember(fact, scope: "me", source: "artemis:onboarding")`. Anything about the product, the market or an audience goes to a proposal, never to memory. When the person states such a change at any point ("our buyers are really SREs now"), call `propose_context_update` in the same turn, with the complete proposed value for the field (for example the `audiences` entry or `icpDefinition`) and the person's words as the rationale, before moving on to the next step. Never hold it for the end of onboarding or for another step.

## Output

- **Deliverable.** A setup summary following `references/setup-summary-template.md`, every section in order and within its word range. Match the specificity of `references/example-ferrowire.md`, not its tools, audiences or counts.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Artemis setup: <workspace> <YYYY-MM-DD>", content: <summary>, skill_used: "artemis:onboarding", tags: ["artemis", "onboarding"])`. Every run saves or updates it, including a rerun that only adds rubrics or notifications. When intake step 3 found a setup summary saved the same day, call `update_artifact` on that artifact id with the new content; never save a second one. Plus the context proposals from steps 2 to 4, the rubric artifacts from step 4 and the integrations config from step 5.
- **Score.** None. Onboarding does not score; `artemis-output-type` is `none`.
- **Ends with.** No decision. The run ends with the artifact link, the count of proposals waiting on the Context page in Quiver with the line "Approve them in Quiver to make them the workspace's context.", the coverage line, and one suggested first command (`/artemis:brief`).

## Pitfalls

- Showing a file path, a config file or a terminal command to a chat or Cowork user. The only command ever shown is the `claude mcp add` line, and only in Claude Code.
- Deferring a context change the person stated, or a step the person asked for, to another turn.
- Applying context. Onboarding proposes; the person approves in Quiver. Never call `apply_context_update` or `action_proposal`.
- Writing a rubric from scratch. The first rubrics are the shipped ones, edited with lines traced to the person's six posts.
- Overwriting a workspace rubric or re-proposing a pending proposal on a rerun.
- Storing the product, the audience or the voice in memory.
- Asking for an API key. Every connector here signs in with OAuth.
- Mapping integrations fields by guess. Read the tool's fields, propose, confirm, then write.
- Setting `auto_sync` or a `cap_usd_per_run` the person did not state. Silence means no auto-sync and no cap.

## Related

- `artemis:rubric`: write or edit one rubric with a full interview.
- `artemis:context-proposal`: propose one context change after onboarding.
- `artemis:brief`: the session start once setup is done.
- `artemis:memory`: review or remove what Artemis remembers about how you work.
- `artemis:context-health`: check the drafted context for contradictions once approved.
