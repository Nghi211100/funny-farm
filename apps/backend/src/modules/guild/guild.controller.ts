import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { IsOptional, IsString, MinLength } from 'class-validator';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { JwtPayload } from '@funny-farm/shared';
import { GuildService } from './guild.service';

class CreateGuildBody {
  @IsString() @MinLength(3) name!: string;
  @IsOptional() @IsString() description?: string;
}

@Controller('guild')
@UseGuards(JwtAuthGuard)
export class GuildController {
  constructor(private readonly guild: GuildService) {}

  @Get()
  list() {
    return this.guild.list();
  }

  @Post()
  create(@CurrentUser() user: JwtPayload, @Body() body: CreateGuildBody) {
    return this.guild.create(user.sub, body.name, body.description);
  }

  @Post(':id/join')
  join(@CurrentUser() user: JwtPayload, @Param('id') id: string) {
    return this.guild.join(user.sub, id);
  }
}
