FROM node:20-slim AS build

WORKDIR /app

COPY package.json package-lock.json tsconfig.json jest.config.js ./
COPY src ./src
COPY tests ./tests
COPY plugins ./plugins

RUN npm ci
RUN npm run build

FROM node:20-slim AS runtime

WORKDIR /app
ENV NODE_ENV=production

COPY package.json package-lock.json ./
RUN npm ci --omit=dev

COPY --from=build /app/dist ./dist
COPY plugins ./plugins

EXPOSE 3000

CMD ["node", "dist/src/api/server.js"]
