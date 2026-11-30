# Build context is the repository root (see cloudbuild.yaml), so the workspace
# lockfile is used and the image is reproducible.
FROM node:22-slim AS build
RUN corepack enable
WORKDIR /repo
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY services/beacon/package.json services/beacon/
RUN pnpm install --frozen-lockfile --filter beacon
COPY services/beacon services/beacon
RUN pnpm --filter beacon build && pnpm --filter beacon --prod deploy /out --legacy

FROM node:22-slim
ENV NODE_ENV=production
WORKDIR /app
COPY --from=build /out .
USER node
EXPOSE 8080
CMD ["node", "dist/server.js"]
