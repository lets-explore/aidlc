# Multi-stage build:
# 1) ui-build: build frontend (from ./ui)
# 2) server-build: install deps (including dev), build server (TypeScript) and copy ui build into server public folder
# 3) final: small runtime image with built server + production node_modules + static UI

# Use BuildKit syntax for caching
# syntax=docker/dockerfile:1.4

####################################
# 1) Build UI
####################################
FROM node:18 AS ui-builder
WORKDIR /app/ui
# Copy only package metadata to leverage layer cache
COPY ui/package*.json ./ 
# If you use yarn/pnpm, change accordingly (copy lockfile etc)
RUN npm ci
COPY ui/ .
RUN npm run build

####################################
# 2) Build server (install deps including dev, build, then prune)
####################################
FROM node:18 AS server-build
WORKDIR /app/engine

# Copy package metadata and install all deps (dev + prod) so build tools like tsc are available
COPY engine/package*.json ./
RUN npm ci

# Copy server source
COPY engine/ .

# Copy built UI into the server's public/static folder (adjust target path to your server)
COPY --from=ui-builder /app/ui/dist ./public

# Build server (adjust script name if different)
RUN npm run build

# Remove devDependencies to leave only production deps for final image
RUN npm prune --production

####################################
# 3) Final runtime image
####################################
FROM node:18-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production

# copy built server and production node_modules and package.json for runtime metadata
COPY --from=server-build /app/engine/dist ./dist
COPY --from=server-build /app/engine/node_modules ./node_modules
COPY --from=server-build /app/engine/package.json ./package.json
COPY --from=server-build /app/engine/overlays ./overlays

# keys/ ships the license public key needed for offline verification at runtime
COPY --from=server-build /app/engine/keys ./keys

# if your server starts from dist/index.js
EXPOSE 3000
CMD ["node", "dist/index.js"]
