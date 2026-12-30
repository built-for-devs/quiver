# syntax=docker/dockerfile:1
#
# Quiver as one container image. Railway builds this file automatically; Fly.io,
# Render, Coolify, Dokku and any Docker host run the same image.
# Guide: docs/self-hosting.md#docker
#
# The image has three commands (docker/entrypoint.sh):
#   quiver start            the web app (default)
#   quiver migrate          apply database migrations (prisma migrate deploy)
#   quiver cron <job>       run a scheduled job once, e.g. pattern-report
#
# Next.js writes NEXT_PUBLIC_* values into the browser bundle at build time, so
# pass them as build arguments. Railway does this for you from the service's
# variables. Everything else is read at runtime from the container's
# environment.

ARG NODE_VERSION=24

FROM node:${NODE_VERSION}-bookworm-slim AS base
# Prisma's query and schema engines link against OpenSSL.
RUN apt-get update \
  && apt-get install -y --no-install-recommends openssl ca-certificates \
  && rm -rf /var/lib/apt/lists/*
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1

FROM base AS deps
COPY package.json package-lock.json ./
RUN npm ci

FROM base AS builder
ARG NEXT_PUBLIC_SUPABASE_URL
ARG NEXT_PUBLIC_SUPABASE_ANON_KEY
ARG NEXT_PUBLIC_APP_URL
ENV NEXT_PUBLIC_SUPABASE_URL=$NEXT_PUBLIC_SUPABASE_URL \
    NEXT_PUBLIC_SUPABASE_ANON_KEY=$NEXT_PUBLIC_SUPABASE_ANON_KEY \
    NEXT_PUBLIC_APP_URL=$NEXT_PUBLIC_APP_URL \
    NEXT_OUTPUT=standalone
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# The server-only values below exist only for this build step, as in CI:
# `next build` loads route modules but never connects to anything. The real
# values come from the container's environment at runtime.
RUN for name in NEXT_PUBLIC_SUPABASE_URL NEXT_PUBLIC_SUPABASE_ANON_KEY NEXT_PUBLIC_APP_URL; do \
      eval "value=\${$name}"; \
      if [ -z "$value" ]; then echo "Missing build argument $name. Pass --build-arg $name=... (see docs/self-hosting.md#docker)." >&2; exit 1; fi; \
    done \
  && DATABASE_URL=postgresql://build:build@localhost:5432/build \
     DIRECT_URL=postgresql://build:build@localhost:5432/build \
     SUPABASE_SERVICE_ROLE_KEY=build-only \
     ANTHROPIC_API_KEY=build-only \
     npm run build \
  && node -p "require('./node_modules/prisma/package.json').version" > .prisma-version

FROM base AS runner
ENV NODE_ENV=production \
    PORT=3000 \
    HOSTNAME=0.0.0.0
# The Prisma CLI, at the app's exact version, for `quiver migrate`. The
# standalone server does not include it.
COPY --from=builder /app/.prisma-version /tmp/.prisma-version
RUN npm install --global "prisma@$(cat /tmp/.prisma-version)" && npm cache clean --force

COPY --from=builder --chown=node:node /app/.next/standalone ./
COPY --from=builder --chown=node:node /app/.next/static ./.next/static
COPY --from=builder --chown=node:node /app/prisma ./prisma
COPY --from=builder --chown=node:node /app/scripts/cron-trigger.mjs /app/scripts/run-cron.mjs ./scripts/
COPY --chmod=755 docker/entrypoint.sh /usr/local/bin/quiver

USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:'+(process.env.PORT||3000)+'/api/health').then(r=>process.exit(r.ok?0:1),()=>process.exit(1))"
ENTRYPOINT ["quiver"]
CMD ["start"]
