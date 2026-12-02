# Security

## Reporting a vulnerability

Report security issues privately through GitHub: **Security → Report a vulnerability** on this repository. Please don't open a public issue.

Include what you found, how to reproduce it, and which deployment it affects (self-hosted, local development, or both). You'll get an acknowledgement and a plan for a fix.

## Scope

In scope: anything in this repository that could let someone read or change workspace data without authorization. That includes authentication and bearer-token checks on `/api/mcp`, the read-only token allowlist in `mcp/lib/read-only-tools.ts`, the public Content API returning unpublished content, the cron route, and secrets appearing in logs or responses.

Out of scope: the hosted Quiver product at quivergtm.dev, which is a separate deployment. Report issues with it through the same private channel.

## Secrets

Keep `DATABASE_URL`, `DIRECT_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `ANTHROPIC_API_KEY`, `MCP_AUTH_SECRET`, `MCP_READONLY_SECRET`, `CRON_SECRET`, `QUIVER_SHARE_SECRET`, and `GITHUB_TOKEN` private. If a provider credential may have been exposed, revoke or rotate it with the provider. For an app-generated secret, generate a new value. Update your deployment environment and redeploy.
