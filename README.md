<h1 align="center">Quiver</h1>

<p align="center">
  Developer marketing that starts from what your team already knows. A self-hosted system of record for product context, research, campaigns, content and results.
</p>

<p align="center">
  <a href="#self-hosting">Self-host</a> ·
  <a href="https://www.quivergtm.dev/">Hosted Quiver</a> ·
  <a href="https://www.quivergtm.dev/docs">Docs</a> ·
  <a href="#mcp-server">MCP server</a> ·
  <a href="CONTRIBUTING.md">Contributing</a> ·
  <a href="LICENSE">MIT</a>
</p>

---

Quiver is an open-source, self-hosted system for developer marketing. It is for technical founders and small teams building developer tools. It keeps your positioning, audience, messaging and proof points in versioned product context, and connects them to the campaigns, drafts, customer research and results that come after. The next piece of work starts from that context, not from an empty chat.

You can use it in the web app or from any MCP-compatible client. Both read and write the same records, so the history and the decisions stay in Quiver.

Quiver holds these rules:

- **Context has versions.** Product context is saved as versions. You can review any version and restore an earlier one.
- **Changes to context are reviewed.** An agent that learns something new queues a proposed change with `propose_context_update`. Applying it is a separate, explicit step.
- **You run it.** One deployment serves one team. The app, the Postgres database and the Anthropic account are yours.

## Quick start

For a production deployment, follow [Self-hosting](#self-hosting). For a local checkout, use the steps in [Development](#development).

1. Create a dedicated Supabase project. Do not reuse a project that already has users.
2. Fork this repository and deploy it to Vercel, using the **Deploy with Vercel** button above or by importing your fork.
3. Set the environment variables from the [reference table](#environment-variables) on the Vercel project. Generate each secret with `openssl rand -base64 32`.
4. Apply the database migrations from a checkout of your fork, with `DATABASE_URL` and `DIRECT_URL` set in your shell:

   ```bash
   npm ci
   npx prisma migrate deploy
   ```

5. Open `/login` on your deployment, create the first account, and complete onboarding. That account becomes the admin.

## What a session does

The web app runs five session modes: **Strategy**, **Create**, **Feedback**, **Analyze** and **Optimize**. Each session follows the same path:

1. **Assembles the prompt.** It takes the active product context, the skills for the selected mode, and the task's own evidence.
2. **Adds evidence for the mode.** Create includes recent performance for the artifact type. Strategy and Create include featured research quotes and recently published content.
3. **Saves the output as an artifact.** Artifacts belong to a campaign and move through explicit statuses. Each revision is kept.

The prompt assembly lives in [`lib/ai/session.ts`](lib/ai/session.ts) and [`lib/ai/skills.ts`](lib/ai/skills.ts).

## What is in the self-hosted edition

| Part | What it does |
|---|---|
| Product context | Versioned positioning, audience, messaging, evidence and hypotheses. Proposals are reviewed before they change the active context. |
| Sessions and skills | The five session modes, each with the marketing skills loaded for the task. |
| Campaigns and artifacts | Group sessions, research, content and results around an initiative. Revisions are saved. |
| Customer research | Research entries, customer quotes that can be featured, and signals against active hypotheses. |
| Content | Markdown with SEO and Open Graph fields, distribution records and dated metric snapshots. Published pieces are available through the [public Content API](#public-content-api). |
| Performance | Logged metrics and qualitative results, a close-the-loop queue, and proposed context updates. |
| MCP | Quiver tools for an external agent, through a [local stdio server or a remote HTTP endpoint](#mcp-server). |

Quiver organizes the work. It does not generate and publish on its own, and it does not replace your publishing destination, CRM or analytics. The Content API lets your site fetch published records. It does not publish anything.

## Self-hosted and hosted Quiver

Two products come from this codebase:

- **Self-hosted Quiver (this repository).** MIT licensed, single team. You create a Supabase project, a Vercel project and an Anthropic key, and you run the migrations and upgrades. It uses Supabase for authentication and Postgres, and an Anthropic key for every AI call. Its MCP server runs over stdio or over HTTP with a bearer token that you set.
- **Hosted Quiver ([quivergtm.dev](https://www.quivergtm.dev/)).** A managed, multi-workspace product. Each workspace has its own subdomain, and billing, team management and provider keys are handled in the product. It is built from the same codebase, but it is a separate product. Its source is not in this repository, and changes do not move between the two automatically.

The [editions comparison](https://www.quivergtm.dev/docs/quiver/deployment-and-billing) on the docs site lists what each edition includes. This repository does not include the hosted-only Tasks system or the hosted billing code. Choose the self-hosted edition if you want to run the infrastructure yourself. Choose hosted Quiver if you want a managed workspace and do not want to operate it.

## Self-hosting

This repository is the **MIT-licensed, single-team deployment**. You operate the app, the database and the Anthropic account.

You need a [Supabase](https://supabase.com) project (Postgres and Auth), an [Anthropic API key](https://console.anthropic.com/settings/keys), and a Vercel project. The deploy button creates a deployment, but **you still need to configure the services and run the database migrations**.

1. Fork this repository. Create a Supabase project and collect its connection strings, project URL and API keys.
2. Generate a share-link secret with `openssl rand -base64 32`. Set the [environment variables](#environment-variables) on your Vercel project. In Supabase Auth URL Configuration, set **Site URL** to your deployment URL.
3. Use the **Deploy with Vercel** button above, or import your fork into Vercel. Set `NEXT_PUBLIC_APP_URL` to your deployment URL.
4. From a checkout of your fork, with `DATABASE_URL` and `DIRECT_URL` set for that Supabase project, apply the migrations:

   ```bash
   npm ci
   npx prisma migrate deploy
   ```

5. Open the deployment. While no account exists, the login page offers **Create the first account**. That account becomes the admin. Complete onboarding to create the first product-context version. Create the account before you share the URL. Once any account exists, the bootstrap door closes, and other people join by invitation.

If the login page does not offer **Create the first account**, check that the Supabase Auth directory is empty and that every environment variable points at the same Supabase project.

For local development, see [Development](#development) and [CONTRIBUTING.md](CONTRIBUTING.md). Do not commit environment files with credentials, and never expose the Supabase service-role key in client-side code.

### Supabase Data API grants

Quiver's server reads team membership and context versions through the Supabase Data API. Migration `0009_grant_middleware_reads` grants `SELECT` on `team_members` and `context_versions` to `service_role` when that role exists, which is the case on Supabase.

If your database was migrated before that migration was applied, first sign-in can show **No Access**, and the server logs a permission error. In that case, run this in the Supabase SQL Editor:

```sql
grant select on table public.team_members, public.context_versions to service_role;
```

Grant only `SELECT` to `service_role`. Do not grant access to `anon` or `authenticated` to work around the error. After you fix the grants, reload the app and continue onboarding. Do not create a second account.

Migration `0009a_row_level_security` enables row-level security on every Quiver table, with no policies, so the `anon` and `authenticated` roles that the public anon key uses see nothing through the Data API. The app is unaffected: Prisma connects as the table owner and the service role bypasses RLS. If your `DATABASE_URL` uses a role that is neither the owner nor `BYPASSRLS`, grant it `BYPASSRLS` or connect as the owner.

**Upgrading an existing install:**

1. Check which role owns the tables: `select tableowner from pg_tables where schemaname = 'public' and tablename = 'artifacts';` On Supabase this is `postgres`.
2. Run `npx prisma migrate deploy` with `DIRECT_URL` connected as that owner. `ALTER TABLE … ENABLE ROW LEVEL SECURITY` must run as the table's owner, so `0009a` fails under any other role.
3. Check that the role in `DATABASE_URL` (the one the app uses) is the owner or has `BYPASSRLS`: `select rolname, rolbypassrls from pg_roles where rolname = current_user;` If it is neither, the app sees empty tables after the migration: grant it `BYPASSRLS` (`alter role <name> bypassrls;`, as a superuser) or connect as the owner.
4. The middleware's reads use the service role, which bypasses RLS on Supabase, so nothing else changes.

## Environment variables

Copy [`.env.example`](.env.example) to a gitignored root `.env` for local work, or set the same keys in Vercel. The root `.env` is read by both Next.js and the Prisma CLI. The example file explains where to find each value.

| Variable | Required | Purpose |
|---|---|---|
| `DATABASE_URL` | Yes | Pooled Postgres connection string for the app. |
| `DIRECT_URL` | Yes | Direct Postgres connection for Prisma migrations: Supabase **Direct connection**, or the **Session pooler** on port 5432 from an IPv4-only network. Do not use the transaction pooler. |
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Supabase project URL. |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes | Supabase public (anon) key. |
| `SUPABASE_SERVICE_ROLE_KEY` | Yes | Server-only service-role key. Never expose it to clients. |
| `ANTHROPIC_API_KEY` | Yes | Anthropic API key for the app's AI sessions. |
| `NEXT_PUBLIC_APP_URL` | Yes | Your deployment URL, for example `https://your-domain.example`. |
| `QUIVER_SHARE_SECRET` | Yes | Signs session share links. Generate it yourself. |
| `MCP_AUTH_SECRET` | Yes in production | Full-access bearer token for `/api/mcp`. Without it, that endpoint refuses every full-access request outside local development, because it exposes writes and deletes. Use at least 32 random characters (`openssl rand -base64 48`); a shorter one is logged as a warning. |
| `GITHUB_TOKEN` | No | Authenticates the GitHub API calls made when installing or refreshing a skill from GitHub, which anonymous calls limit to 60 an hour. A fine-grained token with no permissions is enough for public repositories. Sent only to `api.github.com`. |
| `MCP_READONLY_SECRET` | No | Second bearer token for `/api/mcp` that can only list and call read tools (`get_*`, `list_*`). Unset means no read-only token is accepted. Works with or without `MCP_AUTH_SECRET`. |
| `CRON_SECRET` | Yes in production | Bearer token Vercel sends to `/api/cron/pattern-report`. Without it the job returns 200 and does nothing, so the monthly pattern report never runs. |

`ANTHROPIC_API_KEY` is also optional for the stdio MCP server. Without it, `log_performance` still stores results and skips AI synthesis.

## Public Content API

Your site can fetch published content as JSON and render it however you like:

```txt
GET /api/public/content/[slug]   # one published piece, with markdown and SEO/OG fields
GET /api/public/content          # paginated list of published pieces
```

The list accepts `contentType`, `limit` (default `20`, maximum `50`) and `offset` (default `0`). Both endpoints are public and limited to 60 requests per minute per IP. The limiter is in memory, so each app instance counts separately. Drafts are not returned. See [`app/api/public/content`](app/api/public/content) for the implementation, and the [Content API page](https://www.quivergtm.dev/docs/quiver/content-api) on the docs site.

## MCP server

Quiver exposes its context, campaigns, artifacts, content, research, sessions and performance as MCP tools. An external client can save research after a call, or log campaign results from an agent that also has your analytics tools. Quiver does not connect to those tools for you. Your client does.

### Local stdio server

Build the server from the repository root:

```bash
npm ci               # repository root first
cd mcp
npm ci               # mcp/ has its own lockfile
npm run build        # runs prisma generate itself
```

Point Claude Desktop, Cursor or another stdio MCP client at the absolute path to `mcp/dist/index.js`, and give it the database connection string:

```json
{
  "mcpServers": {
    "quiver": {
      "command": "node",
      "args": ["/absolute/path/to/quiver/mcp/dist/index.js"],
      "env": {
        "DATABASE_URL": "your-postgres-connection-string"
      }
    }
  }
}
```

Treat the database connection string as a credential. The skill tools (`list_skills`, `get_skill`) read the vendored Artemis catalog from the `skills/` directory of the same checkout, found relative to `mcp/dist/index.js`, so the client can start the server from any directory. To use a catalog somewhere else, set `QUIVER_SKILLS_DIR` to its absolute path. If the catalog has no `conventions/SKILL.md`, the server exits at startup and says which path it checked.

### Remote HTTP endpoint

The Next.js app serves Streamable HTTP at `https://<your-domain>/api/mcp`. **Set `MCP_AUTH_SECRET` before deploying.** Clients send `Authorization: Bearer <your-secret>`.

Agents can discover the endpoint from `https://<your-domain>/.well-known/ai-catalog.json`, which is public and names no secret.

To share read access without write access, set `MCP_READONLY_SECRET` too. A client that sends that token sees only the read tools listed in [`mcp/lib/read-only-tools.ts`](mcp/lib/read-only-tools.ts), and any other `tools/call` gets a 403. Without either secret, nothing outside local development gets in.

After 30 requests with a wrong token in a minute, the endpoint answers that client with 429 until the minute ends. A valid token is never refused this way. The client is the address the hosting platform reports, which Vercel sets.

**A self-hosted install behind `next start` has no brute-force limit unless you set `MCP_TRUST_PROXY_HEADERS=true`.** `next start` does not report a client address, and Quiver does not throttle requests it cannot attribute. A long random `MCP_AUTH_SECRET` is then the only protection against guessing.

To turn the limit on, put Quiver behind a reverse proxy that **overwrites** `X-Forwarded-For` with the address it received the request from, then set `MCP_TRUST_PROXY_HEADERS=true`. The proxy must replace the header, not append to it: the throttle reads the first address in the header, and an appended header still starts with whatever the caller sent. In nginx:

```nginx
location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_set_header X-Forwarded-For $remote_addr;
    proxy_set_header X-Real-IP $remote_addr;
}
```

Do not use `$proxy_add_x_forwarded_for`, which appends. Leave `MCP_TRUST_PROXY_HEADERS` unset when nothing in front of Quiver overwrites the header, because any caller can send it.

`propose_context_update` queues a change for review. `apply_context_update` changes the active context immediately and creates a version, so use it only when a person has directed the change. Connect only clients you trust. The tool groups are defined in [`mcp/tools`](mcp/tools).

## Built with

Next.js 14 · TypeScript · Tailwind CSS and shadcn/ui · Supabase Postgres · Prisma · Anthropic SDK · Vitest · Vercel

## Development

Use a recent Node.js LTS release. Set up a local checkout as described in [CONTRIBUTING.md](CONTRIBUTING.md), then run the checks below.

```bash
npm ci
npx tsc --noEmit    # type check
npm test            # vitest run
npm run lint        # next lint
npm run build       # prisma generate, then next build
npm run dev         # local app on http://localhost:3000
```

The MCP server has its own package:

```bash
cd mcp && npm install && npm run build
```

Layout:

```
app/          Next.js routes: (app) pages, (auth), (onboarding), api/
components/   shadcn/ui primitives and feature components
lib/          AI sessions, database access, rate limiting, public content
mcp/          stdio MCP server: tools, lib, and its own build
prisma/       schema and checked-in migrations
skills/       the vendored Artemis catalog, pinned in skills/PINNED_VERSION
__tests__/   Vitest suites
```

## Contributing

Issues and pull requests are welcome. [CONTRIBUTING.md](CONTRIBUTING.md) covers local setup, tests, the PR checklist and adding skills. [SPEC.md](SPEC.md) describes the product model.

## Security

Report vulnerabilities privately. See [SECURITY.md](SECURITY.md).

## License

Quiver's source is [MIT licensed](LICENSE). The vendored [`skills/`](skills) directory is the [Artemis catalog](https://github.com/built-for-devs/artemis) under its own [MIT license](skills/LICENSE), and [NOTICE](NOTICE) explains the split.
