# syntax=docker/dockerfile:1
FROM node:24-bookworm-slim AS base
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1

FROM base AS dependencies
RUN npm install --global pnpm@11.21.0
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

# Runs database migrations separately from the website build.
FROM dependencies AS migrations
COPY . .
ENV NODE_ENV=production
CMD ["pnpm", "payload", "migrate"]

FROM dependencies AS builder
COPY . .
ENV NODE_ENV=production
# Only public values go into build arguments. Secrets use the mount below.
ARG NEXT_PUBLIC_SERVER_URL
ARG NEXT_PUBLIC_TURNSTILE_SITE_KEY
ENV NEXT_PUBLIC_SERVER_URL=$NEXT_PUBLIC_SERVER_URL
ENV NEXT_PUBLIC_TURNSTILE_SITE_KEY=$NEXT_PUBLIC_TURNSTILE_SITE_KEY
# PostgreSQL must be running and restored before this Linux VPS build.
RUN --mount=type=secret,id=production_env,required=true node docker/build.mjs

FROM base AS runner
ENV NODE_ENV=production \
    PORT=3000 \
    HOSTNAME=0.0.0.0 \
    MEDIA_DIR=/app/public/media
COPY --from=builder --chown=node:node /app/.next/standalone ./
COPY --from=builder --chown=node:node /app/.next/static ./.next/static
COPY --from=builder --chown=node:node /app/public ./public
RUN mkdir -p /app/public/media /app/.next/cache \
    && chown -R node:node /app/public/media /app/.next
USER node
EXPOSE 3000
CMD ["node", "server.js"]
