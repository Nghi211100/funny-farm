# Funny Farm

Production-oriented monorepo for a mobile MMORPG farm game — NestJS backend, Expo mobile client, PostgreSQL, Redis, Socket.io.

## Project structure

```
apps/mobile      — React Native (Expo), Zustand, React Query, Reanimated, Skia, socket.io-client
apps/backend     — NestJS, Prisma, JWT, Socket.io
packages/shared  — Shared types & DTOs
.stitch/         — Stitch design system & UI loop (PROMPT 8)
docker/          — docker-compose (postgres, redis, api, nginx)
```

## Prerequisites

- Node.js 20+
- pnpm 9+
- Docker Desktop (for local DB/Redis)
- Expo Go or Android emulator (mobile)

## Quick start

### 1. Install dependencies

```bash
cd D:/Git-Repositories/funny-farm
pnpm install
```

### 2. Start infrastructure

```bash
pnpm docker:up
# or: docker compose -f docker/docker-compose.yml up -d
```

### 3. Backend setup

```bash
cp apps/backend/.env.example apps/backend/.env
pnpm prisma:generate
pnpm prisma:migrate
cd apps/backend && npx ts-node prisma/seed.ts
pnpm dev:backend
```

API: http://localhost:3001/api/v1/health

### 4. Mobile app

```bash
cp apps/mobile/.env.example apps/mobile/.env
# Android emulator: use http://10.0.2.2:3001 for API URL
pnpm dev:mobile
```

### Environment variables

| Variable | App | Description |
|----------|-----|-------------|
| `DATABASE_URL` | backend | PostgreSQL connection |
| `REDIS_URL` | backend | Redis connection |
| `JWT_SECRET` | backend | Signing secret (change in prod) |
| `EXPO_PUBLIC_API_URL` | mobile | REST API base |
| `EXPO_PUBLIC_SOCKET_URL` | mobile | Socket.io namespace URL |

See `.env.example` files — never commit real secrets.

## Build Android APK

See [docs/BUILD_APK.md](docs/BUILD_APK.md).

```bash
cd apps/mobile
eas build --platform android --profile preview
```

## Stitch UI loop

Design reference lives in `.stitch/DESIGN.md`. Continue the baton via `.stitch/next-prompt.md` and Stitch MCP `generate_screen_from_text`.

## Anti-cheat foundations

- Server-authoritative farm mutations (plant/water/harvest/unlock)
- Redis locks on concurrent actions
- Rate limiting on auth endpoints
- Session validation via Redis cache + JWT

## Architecture & scale

See [ARCHITECTURE.md](ARCHITECTURE.md) for microservice split plan.

## Database backups

See [docker/backups/README.md](docker/backups/README.md).
