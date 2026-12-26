FROM node:24-alpine AS build

WORKDIR /app
RUN npm install --global pnpm@9.15.0
COPY package.json pnpm-lock.yaml .npmrc ./
RUN pnpm install --frozen-lockfile --ignore-scripts
COPY . .
RUN pnpm rebuild && pnpm build

FROM node:24-alpine

WORKDIR /app
RUN apk add --no-cache curl jq supercronic tzdata \
  && mkdir -p .data/weather \
  && chown -R node:node .data
COPY --from=build /app/.output .output
COPY scripts scripts
COPY docker docker

ENV NODE_ENV=production
ENV TZ=Asia/Taipei
ENV PORT=3000

USER node
EXPOSE 3000
VOLUME /app/.data/weather
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s CMD curl --fail --silent --output /dev/null http://127.0.0.1:3000/api/weather
ENTRYPOINT ["/app/docker/entrypoint.sh"]
