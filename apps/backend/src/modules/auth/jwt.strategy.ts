import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { JwtPayload } from '@funny-farm/shared';
import { RedisService } from '../../common/redis/redis.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly redis: RedisService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET ?? 'dev-secret-change-in-prod',
    });
  }

  async validate(payload: JwtPayload): Promise<JwtPayload> {
    const cached = await this.redis.getCachedSession(payload.sessionId);
    if (!cached || cached !== payload.sub) {
      throw new UnauthorizedException('Session expired');
    }
    return payload;
  }
}
