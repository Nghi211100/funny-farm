import { Injectable } from '@nestjs/common';
import { LeaderboardMetric } from '@funny-farm/shared';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class LeaderboardService {
  constructor(private readonly prisma: PrismaService) {}

  async top(metric: LeaderboardMetric, season = 'default', limit = 100) {
    const entries = await this.prisma.leaderboardEntry.findMany({
      where: { metric, season },
      orderBy: { score: 'desc' },
      take: limit,
      include: { user: { select: { id: true, displayName: true, avatarUrl: true } } },
    });
    return entries.map((e, i) => ({
      rank: i + 1,
      userId: e.userId,
      displayName: e.user.displayName,
      score: e.score,
    }));
  }

  async updateScore(userId: string, metric: LeaderboardMetric, score: number) {
    return this.prisma.leaderboardEntry.upsert({
      where: { userId_metric_season: { userId, metric, season: 'default' } },
      create: { userId, metric, score },
      update: { score },
    });
  }
}
