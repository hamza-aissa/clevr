FROM node:24-bookworm-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
# Build-time placeholder is not used at runtime; runtime must supply its own secret.
RUN mkdir -p /app/data/media && PAYLOAD_SECRET=build-placeholder-not-for-runtime-00000000 DATABASE_URI=file:/app/data/build.db CMS_SCHEMA_PUSH=true npm run build

FROM node:24-bookworm-slim AS runtime
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 DATABASE_URI=file:/app/data/clevr.db CMS_MEDIA_DIR=/app/data/media
COPY --chown=node:node --from=build /app/package.json /app/package-lock.json ./
COPY --chown=node:node --from=build /app/node_modules ./node_modules
COPY --chown=node:node --from=build /app/.next ./.next
COPY --chown=node:node --from=build /app/app ./app
COPY --chown=node:node --from=build /app/components ./components
COPY --chown=node:node --from=build /app/scripts ./scripts
COPY --chown=node:node --from=build /app/payload.config.ts /app/tsconfig.json /app/next.config.mjs /app/seed.json ./
COPY --chown=node:node --from=build /app/migrations ./migrations
RUN mkdir -p /app/data/media && chown -R node:node /app/data
USER node
EXPOSE 3001
CMD ["sh","-c","npm run migrate && npm start"]
