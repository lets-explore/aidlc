# Multi-stage build:
# 1) ui-build: build frontend (from ./ui)
# 2) server-deps: install production server deps (from ./engine)
# 3) server-build: build server (TypeScript) and copy ui build into server public folder
# 4) final: small runtime image with built server + production node_modules + static UI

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
# 2) Prepare server (install production deps)
####################################
FROM node:18 AS server-deps
WORKDIR /app/engine
COPY engine/package*.json ./
# Install production dependencies only
RUN npm ci --only=production

####################################
# 3) Build server (typescript) and include UI
####################################
FROM node:18 AS server-build
WORKDIR /app/engine
# copy server source & build files
COPY --from=server-deps /app/engine/node_modules ./node_modules
COPY engine/ .
# copy built UI into the server's public/static folder (adjust target path to your server)
COPY --from=ui-builder /app/ui/dist ./public

# Build server (adjust script name if different)
RUN npm run build

####################################
# 4) Final runtime image
####################################
FROM node:18-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production

# copy built server and production node_modules and package.json for runtime metadata
COPY --from=server-build /app/engine/dist ./dist
COPY --from=server-build /app/engine/node_modules ./node_modules
COPY --from=server-build /app/engine/package.json ./package.json
# if your server starts from dist/index.js
EXPOSE 3000
CMD ["node", "dist/index.js"]
