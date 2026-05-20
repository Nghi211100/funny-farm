import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { IsInt, IsString, IsUUID, Min } from 'class-validator';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { JwtPayload } from '@funny-farm/shared';
import { FarmService } from './farm.service';

class PlantBody {
  @IsUUID() plotId!: string;
  @IsUUID() seedItemId!: string;
}

class PlotBody {
  @IsUUID() plotId!: string;
}

class UnlockBody {
  @IsInt() @Min(0) plotIndex!: number;
}

@Controller('farm')
@UseGuards(JwtAuthGuard)
export class FarmController {
  constructor(private readonly farm: FarmService) {}

  @Get()
  getFarm(@CurrentUser() user: JwtPayload) {
    return this.farm.getFarm(user.sub);
  }

  @Get('visit/:friendId')
  visit(@Param('friendId') friendId: string) {
    return this.farm.getFarm(friendId);
  }

  @Post('plant')
  plant(@CurrentUser() user: JwtPayload, @Body() body: PlantBody) {
    return this.farm.plant(user.sub, body.plotId, body.seedItemId);
  }

  @Post('water')
  water(@CurrentUser() user: JwtPayload, @Body() body: PlotBody) {
    return this.farm.water(user.sub, body.plotId);
  }

  @Post('harvest')
  harvest(@CurrentUser() user: JwtPayload, @Body() body: PlotBody) {
    return this.farm.harvest(user.sub, body.plotId);
  }

  @Post('unlock')
  unlock(@CurrentUser() user: JwtPayload, @Body() body: UnlockBody) {
    return this.farm.unlockPlot(user.sub, body.plotIndex);
  }
}
