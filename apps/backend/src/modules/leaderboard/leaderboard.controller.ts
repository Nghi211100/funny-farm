import { Controller, Get, Query } from '@nestjs/common';
import { LeaderboardMetric } from '@funny-farm/shared';
import { LeaderboardService } from './leaderboard.service';

@Controller('leaderboard')
export class LeaderboardController {
  constructor(private readonly leaderboard: LeaderboardService) {}

  @Get()
  top(@Query('metric') metric: LeaderboardMetric = LeaderboardMetric.FARM_LEVEL) {
    return this.leaderboard.top(metric);
  }
}
