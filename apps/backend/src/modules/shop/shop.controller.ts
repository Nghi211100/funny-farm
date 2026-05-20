import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { IsInt, IsOptional, IsString, IsUUID, Min } from 'class-validator';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { JwtPayload } from '@funny-farm/shared';
import { ShopService } from './shop.service';

class BuyBody {
  @IsUUID() itemId!: string;
  @IsInt() @Min(1) quantity!: number;
}

class SellBody {
  @IsUUID() inventoryItemId!: string;
  @IsInt() @Min(1) quantity!: number;
}

@Controller('shop')
@UseGuards(JwtAuthGuard)
export class ShopController {
  constructor(private readonly shop: ShopService) {}

  @Get()
  listings(@Query('type') type?: 'daily' | 'special' | 'limited') {
    return this.shop.listings(type);
  }

  @Post('buy')
  buy(@CurrentUser() user: JwtPayload, @Body() body: BuyBody) {
    return this.shop.buy(user.sub, body.itemId, body.quantity);
  }

  @Post('sell')
  sell(@CurrentUser() user: JwtPayload, @Body() body: SellBody) {
    return this.shop.sell(user.sub, body.inventoryItemId, body.quantity);
  }
}
