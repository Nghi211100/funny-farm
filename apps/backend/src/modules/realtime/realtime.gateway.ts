import {
  ConnectedSocket,
  MessageBody,
  OnGatewayConnection,
  OnGatewayDisconnect,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { JwtService } from '@nestjs/jwt';
import { RedisService } from '../../common/redis/redis.service';
import { JwtPayload } from '@funny-farm/shared';

@WebSocketGateway({ cors: { origin: '*' }, namespace: '/game' })
export class RealtimeGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer() server!: Server;

  constructor(
    private readonly jwt: JwtService,
    private readonly redis: RedisService,
  ) {
    this.redis.subscribe('farm:update', (msg) => {
      const data = JSON.parse(msg);
      this.server.emit('farm:update', data);
    });
    this.redis.subscribe('chat:message', (msg) => {
      this.server.emit('chat:message', JSON.parse(msg));
    });
    this.redis.subscribe('trade:update', (msg) => {
      this.server.emit('trade:update', JSON.parse(msg));
    });
    this.redis.subscribe('world:event', (msg) => {
      this.server.emit('world:event', JSON.parse(msg));
    });
  }

  async handleConnection(client: Socket) {
    try {
      const token =
        client.handshake.auth?.token ??
        client.handshake.headers.authorization?.replace('Bearer ', '');
      const payload = this.jwt.verify<JwtPayload>(token, {
        secret: process.env.JWT_SECRET ?? 'dev-secret-change-in-prod',
      });
      client.data.user = payload;
      client.join(`user:${payload.sub}`);
      this.redis.client.sadd('online:users', payload.sub);
      this.server.emit('presence:update', { userId: payload.sub, isOnline: true });
    } catch {
      client.disconnect();
    }
  }

  async handleDisconnect(client: Socket) {
    const user = client.data.user as JwtPayload | undefined;
    if (user) {
      await this.redis.client.srem('online:users', user.sub);
      this.server.emit('presence:update', { userId: user.sub, isOnline: false });
    }
  }

  @SubscribeMessage('farm:subscribe')
  farmSubscribe(@ConnectedSocket() client: Socket, @MessageBody() data: { farmId: string }) {
    client.join(`farm:${data.farmId}`);
    return { ok: true };
  }

  @SubscribeMessage('chat:send')
  chatSend(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { channel: string; content: string; guildId?: string },
  ) {
    const user = client.data.user as JwtPayload;
    const event = {
      id: crypto.randomUUID(),
      senderId: user.sub,
      channel: data.channel,
      content: data.content,
      createdAt: new Date().toISOString(),
    };
    this.redis.publish('chat:message', event);
    if (data.channel === 'GUILD' && data.guildId) {
      this.server.to(`guild:${data.guildId}`).emit('chat:message', event);
    } else {
      this.server.emit('chat:message', event);
    }
    return event;
  }

  @SubscribeMessage('trade:offer')
  tradeOffer(@ConnectedSocket() client: Socket, @MessageBody() data: Record<string, unknown>) {
    const user = client.data.user as JwtPayload;
    this.server.to(`user:${data.targetUserId}`).emit('trade:offer', { ...data, senderId: user.sub });
    return { ok: true };
  }

  @SubscribeMessage('visit:farm')
  visitFarm(@ConnectedSocket() client: Socket, @MessageBody() data: { friendUserId: string }) {
    client.join(`farm:visit:${data.friendUserId}`);
    return { ok: true };
  }

  @SubscribeMessage('guild:join-room')
  guildRoom(@ConnectedSocket() client: Socket, @MessageBody() data: { guildId: string }) {
    client.join(`guild:${data.guildId}`);
    return { ok: true };
  }
}
