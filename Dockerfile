
# Stage 1: Build
# Vite 8 necesita Node 20.19+ (el build del cliente falla con Node 18).
FROM node:22-alpine AS builder

RUN apk add --no-cache git

WORKDIR /app

ARG GITHUB_TOKEN
ARG BRANCH=master

RUN git clone --depth 1 --branch $BRANCH https://NicooRama:${GITHUB_TOKEN}@bitbucket.org/NicooRama/kaizen-record-fitness.git .

# Build client
WORKDIR /app/client

RUN npm ci --legacy-peer-deps

ARG VITE_AUTH0_DOMAIN
ARG VITE_AUTH0_CLIENT_ID
ARG VITE_AUTH0_AUDIENCE
ENV VITE_AUTH0_DOMAIN=$VITE_AUTH0_DOMAIN \
    VITE_AUTH0_CLIENT_ID=$VITE_AUTH0_CLIENT_ID \
    VITE_AUTH0_AUDIENCE=$VITE_AUTH0_AUDIENCE

RUN npm run build

# Build server
WORKDIR /app/server

RUN npm ci

RUN npm run build

# Stage 2: Production
FROM node:22-alpine AS production

WORKDIR /app

# Install server production dependencies only
COPY --from=builder /app/server/package.json /app/server/package-lock.json ./server/
RUN cd server && npm ci --omit=dev

# Copy compiled server
COPY --from=builder /app/server/dist ./server/dist

# Copy compiled client (served statically by the server)
COPY --from=builder /app/client/build ./client/build

WORKDIR /app/server

ENV NODE_ENV=production

EXPOSE 8080

CMD ["node", "dist/app.js"]
