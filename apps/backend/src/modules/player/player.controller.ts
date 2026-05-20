import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { IsUUID } from 'class-validator';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { JwtPayload } from '@funny-farm/shared';
import { PlayerService } from './player.service';

class FriendBody {
  @IsUUID() userId!: string;
}

@Controller('player')
@UseGuards(JwtAuthGuard)
export class PlayerController {
  constructor(private readonly player: PlayerService) {}

  @Get('me')
  me(@CurrentUser() user: JwtPayload) {
    return this.player.profile(user.sub);
  }

  @Get('friends')
  friends(@CurrentUser() user: JwtPayload) {
    return this.player.friends(user.sub);
  }

  @Get('friends/online')
  online(@CurrentUser() user: JwtPayload) {
    return this.player.onlineFriends(user.sub);
  }

  @Post('friends/add')
  addFriend(@CurrentUser() user: JwtPayload, @Body() body: FriendBody) {
    return this.player.addFriend(user.sub, body.userId);
  }
}
