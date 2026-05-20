import { Injectable } from '@nestjs/common';
import { ChatChannel } from '@funny-farm/shared';
import { PrismaService } from '../../common/prisma/prisma.service';
import { RedisService } from '../../common/redis/redis.service';

@Injectable()
export class ChatService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService,
  ) {}

  async send(senderId: string, channel: ChatChannel, content: string, guildId?: string, recipientId?: string) {
    const msg = await this.prisma.chatMessage.create({
      data: { senderId, channel, content, guildId, recipientId },
      include: { sender: { select: { id: true, displayName: true } } },
    });
    this.redis.publish('chat:message', {
      id: msg.id,
      senderId: msg.senderId,
      senderName: msg.sender.displayName,
      channel,
      content,
      createdAt: msg.createdAt.toISOString(),
    });
    return msg;
  }

  history(channel: ChatChannel, limit = 50) {
    return this.prisma.chatMessage.findMany({
      where: { channel },
      orderBy: { createdAt: 'desc' },
      take: limit,
      include: { sender: { select: { id: true, displayName: true, avatarUrl: true } } },
    });
  }
}
