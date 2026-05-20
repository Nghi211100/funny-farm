import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { RedisService } from '../../common/redis/redis.service';

@Injectable()
export class WorldService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService,
  ) {}

  activeEvents() {
    const now = new Date();
    return this.prisma.worldEvent.findMany({
      where: { isActive: true, startsAt: { lte: now }, endsAt: { gte: now } },
    });
  }

  broadcastEvent(eventId: string) {
    return this.prisma.worldEvent.findUnique({ where: { id: eventId } }).then((e) => {
      if (e) this.redis.publish('world:event', e);
      return e;
    });
  }
}
