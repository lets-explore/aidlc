# Stage 1: Build React frontend
FROM node:20-alpine AS build-ui
WORKDIR /app/ui

# Copy package files
COPY ui/package*.json ./

# Install dependencies
RUN npm ci

# Copy source code
COPY ui/ .

# Build React app with Vite
RUN npm run build

# Stage 2: Build Node.js backend dependencies
FROM node:20-alpine AS build-engine
WORKDIR /app/engine

# Copy package files
COPY engine/package*.json ./

# Install production dependencies only
RUN npm ci --production

# Stage 3: Final runtime image
FROM node:20-alpine

WORKDIR /app

# Set environment
ENV NODE_ENV=production
ENV PORT=3000

# Copy built backend
COPY --from=build-engine /app/engine ./engine

# Copy compiled backend code (if using TypeScript)
COPY engine/dist ./engine/dist

# Copy built frontend
COPY --from=build-ui /app/ui/dist ./public

# Expose port
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3000/api/ping', (r) => {if (r.statusCode !== 200) throw new Error(r.statusCode)})"

# Start application
CMD ["node", "engine/dist/server.js"]
