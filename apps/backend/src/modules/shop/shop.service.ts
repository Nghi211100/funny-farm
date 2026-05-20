import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { RedisService } from '../../common/redis/redis.service';

@Injectable()
export class ShopService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService,
  ) {}

  async listings(type?: 'daily' | 'special' | 'limited') {
    const now = new Date();
    return this.prisma.shopListing.findMany({
      where: {
        isActive: true,
        OR: [{ startsAt: null }, { startsAt: { lte: now } }],
        AND: [{ OR: [{ endsAt: null }, { endsAt: { gte: now } }] }],
        ...(type === 'daily' ? { item: { isDaily: true } } : {}),
        ...(type === 'limited' ? { item: { isLimited: true } } : {}),
      },
      include: { item: true },
    });
  }

  async buy(userId: string, itemId: string, quantity: number) {
    const lock = `shop:buy:${userId}`;
    if (!(await this.redis.acquireLock(lock))) throw new BadRequestException('Busy');
    try {
      const listing = await this.prisma.shopListing.findFirst({
        where: { itemId, isActive: true },
        include: { item: true },
      });
      if (!listing) throw new BadRequestException('Item not available');
      if (listing.stock !== null && listing.stock < quantity) {
        throw new BadRequestException('Out of stock');
      }
      const total = listing.price * quantity;
      const user = await this.prisma.user.findUnique({ where: { id: userId } });
      if (!user || user.coins < total) throw new BadRequestException('Insufficient coins');

      await this.prisma.user.update({
        where: { id: userId },
        data: { coins: { increment: -total } },
      });
      if (listing.stock !== null) {
        await this.prisma.shopListing.update({
          where: { id: listing.id },
          data: { stock: listing.stock - quantity },
        });
      }
      await this.prisma.inventory.upsert({
        where: { userId_itemId: { userId, itemId } },
        create: { userId, itemId, quantity },
        update: { quantity: { increment: quantity } },
      });
      return { success: true, coinsSpent: total };
    } finally {
      await this.redis.releaseLock(lock);
    }
  }

  async sell(userId: string, inventoryItemId: string, quantity: number) {
    const inv = await this.prisma.inventory.findFirst({
      where: { id: inventoryItemId, userId },
      include: { item: true },
    });
    if (!inv || inv.quantity < quantity) throw new BadRequestException('Insufficient items');
    const sellPrice = (inv.item.sellPrice ?? 1) * quantity;
    await this.prisma.inventory.update({
      where: { id: inv.id },
      data: { quantity: inv.quantity - quantity },
    });
    await this.prisma.user.update({
      where: { id: userId },
      data: { coins: { increment: sellPrice } },
    });
    return { success: true, coinsEarned: sellPrice };
  }
}
