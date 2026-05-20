# Funny Farm — Architecture & Scale Plan

## Current Monolith (v1)

```
apps/mobile (Expo) ──REST/WS──► apps/backend (NestJS)
                                      │
                              PostgreSQL + Redis
```

All domains live in one NestJS process with modular boundaries.

## Microservice Split (Future)

| Service | Responsibility | Data owned |
|---------|----------------|------------|
| **auth-service** | Register, login, JWT, sessions, OAuth | users, sessions |
| **farm-service** | Plots, crops, timers, harvest | farms, plots, crops |
| **economy-service** | Inventory, shop, coins, items | inventory, items, shop_listings |
| **social-service** | Friends, visits, gifts | friends |
| **trade-service** | P2P trades, validation | trades |
| **guild-service** | Guilds, roles, guild chat rooms | guilds, guild_members |
| **chat-service** | Global/DM chat, moderation | chat_messages |
| **world-service** | World events, bonuses | world_events |
| **leaderboard-service** | Rankings, seasons | leaderboard_entries |
| **realtime-gateway** | Socket.io edge, Redis pub/sub fanout | none (stateless) |
| **admin-service** | Ops, bans, economy tuning | audit logs |

## Event Bus

Use Redis Streams or NATS between services:

- `farm.plot.ready` → notify realtime gateway
- `economy.purchase` → analytics
- `social.friend.added` → push notification service

## Anti-Cheat (cross-cutting)

- All mutations server-authoritative
- Redis distributed locks per user/action
- Rate limits via Nest Throttler + Redis counters
- Validate inventory/coins on every trade and shop buy

## Co-op (future)

Structure `world:coop:session` rooms in realtime gateway; farm-service allocates shared instanced plots.
