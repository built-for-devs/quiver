# Quiver

Quiver is an open-source workspace for developer marketing teams. Keep your product positioning, audience, messaging, and evidence in versioned context, then reuse it in campaigns, AI sessions, and content. The web app and Model Context Protocol (MCP) clients work with the same records.

[Self-host](docs/self-hosting.md) · [Hosted Quiver](https://www.quivergtm.dev/) · [Product docs](https://www.quivergtm.dev/docs) · [MCP server](#mcp-server) · [Contributing](CONTRIBUTING.md)

## Quick start

Run Quiver locally with **Node.js 24** (the version CI tests), npm, and a dedicated [Supabase](https://supabase.com/) project with no Auth users. Get an [Anthropic API key](https://console.anthropic.com/settings/keys) to try an AI session. For production, follow the [self-hosting guide](docs/self-hosting.md).

```bash
git clone https://github.com/built-for-devs/quiver.git
cd quiver
npm ci
cp .env.example .env
```

Fill in the database, Supabase, and Anthropic values in the root `.env` using the [configuration reference](#environment-variables). In Supabase **Authentication → URL Configuration**, set the **Site URL** to `http://localhost:3000`. Use a separate Supabase project for development, not your production database.

```bash
npx prisma migrate deploy
npm run dev
```

Open [localhost:3000/login](http://localhost:3000/login), choose **Create account**, and use a password of at least 12 characters. Finish onboarding to become the workspace admin and save your first version of product context. Then start a **Strategy** session and ask Quiver to suggest a campaign for your audience. The reply streams in the app using the context you just saved.

If you cannot sign in or reach onboarding, see [troubleshooting](docs/self-hosting.md#troubleshooting).

## What you can do

| Task | How Quiver helps |
|---|---|
| Keep your positioning current | Save versions of your positioning, audience, messaging, and evidence. Review proposed changes and restore earlier versions. |
| Plan a campaign or draft content | Start a Strategy, Create, Feedback, Analyze, or Optimize session. Quiver assembles the prompt from product context, relevant Artemis skills, and task evidence. You can save a deliverable as a campaign artifact and keep its revisions. |
| Learn from customers and results | Track research, feature customer quotes in Strategy and Create sessions, and log campaign results against your hypotheses. |
| Publish on your own site | Keep Markdown, SEO metadata, distribution records, and performance snapshots in Quiver. Your site can fetch published pieces through the [Content API](#public-content-api). Quiver does not deploy content to your site. |
| Work from an external agent | Connect an [MCP client](#mcp-server) to read context, retrieve skills, and, with full access, save work back to Quiver. |

## Self-hosted and hosted Quiver

- **Self-hosted Quiver (this repository):** one team per deployment. You operate the app and Supabase project, supply an Anthropic key for AI features, and run database migrations when you upgrade.
- **[Hosted Quiver](https://www.quivergtm.dev/):** a managed product with a separate subdomain for each workspace. Its source, billing, and Tasks feature are not in this repository.

See the [editions comparison](https://www.quivergtm.dev/docs/quiver/deployment-and-billing) to choose an edition.

## Self-hosting

Deploy on the host you already use. The [self-hosting guide](docs/self-hosting.md) walks through provisioning Supabase, applying migrations, deploying, and claiming the first admin account, with a section per host, upgrades and common setup failures.

| Host | Start here | What the repository provides |
|---|---|---|
| Vercel | [![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fbuilt-for-devs%2Fquiver&env=DATABASE_URL,DIRECT_URL,NEXT_PUBLIC_SUPABASE_URL,NEXT_PUBLIC_SUPABASE_ANON_KEY,SUPABASE_SERVICE_ROLE_KEY,ANTHROPIC_API_KEY,NEXT_PUBLIC_APP_URL,CRON_SECRET&envDescription=Values%20from%20your%20Supabase%20project%20and%20Anthropic%2C%20see%20the%20configuration%20reference&envLink=https%3A%2F%2Fgithub.com%2Fbuilt-for-devs%2Fquiver%23environment-variables) | [`vercel.json`](vercel.json), with the monthly job. [Guide](docs/self-hosting.md#vercel) |
| Netlify | [![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/built-for-devs/quiver) | [`netlify.toml`](netlify.toml) and a [scheduled function](netlify/functions/pattern-report.mjs) for the monthly job. [Guide](docs/self-hosting.md#netlify) |
| Railway | [Guide](docs/self-hosting.md#railway) | The [`Dockerfile`](Dockerfile), which Railway builds automatically; migrations run as the pre-deploy command. |
| Docker (Fly.io, Render, Coolify, a VPS) | [Guide](docs/self-hosting.md#docker) | One image with `quiver start`, `quiver migrate` and `quiver cron <job>`. |

Apply the migrations (step 2 of the guide) before the first deploy on Vercel or Netlify.

### Supabase Data API grants

Keep the Supabase Data API enabled for the `public` schema. Quiver uses it to check team membership and active context. See [database permissions](docs/self-hosting.md#database-permissions) for the service-role grants and Prisma's table ownership requirements.

## Environment variables

Copy [`.env.example`](.env.example) to a gitignored root `.env` for local work. Both Next.js and the Prisma CLI can read it; Prisma does not automatically load `.env.local`. For deployment, set these values in your hosting environment. Never commit real credentials or expose the Supabase service-role key to clients.

| Variable | Needed for | Value |
|---|---|---|
| `DATABASE_URL` | App and stdio MCP | Prisma runtime connection. Use the Supabase **Transaction pooler** URI with `pgbouncer=true` as a query parameter; it works on every host. |
| `DIRECT_URL` | Database migrations | Supabase **Direct connection**, or **Session pooler** on port 5432 from an IPv4-only network. Do not use the Transaction pooler for migrations. |
| `NEXT_PUBLIC_SUPABASE_URL` | Web app | Supabase project URL. |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Web app | Supabase public `anon` key. |
| `SUPABASE_SERVICE_ROLE_KEY` | Web app | Server-only Supabase `service_role` key. |
| `ANTHROPIC_API_KEY` | AI features | Key for sessions, research analysis, and other AI features. |
| `NEXT_PUBLIC_APP_URL` | Production redirects and discovery | Public app origin. App redirects default to `http://localhost:3000`. |
| `QUIVER_SHARE_SECRET` | Session share links | Separate random secret. Generate it with `openssl rand -base64 32`. |
| `CRON_SECRET` | Production pattern reports | Bearer token for `/api/cron/pattern-report`, sent by Vercel Cron, the Netlify scheduled function or `quiver cron`. If it is missing, in any environment, the route returns HTTP 200 with an error body and does not run the report. |
| `QUIVER_URL` | Optional, `quiver cron` only | Address the scheduled-job runner calls. Defaults to `NEXT_PUBLIC_APP_URL`; set it when the scheduler should use an internal address. |
| `MCP_AUTH_SECRET` | Full-access HTTP MCP in production | Bearer token for the full tool set. Generate it with `openssl rand -base64 48`; values under 32 characters trigger a warning. |
| `MCP_READONLY_SECRET` | Read-only HTTP MCP | Separate bearer token with an explicit tool allowlist. Generate a different value from the full-access token. |
| `MCP_TRUST_PROXY_HEADERS` | Optional HTTP MCP proxy setup | Set to `true` only behind a proxy that overwrites client IP headers. See [remote HTTP](#remote-http-endpoint). |
| `QUIVER_SKILLS_DIR` | Optional skill catalog override | Absolute path to an alternate catalog. Normally Quiver uses the vendored catalog. |
| `GITHUB_TOKEN` | Optional GitHub skill installs and refreshes | Raises the GitHub API rate limit. A fine-grained token with no permissions is enough for public repositories. Sent only to `api.github.com`. |

The stdio server can log performance without `ANTHROPIC_API_KEY`; it skips AI synthesis in that case.

## Public Content API

```text
GET /api/public/content
GET /api/public/content/[slug]
```

The list returns `{ items, limit, offset }` and accepts `contentType`, `limit` (default 20, maximum 50), and `offset` (default 0). The detail endpoint includes Markdown and SEO and Open Graph fields, or returns `404` if the piece is missing or unpublished. The endpoints do not require authentication and share an in-memory limit of 60 requests per minute per IP per app instance. See the [Content API reference](https://www.quivergtm.dev/docs/quiver/content-api).

## MCP server

Quiver supports local stdio and remote Streamable HTTP. Both give clients access to the same workspace records. Try `list_skills` after connecting to confirm that your client can see the vendored Artemis catalog.

### Local stdio server

From the repository root, build with Node.js 24. Apply the database migrations before connecting. If you already installed the root dependencies, skip the first command.

```bash
npm ci
cd mcp
npm ci
npm run build
```

In a client that accepts `mcpServers` configuration, point it to the built server:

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

Stdio is full access and uses the database credentials, not the HTTP bearer tokens. Keep the connection string private. If your client cannot find Node on its `PATH`, use the absolute path to the Node binary. The built server looks for `skills/` in the same checkout regardless of the client's working directory. Set `QUIVER_SKILLS_DIR` only if you need to point it somewhere else.

### Remote HTTP endpoint

Configure your client's Streamable HTTP connector with `https://<your-domain>/api/mcp` and `Authorization: Bearer <your-secret>`. The public discovery document at `/.well-known/ai-catalog.json` advertises the endpoint without credentials.

- Set `MCP_AUTH_SECRET` for full access, including writes and deletes. Give it only to trusted clients. `propose_context_update` queues a proposal; `apply_context_update` immediately creates a new active context version.
- Set `MCP_READONLY_SECRET` for clients that should only read. They see the tools in the [read-only allowlist](mcp/lib/read-only-tools.ts) and receive `403` if they call another tool. You can enable read-only access without setting the full-access secret.
- Without either token configured, the endpoint rejects requests in production. In development, an unset full-access token permits unauthenticated full access, so keep the dev server off untrusted networks.

Vercel, Netlify and Railway supply a client address for the per-process failed-authentication throttle, and Quiver reads each one. Plain `next start` and the Docker image on your own host do not, so use the [reverse proxy guidance](docs/self-hosting.md#remote-mcp-behind-a-reverse-proxy) if you serve HTTP MCP from there.

## Development

Follow the [quick start](#quick-start) to set up a local checkout. Run the same type, test, and build checks as CI:

```bash
npx tsc --noEmit
npm test
npm run build
```

The build generates Prisma Client, builds and lints the Next.js app, then checks that the vendored catalog is included in the deploy output. The stdio server has its own [build instructions](#local-stdio-server).

## Architecture

Next.js serves the web app, the Content API, and the HTTP MCP endpoint. HTTP and stdio MCP register the same tool groups and use the same Prisma data layer. Supabase supplies authentication and Postgres. In-app AI calls go to Anthropic, and the vendored Artemis catalog ships with the deployment without a runtime download.

```text
app/          Next.js pages and API routes
components/   UI primitives and feature components
lib/          Prompt assembly, data access, and shared application logic
mcp/          Shared MCP tools and the stdio entry point
prisma/       Database schema and checked-in migrations
skills/       Vendored Artemis catalog, pinned in skills/PINNED_VERSION
__tests__/   Vitest suites
```

See [SPEC.md](SPEC.md) for the product model and [CONTRIBUTING.md](CONTRIBUTING.md) for the PR checklist and how to update skills.

## Contributing

[Report a bug or suggest a feature](https://github.com/built-for-devs/quiver/issues), or follow the [contribution guide](CONTRIBUTING.md) to open a pull request.

## Security

Report vulnerabilities privately using [SECURITY.md](SECURITY.md).

## License

Quiver is [MIT licensed](LICENSE). The vendored [Artemis catalog](https://github.com/built-for-devs/artemis) has its own [MIT license](skills/LICENSE). See [NOTICE](NOTICE) for third-party attribution.
