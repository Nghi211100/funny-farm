import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { RedisService } from '../../common/redis/redis.service';

@Injectable()
export class PlayerService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService,
  ) {}

  profile(userId: string) {
    return this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        displayName: true,
        avatarUrl: true,
        coins: true,
        gems: true,
        isGuest: true,
        farm: { include: { plots: true } },
        guildMember: { include: { guild: true } },
      },
    });
  }

  async friends(userId: string) {
    return this.prisma.friend.findMany({
      where: {
        OR: [{ initiatorId: userId }, { receiverId: userId }],
        status: 'ACCEPTED',
      },
      include: {
        initiator: { select: { id: true, displayName: true, avatarUrl: true } },
        receiver: { select: { id: true, displayName: true, avatarUrl: true } },
      },
    });
  }

  async addFriend(initiatorId: string, receiverId: string) {
    return this.prisma.friend.create({
      data: { initiatorId, receiverId, status: 'PENDING' },
    });
  }

  async onlineFriends(userId: string) {
    const friends = await this.friends(userId);
    const ids = friends.map((f) =>
      f.initiatorId === userId ? f.receiverId : f.initiatorId,
    );
    const online = await this.redis.client.smembers('online:users');
    return ids.filter((id) => online.includes(id));
  }
}
