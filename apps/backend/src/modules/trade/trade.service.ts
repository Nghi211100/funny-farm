import { BadRequestException, Injectable } from '@nestjs/common';
import { TradeStatus } from '@funny-farm/shared';
import { PrismaService } from '../../common/prisma/prisma.service';
import { RedisService } from '../../common/redis/redis.service';

@Injectable()
export class TradeService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService,
  ) {}

  create(senderId: string, dto: {
    targetUserId: string;
    offeredItems: string[];
    requestedItems: string[];
    offeredCoins?: number;
    requestedCoins?: number;
  }) {
    return this.prisma.trade.create({
      data: {
        senderId,
        receiverId: dto.targetUserId,
        offeredItems: dto.offeredItems,
        requestedItems: dto.requestedItems,
        offeredCoins: dto.offeredCoins ?? 0,
        requestedCoins: dto.requestedCoins ?? 0,
        status: TradeStatus.PENDING,
      },
    });
  }

  async respond(tradeId: string, userId: string, accept: boolean) {
    const lock = `trade:${tradeId}`;
    if (!(await this.redis.acquireLock(lock))) throw new BadRequestException('Busy');
    try {
      const trade = await this.prisma.trade.findUnique({ where: { id: tradeId } });
      if (!trade || trade.receiverId !== userId) throw new BadRequestException('Invalid trade');
      const status = accept ? TradeStatus.COMPLETED : TradeStatus.REJECTED;
      const updated = await this.prisma.trade.update({
        where: { id: tradeId },
        data: { status },
      });
      this.redis.publish('trade:update', { tradeId, status });
      return updated;
    } finally {
      await this.redis.releaseLock(lock);
    }
  }
}
