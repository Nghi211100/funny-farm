import { BadRequestException, Injectable } from '@nestjs/common';
import { GuildRole } from '@funny-farm/shared';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class GuildService {
  constructor(private readonly prisma: PrismaService) {}

  create(userId: string, name: string, description?: string) {
    return this.prisma.$transaction(async (tx) => {
      const guild = await tx.guild.create({ data: { name, description } });
      await tx.guildMember.create({
        data: { guildId: guild.id, userId, role: GuildRole.LEADER },
      });
      return guild;
    });
  }

  async join(userId: string, guildId: string) {
    const existing = await this.prisma.guildMember.findUnique({ where: { userId } });
    if (existing) throw new BadRequestException('Already in a guild');
    return this.prisma.guildMember.create({
      data: { guildId, userId, role: GuildRole.MEMBER },
    });
  }

  list() {
    return this.prisma.guild.findMany({
      include: { members: { include: { user: { select: { id: true, displayName: true } } } } },
      take: 50,
    });
  }
}
