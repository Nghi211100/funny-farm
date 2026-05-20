import { Body, Controller, Param, Post, UseGuards } from '@nestjs/common';
import { IsArray, IsBoolean, IsInt, IsOptional, IsUUID } from 'class-validator';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { JwtPayload } from '@funny-farm/shared';
import { TradeService } from './trade.service';

class OfferBody {
  @IsUUID() targetUserId!: string;
  @IsArray() offeredItems!: string[];
  @IsArray() requestedItems!: string[];
  @IsOptional() @IsInt() offeredCoins?: number;
  @IsOptional() @IsInt() requestedCoins?: number;
}

class RespondBody {
  @IsBoolean() accept!: boolean;
}

@Controller('trade')
@UseGuards(JwtAuthGuard)
export class TradeController {
  constructor(private readonly trade: TradeService) {}

  @Post('offer')
  offer(@CurrentUser() user: JwtPayload, @Body() body: OfferBody) {
    return this.trade.create(user.sub, body);
  }

  @Post(':id/respond')
  respond(@Param('id') id: string, @CurrentUser() user: JwtPayload, @Body() body: RespondBody) {
    return this.trade.respond(id, user.sub, body.accept);
  }
}
