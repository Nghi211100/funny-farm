import { Injectable, OnModuleDestroy } from '@nestjs/common';
import Redis from 'ioredis';

@Injectable()
export class RedisService implements OnModuleDestroy {
  readonly client: Redis;
  readonly pub: Redis;
  readonly sub: Redis;

  constructor() {
    const url = process.env.REDIS_URL ?? 'redis://localhost:6379';
    this.client = new Redis(url);
    this.pub = new Redis(url);
    this.sub = new Redis(url);
  }

  async onModuleDestroy() {
    await Promise.all([this.client.quit(), this.pub.quit(), this.sub.quit()]);
  }

  async acquireLock(key: string, ttlMs = 5000): Promise<boolean> {
    const result = await this.client.set(`lock:${key}`, '1', 'PX', ttlMs, 'NX');
    return result === 'OK';
  }

  async releaseLock(key: string): Promise<void> {
    await this.client.del(`lock:${key}`);
  }

  async cacheSession(sessionId: string, userId: string, ttlSec: number): Promise<void> {
    await this.client.setex(`session:${sessionId}`, ttlSec, userId);
  }

  async getCachedSession(sessionId: string): Promise<string | null> {
    return this.client.get(`session:${sessionId}`);
  }

  async invalidateSession(sessionId: string): Promise<void> {
    await this.client.del(`session:${sessionId}`);
  }

  publish(channel: string, payload: unknown): void {
    this.pub.publish(channel, JSON.stringify(payload));
  }

  subscribe(channel: string, handler: (msg: string) => void): void {
    this.sub.subscribe(channel);
    this.sub.on('message', (ch, msg) => {
      if (ch === channel) handler(msg);
    });
  }
}
