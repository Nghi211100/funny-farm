import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { PrismaModule } from './common/prisma/prisma.module';
import { RedisModule } from './common/redis/redis.module';
import { AuthModule } from './modules/auth/auth.module';
import { PlayerModule } from './modules/player/player.module';
import { FarmModule } from './modules/farm/farm.module';
import { CropModule } from './modules/crop/crop.module';
import { AnimalModule } from './modules/animal/animal.module';
import { InventoryModule } from './modules/inventory/inventory.module';
import { ShopModule } from './modules/shop/shop.module';
import { TradeModule } from './modules/trade/trade.module';
import { GuildModule } from './modules/guild/guild.module';
import { ChatModule } from './modules/chat/chat.module';
import { RealtimeModule } from './modules/realtime/realtime.module';
import { WorldModule } from './modules/world/world.module';
import { LeaderboardModule } from './modules/leaderboard/leaderboard.module';
import { AdminModule } from './modules/admin/admin.module';
import { HealthController } from './common/health.controller';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ThrottlerModule.forRoot([
      {
        ttl: parseInt(process.env.RATE_LIMIT_TTL ?? '60', 10) * 1000,
        limit: parseInt(process.env.RATE_LIMIT_MAX ?? '100', 10),
      },
    ]),
    PrismaModule,
    RedisModule,
    AuthModule,
    PlayerModule,
    FarmModule,
    CropModule,
    AnimalModule,
    InventoryModule,
    ShopModule,
    TradeModule,
    GuildModule,
    ChatModule,
    RealtimeModule,
    WorldModule,
    LeaderboardModule,
    AdminModule,
  ],
  controllers: [HealthController],
})
export class AppModule {}
