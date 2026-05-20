import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { IsEnum, IsOptional, IsString, IsUUID, MaxLength } from 'class-validator';
import { ChatChannel } from '@funny-farm/shared';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { JwtPayload } from '@funny-farm/shared';
import { ChatService } from './chat.service';

class SendBody {
  @IsEnum(ChatChannel) channel!: ChatChannel;
  @IsString() @MaxLength(500) content!: string;
  @IsOptional() @IsUUID() guildId?: string;
  @IsOptional() @IsUUID() recipientId?: string;
}

@Controller('chat')
@UseGuards(JwtAuthGuard)
export class ChatController {
  constructor(private readonly chat: ChatService) {}

  @Get('history')
  history(@Query('channel') channel: ChatChannel) {
    return this.chat.history(channel);
  }

  @Post('send')
  send(@CurrentUser() user: JwtPayload, @Body() body: SendBody) {
    return this.chat.send(user.sub, body.channel, body.content, body.guildId, body.recipientId);
  }
}
