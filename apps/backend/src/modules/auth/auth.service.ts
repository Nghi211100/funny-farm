import {
  BadRequestException,
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { v4 as uuidv4 } from 'uuid';
import { JwtPayload } from '@funny-farm/shared';
import { RedisService } from '../../common/redis/redis.service';
import { PrismaService } from '../../common/prisma/prisma.service';
import { UserRepository } from './user.repository';

const REFRESH_DAYS = 7;
const SESSION_TTL_SEC = REFRESH_DAYS * 24 * 60 * 60;

@Injectable()
export class AuthService {
  constructor(
    private readonly users: UserRepository,
    private readonly jwt: JwtService,
    private readonly redis: RedisService,
    private readonly prisma: PrismaService,
  ) {}

  async register(email: string, password: string, displayName: string) {
    const existing = await this.users.findByEmail(email);
    if (existing) throw new ConflictException('Email already registered');
    const passwordHash = await bcrypt.hash(password, 12);
    const user = await this.users.create({ email, passwordHash, displayName });
    await this.bootstrapFarm(user.id);
    return this.issueTokens(user.id, user.email ?? undefined, false);
  }

  async login(email: string, password: string) {
    const user = await this.users.findByEmail(email);
    if (!user?.passwordHash) throw new UnauthorizedException('Invalid credentials');
    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) throw new UnauthorizedException('Invalid credentials');
    await this.users.updateLastLogin(user.id);
    return this.issueTokens(user.id, user.email ?? undefined, user.isGuest);
  }

  async guestLogin(deviceId: string) {
    const displayName = `Farmer_${deviceId.slice(0, 6)}`;
    const user = await this.users.create({ displayName, isGuest: true });
    await this.bootstrapFarm(user.id);
    return this.issueTokens(user.id, undefined, true);
  }

  /** Google OAuth stub — wire Passport Google strategy in production */
  async googleLoginStub(googleId: string, email: string, displayName: string) {
    let user = await this.prisma.user.findUnique({ where: { googleId } });
    if (!user) {
      user = await this.users.create({ googleId, email, displayName });
      await this.bootstrapFarm(user.id);
    }
    return this.issueTokens(user.id, email, false);
  }

  async refresh(refreshToken: string) {
    const session = await this.users.findSession(refreshToken);
    if (!session || session.expiresAt < new Date()) {
      throw new UnauthorizedException('Invalid refresh token');
    }
    await this.redis.invalidateSession(session.id);
    await this.users.deleteSession(refreshToken);
    return this.issueTokens(
      session.user.id,
      session.user.email ?? undefined,
      session.user.isGuest,
    );
  }

  async logout(refreshToken: string, sessionId?: string) {
    await this.users.deleteSession(refreshToken).catch(() => undefined);
    if (sessionId) await this.redis.invalidateSession(sessionId);
    return { success: true };
  }

  private async issueTokens(userId: string, email: string | undefined, isGuest: boolean) {
    const sessionId = uuidv4();
    const refreshToken = uuidv4();
    const expiresAt = new Date(Date.now() + SESSION_TTL_SEC * 1000);
    await this.users.createSession(userId, refreshToken, expiresAt);
    await this.redis.cacheSession(sessionId, userId, SESSION_TTL_SEC);

    const payload: JwtPayload = { sub: userId, email, isGuest, sessionId };
    const accessToken = this.jwt.sign(payload);
    return {
      accessToken,
      refreshToken,
      expiresIn: 900,
      user: { id: userId, email, isGuest },
    };
  }

  private async bootstrapFarm(userId: string) {
    const farm = await this.prisma.farm.create({
      data: { userId, name: 'My Funny Farm' },
    });
    const plots = Array.from({ length: 9 }, (_, i) => ({
      farmId: farm.id,
      index: i,
      unlocked: i < 4,
      cropState: 'EMPTY',
    }));
    await this.prisma.plot.createMany({ data: plots });
    const starterSeeds = await this.prisma.item.findMany({
      where: { category: 'SEED' },
      take: 3,
    });
    for (const item of starterSeeds) {
      await this.prisma.inventory.create({
        data: { userId, itemId: item.id, quantity: 5 },
      });
    }
  }
}
