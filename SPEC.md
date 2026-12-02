# Quiver - Product Specification

**Version:** 1.1  
**License:** MIT  
**Repo:** github.com/built-for-devs/quiver  
**Deploy target:** Vercel  
**April 2026**

---

## What is Quiver?

Quiver is an open source, self-hosted developer marketing system for technical founders and developer-tool teams.

It is not generic chat. It is a context machine: every session starts with structured product context plus what has and has not worked so far. Output quality improves as teams log more performance, research, and published content.

Each deployment is a single workspace for one team. Teams own their own database, keys, and infrastructure.

> Core principle: grounding is the product. Context and feedback loops are the differentiator.

---

## What Quiver is not

- Not a multi-tenant SaaS
- Not a CRM replacement
- Not an email sending platform
- Not an API-first data warehouse

---

## Architecture overview

Quiver currently operates as seven connected layers:

| Layer | What it does |
|---|---|
| Context | Versioned product marketing context (`context_versions`) used in every session |
| Sessions | Five explicit AI session modes with skill loading and prompt assembly |
| Artifacts | Versioned output library with status workflow and campaign links |
| Performance | Metric + qualitative logs with proposal workflow and close-the-loop queue |
| Content | Markdown content store with SEO/OG metadata, distribution tracking, and metric snapshots |
| Research | Research entries + extracted quote library with async AI processing |
| MCP | Tool surface for external MCP clients (stdio server + HTTP endpoint) |

---

## Tech stack

| Layer | Decision |
|---|---|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS |
| Components | shadcn/ui |
| Database | Supabase (Postgres) |
| ORM | Prisma |
| Auth | Supabase Auth |
| AI | Anthropic SDK (`claude-sonnet-4-20250514`) |
| Skills | The Artemis catalog vendored in `/skills`, pinned in `skills/PINNED_VERSION` |
| MCP | `mcp/` stdio server + `/api/mcp` Streamable HTTP endpoint |
| Deployment | Vercel |
| Language | TypeScript strict mode |

---

## Database schema

### `context_versions`
Versioned product marketing context. Exactly one active row.

| Column | Type | Description |
|---|---|---|
| id | uuid PK | Auto-generated |
| version | int | Incrementing version number |
| isActive | bool | Active context marker |
| positioningStatement | text | Positioning statement |
| icpDefinition | jsonb | ICP structure |
| messagingPillars | jsonb | Messaging framework |
| competitiveLandscape | jsonb | Competitor notes |
| customerLanguage | jsonb | VoC language store |
| proofPoints | jsonb | Claims and proof |
| activeHypotheses | jsonb | Hypothesis list |
| brandVoice | text | Voice guidance |
| wordsToUse | text[] | Preferred vocabulary |
| wordsToAvoid | text[] | Banned vocabulary |
| updatedBy | text | Actor |
| updateSource | text | `manual` / `ai_proposed` / etc |
| changeSummary | text | Reason for new version |
| createdAt | timestamptz | Auto-set |

### `campaigns`
Top-level initiative container.

| Column | Type | Description |
|---|---|---|
| id | uuid PK | Auto-generated |
| name | text | Campaign name |
| description | text | Optional description |
| goal | text | Target outcome |
| channels | text[] | Planned channels |
| status | text | `planning` / `active` / `paused` / `complete` / `archived` |
| priority | text | `high` / `medium` / `low` |
| startDate | timestamptz | Optional |
| endDate | timestamptz | Optional |
| ownerId | text | Optional owner |
| contextVersionId | uuid FK | Context snapshot when created |
| links | jsonb | Optional label/url pairs |
| createdAt | timestamptz | Auto-set |
| updatedAt | timestamptz | Auto-updated |

**Relations now include:** `sessions`, `artifacts`, `performanceLogs`, `researchEntries`, `contentPieces`.

### `sessions`
Saved AI conversations.

| Column | Type | Description |
|---|---|---|
| id | uuid PK | Auto-generated |
| title | text | User-editable title |
| mode | text | `strategy` / `create` / `feedback` / `analyze` / `optimize` |
| skillsLoaded | text[] | Loaded skill names |
| messages | jsonb | Full conversation history |
| campaignId | uuid FK | Optional campaign |
| contextVersionId | uuid FK | Context used |
| createdBy | text | Actor |
| createdAt | timestamptz | Auto-set |
| updatedAt | timestamptz | Auto-updated |
| isArchived | bool | Soft archive |

### `artifacts`
Saved generated work with version chain.

| Column | Type | Description |
|---|---|---|
| id | uuid PK | Auto-generated |
| title | text | Artifact title |
| type | text | Artifact type |
| content | text | Artifact body |
| status | text | `draft` / `review` / `approved` / `live` / `archived` |
| skillUsed | text | Optional skill label |
| campaignId | uuid FK | Required campaign |
| sessionId | uuid FK | Source session |
| contextVersionId | uuid FK | Context snapshot |
| version | int | Version number |
| parentArtifactId | uuid FK | Parent artifact version |
| tags | text[] | Optional tags |
| createdBy | text | Actor |
| createdAt | timestamptz | Auto-set |
| updatedAt | timestamptz | Auto-updated |

### `performance_logs`
Performance + proposal records.

| Column | Type | Description |
|---|---|---|
| id | uuid PK | Auto-generated |
| artifactId | uuid FK | Optional artifact |
| campaignId | uuid FK | Required campaign |
| logType | text | `artifact` / `campaign` / `context_proposal` / etc |
| metrics | jsonb | Metric payload |
| qualitativeNotes | text | Notes |
| whatWorked | text | Synthesis summary |
| whatDidnt | text | Synthesis summary |
| proposedContextUpdates | jsonb | Proposed context edits |
| contextUpdateStatus | text | `pending` / `approved` / `rejected` / `na` |
| recordedBy | uuid FK | Team member (or `mcp` for MCP-initiated writes) |
| recordedAt | timestamptz | Auto-set |
| periodStart | timestamptz | Optional |
| periodEnd | timestamptz | Optional |

### `research_entries` (Issue #47)
Raw customer research records.

| Column | Type | Description |
|---|---|---|
| id | uuid PK | Auto-generated |
| title | text | Entry title |
| sourceType | text | call/interview/survey/review/forum/support_ticket/social/common_room/other |
| contactName | text | Optional |
| contactCompany | text | Optional |
| contactSegment | text | Optional |
| contactStage | text | Optional lifecycle stage |
| researchDate | timestamptz | Optional source date |
| rawNotes | text | Raw notes/transcript |
| summary | text | AI summary |
| themes | text[] | AI themes |
| sentiment | text | AI sentiment |
| productSignal | bool | Product issue flag |
| productNote | text | Product signal notes |
| hypothesisSignals | jsonb | Signal map vs active hypotheses |
| campaignId | uuid FK | Optional campaign |
| createdBy | text | Actor |
| createdAt | timestamptz | Auto-set |
| updatedAt | timestamptz | Auto-updated |

### `research_quotes` (Issue #47)
Extracted Voice of Customer quotes.

| Column | Type | Description |
|---|---|---|
| id | uuid PK | Auto-generated |
| researchEntryId | uuid FK | Parent entry |
| quote | text | Verbatim quote |
| context | text | Optional surrounding context |
| theme | text | Optional theme |
| segment | text | Optional segment |
| isFeatured | bool | Featured quote flag for prompt injection |
| createdAt | timestamptz | Auto-set |

### `content_pieces` (Issue #49)
Top-level content object (not an artifact subtype).

| Column | Type | Description |
|---|---|---|
| id | uuid PK | Auto-generated |
| title | text | Content title |
| slug | text unique | Public slug |
| contentType | text | blog_post/case_study/landing_page/changelog/newsletter/social_thread/video_script/doc/other |
| status | text | `draft` / `review` / `approved` / `published` / `archived` |
| body | text | Markdown body |
| excerpt | text | Optional excerpt |
| metaTitle | text | SEO title |
| metaDescription | text | SEO description |
| targetKeyword | text | Primary keyword |
| secondaryKeywords | text[] | Secondary keywords |
| canonicalUrl | text | Canonical URL |
| ogTitle | text | OG title |
| ogDescription | text | OG description |
| ogImageUrl | text | OG image |
| twitterCardType | text | Twitter card type |
| publishedAt | timestamptz | Publish date |
| campaignId | uuid FK | Optional campaign |
| parentContentId | uuid FK | Repurpose parent |
| artifactId | uuid FK | Optional source artifact |
| contextVersionId | uuid FK | Optional context snapshot |
| createdBy | text | Actor |
| createdAt | timestamptz | Auto-set |
| updatedAt | timestamptz | Auto-updated |

### `content_distributions` (Issue #49)
Publication/distribution records for each channel.

| Column | Type | Description |
|---|---|---|
| id | uuid PK | Auto-generated |
| contentPieceId | uuid FK | Parent content |
| channel | text | website/dev_to/hashnode/medium/newsletter/linkedin/twitter/youtube/other |
| url | text | Channel URL |
| publishedAt | timestamptz | Channel publish date |
| status | text | `planned` / `published` / `archived` |
| notes | text | Optional notes |
| createdAt | timestamptz | Auto-set |

### `content_metric_snapshots` (Issue #49)
Time-series content metrics.

| Column | Type | Description |
|---|---|---|
| id | uuid PK | Auto-generated |
| contentPieceId | uuid FK | Parent content |
| snapshotDate | timestamptz | Snapshot date |
| pageviews | int | Optional metric |
| uniqueVisitors | int | Optional metric |
| avgTimeOnPage | int | Optional metric (seconds) |
| bounceRate | float | Optional metric |
| organicClicks | int | Optional metric |
| impressions | int | Optional metric |
| avgPosition | float | Optional metric |
| ctr | float | Optional metric |
| socialShares | int | Optional metric |
| backlinks | int | Optional metric |
| comments | int | Optional metric |
| signups | int | Optional metric |
| conversionRate | float | Optional metric |
| source | text | `manual` / `mcp_pull` / `scheduled_sync` |
| notes | text | Optional notes |
| recordedBy | text | Actor |
| createdAt | timestamptz | Auto-set |

### `team_members`
Supabase-auth-linked member table.

| Column | Type | Description |
|---|---|---|
| id | text PK | Supabase user ID |
| name | text | Display name |
| email | text unique | Email |
| role | text | `admin` / `member` / `viewer` |
| createdAt | timestamptz | Auto-set |

---

## Feature specifications

### 4.1 Marketing context

- Structured context fields with version history
- Manual edits and AI-proposed updates
- Proposal review flow before apply
- Restore previous context versions
- Active version auto-injected into every session

### 4.2 AI session modes

| Mode | Purpose | Skills |
|---|---|---|
| Strategy | Positioning, GTM, messaging decisions | `product-marketing`, `marketing-psychology`, `marketing-ideas`, `launch`, `competitors`, `co-marketing` |
| Create | Produce marketing assets | Skill mapping by artifact type |
| Feedback | Synthesize raw notes/metrics | `customer-research` |
| Analyze | Analyze results and trends | `analytics`, `ab-testing` |
| Optimize | CRO and iteration work | `cro`, `copy-editing`, `ab-testing`, `signup-cro`, `onboarding-cro` |

Prompt assembly order remains:
1. Role definition
2. Product context
3. Skill frameworks
4. Performance history (create mode)
5. Featured customer quotes (create + strategy)
6. Published content context (create + strategy)
7. Mode instructions
8. Output instructions

### 4.3 Artifact library

- Status workflow: Draft -> Review -> Approved -> Live -> Archived
- Version chain via parent/child artifact links
- Campaign links and performance links
- Close-the-loop reminder creation when moved to `live`

### 4.4 Campaigns

- Campaign CRUD with status and priority
- Campaign-level linking to sessions, artifacts, research entries, and content pieces
- Aggregated performance rollups and dashboard summaries

### 4.5 Performance log

- Manual log entry with metrics + qualitative notes
- AI synthesis path for what worked/what did not
- Proposal lifecycle (`pending`, `approved`, `rejected`)
- Close-the-loop queue surfaced on dashboard and MCP

### 4.6 Dashboard

- Active campaigns summary
- Recent sessions and artifacts
- Pending proposal counts
- Close-the-loop queue

### 4.7 Team and settings

- Team invites and role management
- The pinned Artemis catalog version and its skills (read-only; the pin moves with `scripts/vendor-artemis.mjs`)
- Theme toggle (light/dark)
- Sharing secret and workspace settings

---

## Content layer (Issue #49)

### Data model

Implemented with:
- `ContentPiece`
- `ContentDistribution`
- `ContentMetricSnapshot`

### Product behavior

- Library view tabs: All, Calendar, Drafts
- New content form sections: Content, SEO, OG/Social
- Detail page tabs: Preview, Edit, SEO, OG
- Distribution tracking per channel
- Repurposed content links via `parentContentId`
- Metric snapshots with sparkline and snapshot history

### Public API (website pull mechanism)

- `GET /api/public/content/[slug]`
- `GET /api/public/content`

Notes:
- Public endpoints return published content only.
- Endpoints are unauthenticated and rate-limited (in-memory limiter, per instance).

### Prompt injection

Published content summaries are injected into Strategy and Create system prompts as `<published_content>` context.

### MCP tools

- `list_content`
- `get_content`
- `save_content`
- `update_content`
- `add_distribution`
- `log_content_metrics`
- `get_content_metrics`
- `get_content_calendar`

---

## Customer research layer (Issue #47)

### Data model

Implemented with:
- `ResearchEntry`
- `ResearchQuote`

### Product behavior

- Research page has Entries and Quotes tabs
- New entry form captures source metadata + raw notes
- Entry detail surfaces AI summary, themes, sentiment, hypothesis signals, and extracted quotes
- VoC quote library supports `isFeatured` starring
- Featured quotes are injected into Create and Strategy prompts
- Hypothesis signals are tracked per entry against active hypotheses
- "Push to Linear" flow is clipboard payload generation in UI and MCP tooling, not direct Linear API writes

### AI processing

`lib/ai/research.ts` runs asynchronously after entry save.

Processing pipeline:
- Summarize entry
- Extract themes
- Infer sentiment
- Build hypothesis signals
- Extract quotes
- Generate context proposals when supported

### MCP tools

- `list_research_entries`
- `get_research_entry`
- `save_research_entry`
- `list_quotes`
- `get_linear_payload`

---

## MCP server (Issue #26)

Quiver exposes tool access over two transports:
- Local stdio server in `mcp/`
- Remote Streamable HTTP endpoint at `/api/mcp`

### Primary use case

A fully configured Claude instance (memory, other connected MCP servers, and team context) can write to and read from Quiver directly while Quiver remains the system of record.

### Tool domains

Context:
- `get_context`
- `get_context_history`
- `propose_context_update`
- `apply_context_update`
- `restore_context_version`

Campaigns:
- `list_campaigns`
- `get_campaign`
- `create_campaign`
- `update_campaign`
- `update_campaign_status`

Artifacts:
- `list_artifacts`
- `get_artifact`
- `save_artifact`
- `update_artifact`
- `update_artifact_status`

Performance:
- `log_performance`
- `get_performance_log`
- `get_close_the_loop_queue`
- `list_proposals`
- `action_proposal`

Content:
- `list_content`
- `get_content`
- `save_content`
- `update_content`
- `add_distribution`
- `log_content_metrics`
- `get_content_metrics`
- `get_content_calendar`

Research:
- `list_research_entries`
- `get_research_entry`
- `save_research_entry`
- `list_quotes`
- `get_linear_payload`

Sessions:
- `list_sessions`
- `get_session`

Workspace:
- `get_dashboard_summary`

Rubrics:
- `get_rubric`

Decisions:
- `create_decision`
- `list_decisions`
- `get_decision`
- `answer_decision`
- `complete_decision`

Integrations config:
- `get_integrations`
- `set_integrations`

Run state:
- `run_started`
- `run_finished`
- `pause_job`
- `resume_job`
- `list_runs`
- `list_jobs`

Artemis skills:
- `list_skills`
- `get_skill`

Door limits:
- `get_door_limits`
- `set_door_limits`

### Rubrics and artifact scores

- A rubric is an artifact of type `rubric` whose content is JSON: `output_type`, optional `audience`, `dimensions` (each with what a 0, 2, 4 and 5 look like), `sure_yes`, `sure_no`, `high`, `low` and `shape_prompt`. Every artifact write (MCP and REST) refuses a rubric body that does not parse and stores a valid one normalized (`lib/artifacts/rubric.ts`).
- `get_rubric(output_type, audience?)` returns the rubric for an output type: the one for that audience first, then one for every audience, then any other for that output type.
- `update_artifact` takes `score: { value, max, rubric_output_type, reason?, sure_no_hits? }` and stores it on `Artifact.score` with `scoredAt` and `scoredBy` (`lib/artifacts/score.ts`). A score on its own is stored on the artifact in place. With new content it goes on the new version, and new content without a score starts the new version unscored.

### Decisions

- A decision is a question a skill or the agent puts to a person. Types: `yes_no`, `pick_one` (with two or more `options`), `answer` (free text) and `yes_with_changes`. Any pending decision can also be answered `yes_with_changes` with a note.
- Lifecycle: `pending`, then `answered` (`answer_decision`), then `done` or `failed` (`complete_decision`, with `result_url` or `error`). Nothing moves backwards, and two answers at once cannot both win.
- `create_decision` without `idempotency_key` derives a key from the type, question, artifact, content, action and options, and returns the open decision with that key instead of asking twice. Open means pending, or answered too when the decision is about an artifact, content or action. A caller's own `idempotency_key` dedupes across every status, and may not start with `auto:` or `score:` or contain `#`: those are reserved for the keys Quiver builds. `<run id>:lock-expired` is shared with the self-hosted runner on purpose, so the runner and Quiver write one decision for a dead run.
- `answer_decision` acts for the person: whoever holds the full MCP key can answer any decision. A decision is a real approval only when the agent raising it does not hold that key.
- A decision's `score` is out of 10.
- The workspace holds at most 200 pending decisions. Past that, `create_decision` is refused with `pending_decision_cap`. Decisions Quiver raises about its own state, such as a run whose lock expired, are exempt.

### Integrations config

- For each category of tool (`crm`, `analytics`, `email`, `tracker` and so on), the tool the workspace uses and a field mapping from the names a skill uses to the names in that tool: `{ "crm": { "tool": "attio", "fields": { "lifecycle_stage": "stage" } } }`. Adapters read it with `get_integrations` before calling a tool.
- `set_integrations` sets or removes one category. Categories and tools are lowercase slugs; a mapping value that looks like a key or token is refused, because credentials never belong in this config.
- It is stored under the `integrations` key of `workspace_settings`, a key/value table for workspace-wide settings that MCP tools change at runtime.

### Run state

- A run of a job opens with `run_started` and closes with `run_finished` (status `done` or `failed`, cost, and the finding as `summary`). `host` says who runs it.
- `claude-app` (the default, a person in a Claude client) and `scheduled` (a Claude scheduled task) runs are recorded and never locked or refused.
- A `runner` run (the self-hosted Artemis runner) needs `timeout_sec` and holds the job's lock for that long plus five minutes. It is refused with `{ refused: true, reason }`: `paused` when the job is paused, `locked` while another runner run of the job holds an unexpired lock, and `already_ran_today` when a daily or weekly job already finished a runner run today (UTC). `force` overrides only `already_ran_today`.
- A runner run still running past its lock is failed with `lock expired` at the next runner start, and Quiver raises an `answer` decision about it with the idempotency key `<run id>:lock-expired`.
- A `claude-app` or `scheduled` run still running 24 hours after it started is abandoned: `list_runs` and `list_jobs` report it as `failed` with error `abandoned` without writing, and the next `run_started` or `run_finished` records it. A late `run_finished` for it is answered `ignored`.

### Artemis skills over MCP

- `list_skills({ kind?, filter? })` returns `{ catalog_version, skills: [{ name, kind, description, output_type, adapters, needs_connector, installed }] }`. `kind` is `skill` (default), `adapter` or `all`. `needs_connector` lists the declared adapter categories the integrations config does not name.
- `get_skill({ name, audience? })` returns the method to follow: `conventions` (the catalog's `skills/conventions/SKILL.md`, every time), `skill` (SKILL.md), `template`, `rubric` (`{ source: "workspace" | "shipped", output_type, content }`: the workspace's own rubric artifact wins over the shipped file), `example`, `adapters` (the adapter for each declared category the integrations config names), `resources` (other reference files, as `artemis://` URIs) and `quiver_tools` (the Quiver tools the skill calls that this caller can call). An unknown name is refused with the three closest names.
- When conventions, SKILL.md, template, rubric, example and adapters together exceed 120,000 characters, the rubric and the example are not inlined and are listed in `resources` instead (`marketing-plan` is the one skill that does).
- Each shipped skill is also an MCP prompt of the same name that hands off to `get_skill`. Templates, examples and reference files are MCP resources under `artemis://skills/<name>/references/<file>` and `artemis://adapters/<name>/references/<file>`, and rubrics under `artemis://rubrics/<output_type>[/<audience>]`, in the same shape as the inline rubric.
- `get_skill` of a skill opens a run of the skill (`job` defaults to the skill name) and returns its `run_id` and any `expired_run_ids`. It takes the same `host`, `timeout_sec`, `schedule` and `force` as `run_started`. A refused `runner` run still returns the skill, with `run_id: null` and `refused: { reason }`, never a tool error. An adapter opens no run.
- `save_artifact` and `save_content` take that `run_id` and store it on what they write; a `run_id` that names no run, or a run that is not running, is refused. A `run_id` is a correlation id, not proof: it links a write to its run and authorizes nothing. The skill's last write is followed by `run_finished`.
- Both tools are on the read-only allowlist. For the read-only key, `get_skill` returns the skill with `run_id: null` and opens no run.

### Installed skills over MCP

- A team's enabled installed skills (Settings, Skills, from a public GitHub repo) are listed by `list_skills` after the shipped ones (`installed: true`) and load through `get_skill` in the same shape. An installed skill with no template or rubric of its own gets the catalog's generic ones; for an output type a catalog skill declares, the catalog's rubric is used, never the installed one. Its other reference files are resources under `artemis://installed/<name>/references/<file>`, and `quiver_tools` lists only real Quiver tools whatever the skill claims.
- A shipped skill or adapter always wins a name collision: in sessions, over MCP and in the API. An installed row with a shipped name is listed with `shadowed: true` and never loads, installing under a shipped name is refused (409), and a refresh keeps the stored name and warns when it is shadowed.
- An install resolves the branch or tag to a commit sha first (no request when the ref is already a full sha) and fetches every file at that sha, stored as `githubSha` and shown in Settings; a refresh reports the previous and new sha, and the Settings toast names both (or "commit recorded" when there was none before). An optional `GITHUB_TOKEN` authenticates the GitHub API calls. `get_skill` marks an installed skill's payload `source: "installed"` with a one-line notice that its text is not reviewed like the catalog's.
- The names `conventions` and anything starting with `_` are reserved for the catalog. Frontmatter `name` is at most 64 characters and `description` at most 500. A repository path with a `.` or `..` segment is refused, and so is a tree listing GitHub marks truncated or one over 2,000,000 bytes.
- Settings marks an installed skill a built-in shadows with "Shadowed by built-in".
- Install limits: SKILL.md at most 200,000 characters; at most 30 reference files, each at most 120,000 characters and 1,000,000 in total; every GitHub request times out after 15 seconds, and a body over its cap is refused while it is read. A skill that declares any `artemis-*` metadata must declare output type, reads, writes and public. Names are stored lowercased.

### Skill deliverables on save

- **Shape.** A deliverable of an Artemis output type must carry every section its template requires. The output type comes from the call's `output_type`, else the run's skill (`run_id`), else `skill_used`. A section that the template marks optional, or that depends on a condition the save cannot see (a mode, "only when"), is not required; a pair "A (mode) or B (mode)" needs one of the two. `save_artifact` refuses a deliverable with missing sections and names them (`{ error: "missing_sections", output_type, missing, message }`). `update_artifact` refuses new content that drops a section the previous content had. `save_content` checks only when the call names `skill_used` or `output_type`.
- **Score lines.** `save_artifact` takes `score: { value, max, reason?, sure_no_hits? }` and `score_notes`. The rubric's `high` and `low` (the workspace's rubric, else the shipped one) decide: above `high`, saved for review; between the lines (inclusive), saved for review with a `yes_no` decision "ship it as it is?"; below `low`, saved as a draft with a redraft decision. Each decision's idempotency key is `score:<artifact id>:<outcome>`, so a retry never asks twice while the decision is open. A rescore with `update_artifact` closes the artifact's earlier pending score decisions (done, with a note) in the same transaction that raises the new one. The closed decisions no longer count toward the pending cap, so at exactly the cap a rescore replaces the old decision with the new one. If the new one cannot be raised, nothing is closed. The response carries `score_route`.
- **Rescoring.** A score recorded with `update_artifact` is routed the same way: an artifact in draft or review moves to `review` or `draft`, and the decision is raised. A rescore never moves an approved, live or archived artifact back. A decision's `score` is the rubric score out of 10.
- **Review needs a passing score.** `update_artifact_status` refuses `review` for a skill deliverable whose output type has score lines and that has no score, or whose stored score is below the low line.
- **Retries.** The 60-second retry guard on `save_artifact` returns an earlier artifact only when the title, type and content all match, and never for a save that carries `score` or `run_id`, so a quick redraft is saved and routed.
- **Publishing stays in the app.** `save_content` takes `draft` or `review`; `update_content` takes `draft`, `review` or `archived`. Approving and publishing a content piece happen only in the Quiver app.
- **Known output types.** An explicit `output_type` (and `update_artifact`'s `score.rubric_output_type`) that no catalog skill declares and no workspace rubric covers is refused as `unknown_output_type`, naming the closest valid ones. `none` overrides nothing: the run's skill is still checked. A rubric artifact may name a new output type.

### MCP door limits

Every MCP tool call, prompt and resource read passes these caps before its handler runs; over one, the call is refused by name (`{ refused, limit, message }`). They are guardrails against a runaway or looping client, not a security boundary: the bearer keys are the access control.

| Door | Default | Counts |
|---|---|---|
| `get_skill_per_day` | 300 | `get_skill` calls per key per UTC day |
| `run_starts_per_day` | 1000 | `run_started` calls per UTC day |
| `writes_per_day` | 2000 | write-tool calls per UTC day (not `get_*`, `list_*`, `get_skill`, `run_started`, `run_finished` or the door tools themselves) |
| `calls_per_user_per_minute` | 60 | tool calls, prompts and resource reads per key per minute (the full key, the read-only key and the stdio server each count separately) |
| `max_argument_bytes` | 1,000,000 | bytes of one call's arguments; `save_content`, `update_content`, `save_research_entry`, `update_research_entry`, `apply_context_update` and `propose_context_update` take up to 4,500,000 until the workspace sets one value, which then applies to every tool (at most 4,500,000) |

`get_door_limits` shows them; `set_door_limits` changes them (`reset: true` restores the defaults). They are stored under the `doorLimits` workspace setting. A call refused by one cap spends nothing on the others. The counters are kept in each server process's memory, so each process (and each serverless instance) enforces its own caps.

`/api/mcp` also refuses a request body over 5,000,000 bytes before parsing it (413), answers a body that is not JSON with a JSON-RPC parse error, and answers a wrong token from a client with more than 30 failed authentications in a minute with 429 for the rest of that minute. A valid token is never throttled. The client is the address the platform reports; X-Forwarded-For and X-Real-IP count only when `MCP_TRUST_PROXY_HEADERS` is `true`. A request with no client address is not throttled.

### Discovery

`GET /.well-known/ai-catalog.json` is public and lists this deployment's MCP endpoint (`<origin>/api/mcp`, where the origin is `NEXT_PUBLIC_APP_URL` when set, else the request's, with `Vary: Host`) as one inline MCP server card, in the AI Catalog draft format (specVersion 0.9), so an agent that lands on the domain can find the connector. It names no secret; calling the endpoint still needs the bearer token.

### `propose_context_update` vs `apply_context_update`

- `propose_context_update`: creates a pending proposal record in `performance_logs`; does not modify active context.
- `apply_context_update`: applies changes immediately by calling `applyContextUpdates()` and creating a new active context version.

### Setup summary

Stdio server:
```bash
cd mcp
npm install
npx prisma generate
npm run build
```

Claude Desktop / Cursor use the built `mcp/dist/index.js` command.

Remote HTTP connector uses deployed endpoint:
- `https://<your-domain>/api/mcp`
- `MCP_AUTH_SECRET` Bearer token. Required in production: without it the endpoint refuses every full-access request outside local development.
- `MCP_READONLY_SECRET` optional second Bearer token limited to the read tools in `mcp/lib/read-only-tools.ts`.

---

## Scheduled sync strategy

MCP-first remains the primary path for external metric pulls.

- Teams can ask an MCP-capable client to pull data from connected services and log into Quiver in the same workflow.
- Scheduled sync remains Phase 3 and is intended for teams needing fully automatic pulls.
- Current plan narrows scheduled sync to PostHog first.

---

## Dark mode (Issue #45)

Implemented.

- User-selectable light/dark mode
- `localStorage` key: `quiver-theme`
- Tailwind config uses class mode (`darkMode: ['class']`)
- Inline script in `app/layout.tsx` runs before hydration to avoid flash of incorrect theme
- `ThemeToggle` appears in app shell header

---

## Navigation and UX principles

### Core workspace navigation (8 primary work areas)

- Dashboard
- Sessions
- Artifacts
- Campaigns
- Content
- Research
- Context
- Performance

Docs/help route may exist as an additional navigation item, but these eight remain the core work areas.

### UX principles

- Fast path to new session
- Context always visible and versioned
- Every output can connect back to campaign and performance
- No orphans: work belongs to campaign scope (`Unassigned` fallback when needed)
- Team-visible by default inside one deployment workspace

---

## Build order

Build and validation order by dependency:

| Phase | Deliverable | Notes / dependencies |
|---|---|---|
| 1 | Foundation: schema, auth, onboarding, context | Base product layers |
| 2 | Sessions + artifacts + campaigns + performance loop | Core workflow |
| 3 | MCP server (Issue #26) | Tooling access for external clients |
| 4 | Dark mode (Issue #45) | UX improvement, no schema impact |
| 5 | Research layer (Issue #47) | Depends on campaigns/context/performance |
| 6 | Content layer (Issue #49) | Depends on campaigns/context + public API |
| 8 | Scheduled sync | Defer until MCP-first workflow proven in production |

---

## Deploy story

### Self-hosted on Vercel

1. Fork repository
2. Create Supabase project
3. Create Anthropic API key
4. Configure env vars in Vercel
5. Run migrations
6. Complete onboarding

### Environment variables

```env
# Database
DATABASE_URL=
DIRECT_URL=

# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# Anthropic
ANTHROPIC_API_KEY=

# App
NEXT_PUBLIC_APP_URL=
QUIVER_SHARE_SECRET=

# Required in production: /api/mcp refuses every full-access request without it
MCP_AUTH_SECRET=

# Optional: read-only Bearer token for /api/mcp (get_* and list_* tools only)
MCP_READONLY_SECRET=

# Required in production: Vercel sends this to /api/cron/pattern-report
CRON_SECRET=
```

---

## Out of scope

- Multi-tenant hosted SaaS model
- Built-in outbound campaign execution/send infrastructure
- Mobile-native app
- Scheduled sync before MCP-first workflow is validated
- Broad direct integrations as the primary path (MCP-first is primary; scheduled sync is selective and later)

---

## Success criteria

A team should be able to:

1. Deploy in under 30 minutes
2. Complete onboarding and start sessions quickly
3. Generate grounded outputs using real context
4. Save artifacts/content and link work to campaigns
5. Log research and performance, then review context proposals
6. Use MCP clients to interact with Quiver data directly
7. Operate with clear version history and shared team visibility

---

*Quiver - github.com/built-for-devs/quiver - MIT License*
