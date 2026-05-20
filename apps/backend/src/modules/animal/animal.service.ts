import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class AnimalService {
  constructor(private readonly prisma: PrismaService) {}

  list(farmId: string) {
    return this.prisma.animal.findMany({ where: { farmId }, include: { item: true } });
  }

  feed(animalId: string) {
    return this.prisma.animal.update({
      where: { id: animalId },
      data: { happiness: 100, fedAt: new Date() },
    });
  }
}
