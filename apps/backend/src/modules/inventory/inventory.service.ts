import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { RedisService } from '../../common/redis/redis.service';

@Injectable()
export class InventoryService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService,
  ) {}

  async list(userId: string, search?: string, category?: string) {
    const items = await this.prisma.inventory.findMany({
      where: {
        userId,
        quantity: { gt: 0 },
        item: {
          ...(category ? { category } : {}),
          ...(search ? { name: { contains: search, mode: 'insensitive' } } : {}),
        },
      },
      include: { item: true },
      orderBy: [{ slot: 'asc' }, { updatedAt: 'desc' }],
    });
    return items;
  }

  async sort(userId: string, order: { inventoryId: string; slot: number }[]) {
    const lock = `inventory:sort:${userId}`;
    if (!(await this.redis.acquireLock(lock))) throw new BadRequestException('Busy');
    try {
      await Promise.all(
        order.map((o) =>
          this.prisma.inventory.update({
            where: { id: o.inventoryId },
            data: { slot: o.slot },
          }),
        ),
      );
      return this.list(userId);
    } finally {
      await this.redis.releaseLock(lock);
    }
  }

  async gift(fromUserId: string, toUserId: string, inventoryItemId: string, quantity: number) {
    const lock = `inventory:gift:${fromUserId}`;
    if (!(await this.redis.acquireLock(lock))) throw new BadRequestException('Busy');
    try {
      const item = await this.prisma.inventory.findFirst({
        where: { id: inventoryItemId, userId: fromUserId },
      });
      if (!item || item.quantity < quantity) throw new BadRequestException('Insufficient items');
      await this.prisma.inventory.update({
        where: { id: item.id },
        data: { quantity: item.quantity - quantity },
      });
      await this.prisma.inventory.upsert({
        where: { userId_itemId: { userId: toUserId, itemId: item.itemId } },
        create: { userId: toUserId, itemId: item.itemId, quantity },
        update: { quantity: { increment: quantity } },
      });
      return { success: true };
    } finally {
      await this.redis.releaseLock(lock);
    }
  }
}
