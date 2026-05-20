import { Controller, Get } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service';
import { RedisService } from './redis/redis.service';

@Controller('health')
export class HealthController {
  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService,
  ) {}

  @Get()
  async check() {
    let db = 'ok';
    let cache = 'ok';
    try {
      await this.prisma.$queryRaw`SELECT 1`;
    } catch {
      db = 'error';
    }
    try {
      await this.redis.client.ping();
    } catch {
      cache = 'error';
    }
    return {
      status: db === 'ok' && cache === 'ok' ? 'healthy' : 'degraded',
      services: { database: db, redis: cache },
      timestamp: new Date().toISOString(),
    };
  }
}
