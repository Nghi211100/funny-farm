import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { CropState } from '@funny-farm/shared';

@Injectable()
export class FarmRepository {
  constructor(private readonly prisma: PrismaService) {}

  findByUserId(userId: string) {
    return this.prisma.farm.findUnique({
      where: { userId },
      include: { plots: { orderBy: { index: 'asc' } }, animals: true },
    });
  }

  findPlot(plotId: string, userId: string) {
    return this.prisma.plot.findFirst({
      where: { id: plotId, farm: { userId } },
      include: { farm: true },
    });
  }

  updatePlot(
    plotId: string,
    data: {
      cropState?: CropState;
      seedItemId?: string | null;
      plantedAt?: Date | null;
      growsAt?: Date | null;
      wateredAt?: Date | null;
      unlocked?: boolean;
    },
  ) {
    return this.prisma.plot.update({ where: { id: plotId }, data });
  }

  unlockPlot(farmId: string, index: number) {
    return this.prisma.plot.updateMany({
      where: { farmId, index },
      data: { unlocked: true },
    });
  }
}
