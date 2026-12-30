# Quiver — Agent Instructions

This file is read automatically by AI coding agents (Cursor, Polyscope, Codex, etc.).
Claude Code users: see CLAUDE.md — same content, same rules.

# Quiver — Claude Code Instructions

> Sync Notice: `CLAUDE.md` and `AGENTS.md` must remain in sync. Any rule change in one must be mirrored in the other.

This file is read automatically by Claude Code at the start of every session. It contains persistent rules that apply to all work in this repo — initial build, bug fixes, feature additions, and everything after.

For the full product specification, read `SPEC.md`.

---

## What this project is

Quiver is an open source, self-hosted developer marketing system for technical founders and developer-tool teams. It is a context machine: every AI session starts with a complete, structured understanding of the team's product positioning, ICP, competitive landscape, past campaigns, and what has worked. The system compounds — every result logged makes the next session smarter.

This is open source (MIT). Write code as if other teams will read, fork, and deploy it.

---

## Tech stack — final, do not deviate

| Layer | Decision |
|---|---|
| Framework | Next.js 14, App Router |
| Styling | Tailwind CSS |
| Components | shadcn/ui |
| Database | Supabase (Postgres) |
| ORM | Prisma |
| Auth | Supabase Auth |
| AI | Anthropic SDK (`@anthropic-ai/sdk`) — `claude-sonnet-4-20250514` |
| Skills | The Artemis catalog (`built-for-devs/artemis`) vendored in `/skills` at one pinned commit; see "Skill sources" |
| Deployment | Vercel, Netlify, Railway and Docker, all supported (`docs/self-hosting.md`) |
| Language | TypeScript strict mode throughout |

Do not introduce additional dependencies without a clear reason. If a new library is needed, use the most widely adopted option and leave a comment explaining why it was added.

---

## Skill sources

`/skills` is a vendored copy of the Artemis catalog, [`built-for-devs/artemis`](https://github.com/built-for-devs/artemis), at ONE commit recorded in `skills/PINNED_VERSION` (one line, the bare 40-character sha). Nothing is fetched at runtime; the directory ships with the deploy and is read by `lib/ai/skills.ts`, `lib/skills/builtin.ts` and the MCP skill tools.

- **One script writes it:** `node scripts/vendor-artemis.mjs [sha|ref] [--dry-run] [--bootstrap]` (default `main`) fetches that commit, builds the new `/skills` beside the old one, swaps it in and writes the pin. It refuses a sha unless artemis `main` (`ARTEMIS_RELEASES_REF`) has a `releases/<sha>.json` that passes the checks of `artemis verify <sha>` (`scripts/release-gate.mjs`). `--bootstrap` skips that check with a warning and writes `skills/BOOTSTRAP_PIN` saying the pin has no release record. While `skills/BOOTSTRAP_PIN` exists, the pin in `skills/PINNED_VERSION` is a bootstrap pin. Never edit a file under `/skills` by hand: a change to a skill is a change in the artemis repo and a re-pin here.
- **Layout:** `skills/<skill>/` is each directory of artemis `skills/` (`SKILL.md`, `references/` with the `<deliverable>-template.md`, `<deliverable>-rubric.md` and `example-<name>.md`; `evals/` is left out), including `conventions` (loaded above every skill over MCP, not offered on its own) and `_template`; `skills/_adapters/<adapter>/` is each directory of artemis `adapters/`; the catalog's licence files come with it.
- The script prints which skill names left and arrived. `__tests__/skills-sources.test.ts` fails if a name the session loader maps is not in the catalog, so a rename is never silent: update the map below in the same PR and say so in its body.

## Skill names — authoritative list

The catalog's directories ARE the list: only use a name that exists under `/skills` (and `skills/_adapters` for adapters). `GET /api/settings/skills` and Settings → Skills show it.

- `vbf-messaging` and `product-marketing-context` do not exist. Use `product-marketing`.
- The signup and onboarding CRO skills are `signup-cro` and `onboarding-cro`. There is no `signup`, and `onboarding` is Artemis workspace setup, not a CRO skill.

### Correct skill-to-mode mapping

| Mode | Skills to load |
|---|---|
| `strategy` | `product-marketing`, `marketing-psychology`, `marketing-ideas`, `launch`, `competitors`, `co-marketing` |
| `create` | Determined by artifact type — see mapping in `lib/ai/skills.ts` |
| `feedback` | `customer-research` |
| `analyze` | `analytics`, `ab-testing` |
| `optimize` | `cro`, `copy-editing`, `ab-testing`, `signup-cro`, `onboarding-cro` |

Changing this mapping is an approval gate; `__tests__/skills-sources.test.ts` pins it.

The catalog's skills are written for an agent with Quiver's MCP tools. In-app sessions call the model with no tools, so `assembleSystemPrompt` puts `SKILL_SESSION_NOTE` above the skills: no tool calls, produce the deliverable in the reply, end with the question where a skill would raise a decision.

---

## Code quality standards

- TypeScript strict mode. No `any`. No `// @ts-ignore`.
- Every `lib/ai/` file opens with a comment block: what it does, what it reads from, what it produces, important edge cases.
- Every API route has explicit error handling. Never return a 500 with no body.
- Prisma for all database access. No raw SQL except in documented edge cases.
- Every table has row-level security enabled, with no policies (`0009a_row_level_security`). A migration that creates a table enables it in the same migration; `__tests__/row-level-security.test.ts` fails otherwise. Never add `FORCE ROW LEVEL SECURITY`: the app connects as the table owner.
- Token-streaming routes use `ReadableStream`; polling is acceptable for async background processing states (for example research post-processing).
- shadcn components for all UI primitives. No custom button/input/dialog components.
- Server components by default. `'use client'` only where interactivity requires it.
- Numbers displayed to users go through `toFixed()` or `Intl.NumberFormat`.
- Dates displayed using `Intl.DateTimeFormat` with explicit locale.
- Empty states on every list and library view.
- Loading states on every async action.

---

## Approval gates

Pause and wait for explicit user approval before:

1. Any change to the Prisma schema after the initial migration
2. Any change to the system prompt assembly logic in `lib/ai/session.ts`
3. Any change to the skill-to-mode mapping in `lib/ai/skills.ts`

Do not pause for: UI components, API routes, lib utilities, types, bug fixes, dependency installs from the approved stack.

---

## Architectural decisions

### Core architecture

- Single workspace per deployment. One deployed instance = one product team. No multi-tenancy.
- Skills are static files loaded from `/skills` (the vendored Artemis catalog) at session start (`fs.readFileSync`), not fetched at runtime. There is no in-app update action: the catalog changes only with a new pin.
- AI sessions stream using `anthropic.messages.stream()` and detect `[ARTIFACT READY — type: {type} | suggested title: {title}]` mid-stream to trigger artifact save UX.
- Onboarding gates the app: if no active `context_version` exists, routes redirect to `/setup`.
- `Unassigned` is the default campaign; sessions/artifacts can attach there when no explicit campaign is chosen.

### Content layer decisions

- `ContentPiece` is the top-level content object (body, status, contentType, SEO/OG metadata, campaign/context/artifact links, repurposing parent/child links).
- Public content API is published-only:
  - `GET /api/public/content` (paginated list)
  - `GET /api/public/content/[slug]` (single piece)
- Public content endpoints are rate-limited to 60 requests/minute per IP via `publicContentLimiter` (`lib/rate-limit.ts`). This limiter is in-memory per instance.
- Performance history is modeled as time-series snapshots in `ContentMetricSnapshot` (`snapshotDate` + metrics), not denormalized aggregate fields on `ContentPiece`.
- Markdown rendering in content detail UI uses `marked` and then sanitizes HTML with `DOMPurify` before rendering.

### Research layer decisions

- Research ingestion is asynchronous: `POST /api/research` creates `ResearchEntry`, returns immediately (`processing: true`), then schedules AI analysis via `waitUntil(processResearchEntry(...))`.
- `lib/ai/research.ts` is intentionally Next.js-independent (no Next imports) so it can be shared across app/MCP contexts.
- Research AI output updates the entry (`summary`, `themes`, `sentiment`, `hypothesisSignals`), extracts `ResearchQuote` rows, and can create proposal logs.
- Featured quotes (`ResearchQuote.isFeatured = true`) are injected into session prompts for `strategy` and `create` as `<customer_quotes>` context.

### MCP design decisions

- Quiver supports two MCP transports:
  - Local stdio server (`mcp/index.ts`) for desktop/local clients.
  - Remote HTTP endpoint (`/api/mcp`) using Streamable HTTP transport for connector-based clients.
- MCP HTTP auth uses the `MCP_AUTH_SECRET` bearer token; if unset, the endpoint refuses every full-access request outside local development.
- `MCP_READONLY_SECRET` is an optional second bearer token with the `readonly` role: only the tools in the explicit allowlist `mcp/lib/read-only-tools.ts` are registered, and any other `tools/call` is refused with 403. It works whether or not `MCP_AUTH_SECRET` is set. A new `get_*` or `list_*` tool must be added there (a test enforces it) and must not write.
- Context update safety model:
  - `propose_context_update` creates a pending proposal log for human review.
  - `apply_context_update` applies immediately by calling `applyContextUpdates()` in `lib/db/context.ts`, which creates a new context version.
- MCP proposal approval path (`action_proposal`) can also apply approved updates through `applyContextUpdates()`.
- MCP writes identify actor as `recordedBy: 'mcp'` where applicable (for example context proposal logs and direct context update actions).

### Rubric and score decisions

- A rubric is an artifact of type `rubric` whose content is the rubric JSON (`lib/artifacts/rubric.ts`). Every artifact write, MCP and REST, goes through `checkArtifactContent()`: a rubric body must parse and is stored normalized; any other type passes through.
- `get_rubric` selects by output type: the audience-specific rubric, then one with no audience, then any other; the newest wins a tie. Archived rubrics are never selected.
- A rubric score lives on `Artifact.score` (`lib/artifacts/score.ts`). `update_artifact` with only `score` writes it in place; with new content, the score belongs to the new version.

### Decision layer decisions

- Rules are in `lib/decisions/rules.ts` and keys in `lib/decisions/idempotency.ts`; `lib/db/decisions.ts` is the only writer of `decisions`, and `lib/decisions/service.ts` is the only sequence callers use. MCP tools map arguments onto the service and never re-validate.
- A derived key is `auto:<hash>`; a caller's key may not start with `auto:` or contain `#` (`callerKeyError`), whoever the caller. A derived key dedupes against open decisions only, and a new decision in the same family is stored as `<key>#<n>`.
- The pending cap (`PENDING_DECISION_CAP`, 200) is counted under the advisory lock in `lib/db/workspace-lock.ts`, so two creates at the cap cannot both pass. `raiseSystemDecision` skips the cap and is for server code only; nothing read from tool input can set it.
- **Trust boundary:** `answer_decision` answers for the person. Whoever holds `MCP_AUTH_SECRET` (the full key, or the stdio server's database connection) can answer any decision, so a decision is a review step only when the agent that raises it does not hold that key. Give an unattended agent a key that cannot answer, or keep a person in the loop, when a decision must be a real approval.
- A decision's `score` is out of 10 (rubric total / max * 10), as the rubrics and the Artemis conventions put it.
- `lib/db/workspace-lock.ts` is the documented raw SQL edge case: `pg_advisory_xact_lock(hashtext(name))` inside a Prisma interactive transaction.

### Workspace settings decisions

- `workspace_settings` is a key/value table (`lib/db/workspace-settings.ts`) for workspace-wide settings MCP tools change at runtime. Each key has ONE writer module that owns its shape: `integrations` is written only by `lib/db/integrations.ts`.
- A read-modify-write of a key runs under `withWorkspaceLock(LOCK_NAMES.settings, …)` with the transaction client passed to `readSetting`/`writeSetting`.
- The integrations config never holds credentials: `validateIntegration` refuses a mapping that looks like a key or token, and reserved object names (`__proto__`, `constructor`, …) are refused on write and skipped on read.

### Run state decisions

- `lib/agent/run-rules.ts` decides a start (pure); `lib/db/agent-runs.ts` is the only writer of `agent_runs` and `agent_jobs`. Every start runs under `withWorkspaceLock(LOCK_NAMES.runs, …)`.
- Only `host: "runner"` takes a job's lock and can be refused (`hostTakesLock`). `claude-app` and `scheduled` runs hold no lock, never block a runner run, and never count as its "already ran today".
- The lock-expired decision is raised by `startRun` itself as a system decision (exempt from the pending cap), after the lock's transaction commits; a failure to raise it never fails the start.

### Artemis skill tool decisions

- `lib/skills/catalog.ts` indexes the vendored catalog once per process; `lib/skills/skill-payload.ts` builds the `list_skills` rows and the `get_skill` payload and is pure; `mcp/tools/skills.ts` wires the tools, one prompt per skill and the `artemis://` resources.
- The conventions text goes above every skill body, every time. The workspace's rubric artifact for the output type wins over the shipped rubric file.
- `quiver_tools` is the skill's `artemis-quiver-tools` metadata when present, else every Quiver tool named in SKILL.md in backticks or as a call; the list is filtered to the tools the caller's role can call (`canCallTool`). `quiverToolNames()` in `mcp/lib/register-tools.ts` records every tool name on a stub.
- A prompt's `audience` is checked to be a slug before it is put into the prompt text.
- Save-time rules for skill deliverables live in code, not only in the skill text: shape (`lib/skills/shape.ts`), score lines (`lib/skills/score-routing.ts`), the deliverable and its lines (`lib/skills/save-checks.ts`), known output types (`lib/skills/output-types.ts`), and their handler half (`mcp/lib/skill-save.ts`). Score decisions are keyed `score:<artifact id>:<outcome>` by the server (`serverKey`), carry the score out of 10, and are raised for a score recorded by `save_artifact` or `update_artifact` alike. A rescore closes the artifact's earlier pending score decisions in the same transaction as the new one, under the decisions lock (`createDecision`'s `supersede`): close, then the cap, then the raise, so at exactly the cap a rescore swaps old for new, and a failed raise rolls the close back.
- MCP never publishes content: `save_content` and `update_content` refuse `approved` and `published` (`MCP_CONTENT_STATUSES`); a person publishes in the app.
- Installed skills are served by the same tools (`lib/skills/installed.ts`). A shipped skill or adapter wins a name collision on every surface (`loadSkills`, `list_skills`/`get_skill`, `/api/skills`); an installed rubric never stands in for a catalog output type's rubric. Install limits and fetch timeouts are `INSTALL_LIMITS` in `lib/skills/github-fetch.ts`; every install is pinned to a commit sha (`installed_skills.githubSha`), and an installed payload carries `source: "installed"` and `INSTALLED_SKILL_NOTICE`.
- **Every supported host must keep working: Vercel, Netlify, Railway and Docker.** A scheduled job is a route under `app/api/cron/<job>` that returns `cronAuthFailure(request, '<job>')` (`lib/cron-auth.ts`) when it is non-null, before doing anything, and exports `dynamic = 'force-dynamic'` (built without the secret, Next would otherwise prerender the error answer). Add it to `vercel.json`, `CRON_JOBS` in `scripts/cron-trigger.mjs` (used by `quiver cron <job>` on Railway and Docker) and a `netlify/functions/<job>.mjs` scheduled function with the same literal schedule; `__tests__/cron-trigger.test.ts` fails if they drift. `/api/cron` and `/api/health` are public routes. The client address comes from `lib/net/client-ip.ts`, which trusts a platform header only on that platform. Background work goes through `waitUntil` (`lib/wait-until.ts`). The Docker image builds with `NEXT_OUTPUT=standalone`; nothing else may set `output`.
- `/.well-known` is a public route (`PUBLIC_ROUTES`): `/.well-known/ai-catalog.json` (`lib/mcp/ai-catalog.ts`) lists this deployment's MCP endpoint for agent discovery and must never carry a secret.
- `get_skill` of a skill opens a run through `startRun` (`startedBy: 'mcp'`); a refused runner run is returned in the payload, never as a tool error. The read-only key opens no run, so `get_skill` stays a read for it. `artifacts.runId` and `content_pieces.runId` are loose references to `agent_runs.id`, checked by `mcp/lib/run-id.ts` before the write.

### MCP door limit decisions

- `registerAllTools` wraps the server with `enforceDoorLimits` (`lib/mcp/door-limits.ts`) before any group registers, so every tool, prompt and resource handler passes the caps first; the per-minute door and `get_skill_per_day` count per key (`key:full`, `key:readonly`). The caps are guardrails, not a security boundary. Prompts and resource reads are wrapped too but count only toward the per-minute cap: they are reads, so the daily doors do not apply.
- `app/api/mcp/route.ts` reads the body once through `readCappedBody` (`lib/mcp/http-guard.ts`, `MAX_MCP_REQUEST_BYTES`), parses it once and passes `parsedBody` to the transport; failed authentication is throttled per client after the token check, so a valid token is never throttled; the client is `request.ip`, or X-Forwarded-For only when `MCP_TRUST_PROXY_HEADERS=true`.
- `lib/db/workspace-settings.ts` key `doorLimits` is written only by `setDoorLimits`. Counters are in-memory per process (`lib/mcp/door-counter.ts`), like `publicContentLimiter`.
- A new tool that takes a long body with no cap of its own belongs in `TOOL_ARGUMENT_BYTE_OVERRIDES`; a new bookkeeping tool that must work at the write cap belongs in `WRITE_DOOR_EXEMPT_TOOLS`.

### Dark mode decisions

- Tailwind dark mode is class-based (`darkMode: ['class']`).
- Theme preference persists in `localStorage` under `quiver-theme`.
- `ThemeToggle` toggles the `dark` class on `<html>` and writes `'dark' | 'light'` to localStorage.
- `app/layout.tsx` includes an inline pre-hydration script that applies the `dark` class before React hydration to prevent theme flash.

## MCP server quick reference

- Tool groups registered in both stdio and HTTP MCP servers: context, campaign, artifact, session, performance, workspace, research, content, rubric, decision, integrations, run state, Artemis skills, door limits. Both servers register them through `registerAllTools` in `mcp/lib/register-tools.ts`; add a new group there, not in either entrypoint.
- Stdio entrypoint: `mcp/index.ts`.
- HTTP entrypoint: `app/api/mcp/route.ts`.
- Build and configuration: see [Local stdio server](README.md#local-stdio-server).

---

## GitHub issues

Work is tracked in GitHub issues at `github.com/built-for-devs/quiver/issues`. Reference an issue number in a commit when one applies. There is no numbered backlog to work through — the original one is closed.
