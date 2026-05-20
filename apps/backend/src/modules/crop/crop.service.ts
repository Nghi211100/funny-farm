import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class CropService {
  constructor(private readonly prisma: PrismaService) {}

  catalog() {
    return this.prisma.crop.findMany({ include: { item: true } });
  }
}
