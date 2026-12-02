# Deploy Quiver on Vercel

This guide takes you from a fresh Supabase project to a working, single-team Quiver workspace. You will operate the Vercel app and Supabase project and use your own Anthropic API key. For a managed workspace, see [Hosted Quiver](https://www.quivergtm.dev/). To run the web app on your machine first, use the [local quick start](../README.md#quick-start).

## 1. Prepare Supabase

Create a dedicated [Supabase project](https://supabase.com/) with no Auth users, and keep the Data API enabled for the `public` schema. Use a separate project for development or Vercel Preview deployments.

In the Supabase dashboard, collect these values:

- Under **Connect**, copy the **Transaction pooler** URI for `DATABASE_URL`. Add the query parameter `pgbouncer=true` using `?` or, if the URI already has query parameters, `&`.
- For `DIRECT_URL`, use **Direct connection** or, if your machine has no IPv6 connectivity to the direct host, use **Session pooler** (port 5432). Do not use **Transaction pooler** for this value.
- Use the project URL and its `anon` and `service_role` keys for the three Supabase variables in the [configuration reference](../README.md#environment-variables). The service-role key stays server-side.

Replace the password placeholder in both connection strings with the URL-encoded database password. These strings are credentials.

## 2. Apply the database migrations

Fork the repository on GitHub and clone your fork. From its root, with **Node.js 24 LTS** and npm:

```bash
npm ci
cp .env.example .env
```

For this migration step, set only `DATABASE_URL` and `DIRECT_URL` in the root `.env`, using the production database values from step 1. Do not commit the file. Then run:

```bash
npx prisma migrate deploy
```

Expect Prisma to apply the checked-in migrations and exit successfully. This command does not create a migration or require a shadow database.

## 3. Configure and deploy the app

In [Vercel](https://vercel.com/), import your fork as a Next.js project and select Node.js 24.x. Add the production values from the [configuration reference](../README.md#environment-variables), including the database and Supabase values and your [Anthropic API key](https://console.anthropic.com/settings/keys). Set `NEXT_PUBLIC_APP_URL` to the stable production origin, for example `https://quiver.example.com`, not a per-deployment preview URL. If you need to set or change it after the first deploy, redeploy.

Set `CRON_SECRET` for the monthly pattern report and `QUIVER_SHARE_SECRET` if you want to share sessions. Generate a separate value for each with `openssl rand -base64 32`. If you want remote MCP, generate a separate token for each access level you enable (see [HTTP MCP](../README.md#remote-http-endpoint)). You can leave both MCP tokens unset if you do not want to expose the tool endpoint to clients in production.

In Supabase **Authentication → URL Configuration**, set **Site URL** to the same production origin. Add its `/invite` URL (for example, `https://quiver.example.com/invite`) to **Redirect URLs** so Supabase can send invited teammates back to Quiver.

Deploy using the repository's default build. Vercel registers the monthly job in [`vercel.json`](../vercel.json) and sends `CRON_SECRET` as the bearer token on scheduled requests to `/api/cron/pattern-report`.

## 4. Claim the workspace and verify it

1. Open `/login` as soon as the deployment is ready. Choose **Create account** and use a password of at least 12 characters. Do this before sharing the URL: the first account can be created by anyone who reaches the unclaimed deployment.
2. Complete onboarding. This makes your account an admin and creates the first active product-context version. New teammates join by invitation.
3. Start a **Strategy** session and ask for a campaign idea for the audience you defined. A streamed reply checks that in-app AI is working. If you enabled MCP, connect your client and call `list_skills` to check access to the catalog.

## Upgrading

Back up the database before upgrading. In a checkout of the version you are deploying, run `npm ci` and `npx prisma migrate deploy` against the production database, then deploy that version. If Vercel auto-deploys changes to your production branch, coordinate the rollout so the migration can finish before the new app version starts serving traffic. Recheck sign-in and a Strategy session after deploying.

## Troubleshooting

| Symptom | What to check |
|---|---|
| Prisma cannot reach the direct database host | On IPv4-only networks, use the Supabase **Session pooler** URI for `DIRECT_URL`. Check the encoded password and confirm both URLs target the same project. |
| **Create account** is missing | Bootstrap is offered only when Supabase Auth has no users. Confirm the app points to the right Supabase project and that its server can list Auth users with `SUPABASE_SERVICE_ROLE_KEY`. If the workspace is already set up, sign in or ask an admin for an invitation. |
| **No Access** after signing in | Confirm the user is a workspace member. If logs show permission errors for membership or context reads, check the Data API and [database permissions](#database-permissions), then apply any pending migrations. Do not create another account to work around a grants error. |
| Invite links return to the wrong host | Check that `NEXT_PUBLIC_APP_URL` matches the Supabase Site URL and that the full `/invite` URL is in Supabase's redirect allowlist. |
| AI session does not stream | Check the server logs and that the production environment has a valid Anthropic API key with access to the model in [`lib/ai/client.ts`](../lib/ai/client.ts). |
| Remote MCP returns `401` or `403` | Check the URL and the `Authorization: Bearer <your-secret>` header. A valid read-only token cannot call tools outside the allowlist. |
| The monthly job returns HTTP 200 but does not run | Inspect the response and logs. Without `CRON_SECRET` in production, the route returns an error body with HTTP 200 and skips the report. |

### Database permissions

For a Supabase-backed deployment, middleware checks membership and active context through the Data API. Migration [`0009_grant_middleware_reads`](../prisma/migrations/0009_grant_middleware_reads/migration.sql) grants `service_role` read access to `team_members` and `context_versions`. Migration [`0009a_row_level_security`](../prisma/migrations/0009a_row_level_security/migration.sql) enables row-level security without adding policies for browser roles.

Run migrations as the table owner (usually `postgres` on Supabase). For Prisma at runtime, use the owner or a role that already has the necessary table privileges and bypasses row-level security. The Supabase service role bypasses RLS; the public `anon` key does not. Do not change the RLS policies or expose the service-role key to fix a login problem.

### Remote MCP behind a reverse proxy

If you run the built app with `npm run start` on your own Node.js host, place it behind an HTTPS reverse proxy before exposing MCP. To enable the failed-authentication throttle, set `MCP_TRUST_PROXY_HEADERS=true` only if the proxy overwrites client IP headers. For example, inside an nginx HTTPS server block:

```nginx
location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_set_header X-Forwarded-For $remote_addr;
    proxy_set_header X-Real-IP $remote_addr;
}
```

Do not append to a caller's `X-Forwarded-For` header. Prevent clients from bypassing the proxy and reaching the app directly. Without a trusted client address, Quiver does not throttle failed tokens. When an address is available, a client that has made 30 failed requests in the current minute gets `429` for further failed requests during that minute. Valid tokens are not blocked by this throttle.
