import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CropState } from '@funny-farm/shared';
import { RedisService } from '../../common/redis/redis.service';
import { PrismaService } from '../../common/prisma/prisma.service';
import { FarmRepository } from './farm.repository';

const UNLOCK_COSTS: Record<number, number> = { 4: 100, 5: 250, 6: 500, 7: 1000, 8: 2000 };

@Injectable()
export class FarmService {
  constructor(
    private readonly farmRepo: FarmRepository,
    private readonly prisma: PrismaService,
    private readonly redis: RedisService,
  ) {}

  async getFarm(userId: string) {
    const farm = await this.farmRepo.findByUserId(userId);
    if (!farm) throw new NotFoundException('Farm not found');
    await this.syncGrowingPlots(farm.id, farm.plots);
    return this.farmRepo.findByUserId(userId);
  }

  async plant(userId: string, plotId: string, seedItemId: string) {
    const lockKey = `farm:plant:${userId}:${plotId}`;
    if (!(await this.redis.acquireLock(lockKey))) {
      throw new BadRequestException('Action in progress');
    }
    try {
      const plot = await this.farmRepo.findPlot(plotId, userId);
      if (!plot) throw new NotFoundException('Plot not found');
      if (!plot.unlocked) throw new ForbiddenException('Plot locked');
      if (plot.cropState !== CropState.EMPTY) {
        throw new BadRequestException('Plot not empty');
      }

      const inv = await this.prisma.inventory.findFirst({
        where: { userId, itemId: seedItemId, quantity: { gt: 0 } },
        include: { item: { include: { crop: true } } },
      });
      if (!inv?.item.crop) throw new BadRequestException('Invalid seed');

      const growsAt = new Date(Date.now() + inv.item.crop.growSeconds * 1000);
      await this.prisma.inventory.update({
        where: { id: inv.id },
        data: { quantity: inv.quantity - 1 },
      });
      await this.farmRepo.updatePlot(plotId, {
        cropState: CropState.PLANTED,
        seedItemId,
        plantedAt: new Date(),
        growsAt,
        wateredAt: null,
      });
      await this.scheduleGrowth(plotId, inv.item.crop.growSeconds);
      return this.farmRepo.findPlot(plotId, userId);
    } finally {
      await this.redis.releaseLock(lockKey);
    }
  }

  async water(userId: string, plotId: string) {
    const plot = await this.farmRepo.findPlot(plotId, userId);
    if (!plot) throw new NotFoundException('Plot not found');
    if (![CropState.PLANTED, CropState.GROWING].includes(plot.cropState as CropState)) {
      throw new BadRequestException('Cannot water this plot');
    }
    const bonus = 0.9;
    const growsAt = plot.growsAt
      ? new Date(plot.growsAt.getTime() - (plot.growsAt.getTime() - Date.now()) * (1 - bonus))
      : null;
    return this.farmRepo.updatePlot(plotId, {
      cropState: CropState.GROWING,
      wateredAt: new Date(),
      growsAt,
    });
  }

  async harvest(userId: string, plotId: string) {
    const lockKey = `farm:harvest:${userId}:${plotId}`;
    if (!(await this.redis.acquireLock(lockKey))) {
      throw new BadRequestException('Action in progress');
    }
    try {
      const plot = await this.farmRepo.findPlot(plotId, userId);
      if (!plot) throw new NotFoundException('Plot not found');
      if (plot.cropState !== CropState.READY) {
        throw new BadRequestException('Crop not ready');
      }
      const crop = plot.seedItemId
        ? await this.prisma.crop.findFirst({ where: { itemId: plot.seedItemId } })
        : null;

      if (crop) {
        const harvestItem = await this.prisma.item.findFirst({
          where: { slug: crop.name.toLowerCase().replace(/\s/g, '-') + '-harvest' },
        });
        if (harvestItem) {
          await this.prisma.inventory.upsert({
            where: { userId_itemId: { userId, itemId: harvestItem.id } },
            create: { userId, itemId: harvestItem.id, quantity: 1 },
            update: { quantity: { increment: 1 } },
          });
        }
        await this.prisma.user.update({
          where: { id: userId },
          data: { coins: { increment: crop.harvestCoins } },
        });
        await this.prisma.farm.update({
          where: { id: plot.farmId },
          data: { xp: { increment: crop.harvestXp } },
        });
      }

      return this.farmRepo.updatePlot(plotId, {
        cropState: CropState.EMPTY,
        seedItemId: null,
        plantedAt: null,
        growsAt: null,
        wateredAt: null,
      });
    } finally {
      await this.redis.releaseLock(lockKey);
    }
  }

  async unlockPlot(userId: string, plotIndex: number) {
    const farm = await this.farmRepo.findByUserId(userId);
    if (!farm) throw new NotFoundException('Farm not found');
    const cost = UNLOCK_COSTS[plotIndex];
    if (cost === undefined) throw new BadRequestException('Invalid plot index');

    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user || user.coins < cost) throw new BadRequestException('Insufficient coins');

    await this.prisma.user.update({
      where: { id: userId },
      data: { coins: { increment: -cost } },
    });
    await this.farmRepo.unlockPlot(farm.id, plotIndex);
    return this.getFarm(userId);
  }

  private async scheduleGrowth(plotId: string, growSeconds: number) {
    const key = `crop:timer:${plotId}`;
    await this.redis.client.setex(key, growSeconds, 'growing');
    setTimeout(async () => {
      const plot = await this.prisma.plot.findUnique({ where: { id: plotId } });
      if (plot && [CropState.PLANTED, CropState.GROWING].includes(plot.cropState as CropState)) {
        await this.farmRepo.updatePlot(plotId, { cropState: CropState.READY });
        this.redis.publish('farm:update', { plotId, cropState: CropState.READY });
      }
    }, growSeconds * 1000);
  }

  private async syncGrowingPlots(farmId: string, plots: { id: string; cropState: string; growsAt: Date | null }[]) {
    const now = Date.now();
    for (const plot of plots) {
      if (
        plot.growsAt &&
        plot.growsAt.getTime() <= now &&
        [CropState.PLANTED, CropState.GROWING].includes(plot.cropState as CropState)
      ) {
        await this.farmRepo.updatePlot(plot.id, { cropState: CropState.READY });
      }
    }
  }
}
