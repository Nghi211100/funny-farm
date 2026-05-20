import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { IsArray, IsInt, IsOptional, IsString, IsUUID, Min, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { JwtPayload } from '@funny-farm/shared';
import { InventoryService } from './inventory.service';

class SortItem {
  @IsUUID() inventoryId!: string;
  @IsInt() slot!: number;
}

class SortBody {
  @IsArray() @ValidateNested({ each: true }) @Type(() => SortItem) order!: SortItem[];
}

class GiftBody {
  @IsUUID() toUserId!: string;
  @IsUUID() inventoryItemId!: string;
  @IsInt() @Min(1) quantity!: number;
}

@Controller('inventory')
@UseGuards(JwtAuthGuard)
export class InventoryController {
  constructor(private readonly inventory: InventoryService) {}

  @Get()
  list(
    @CurrentUser() user: JwtPayload,
    @Query('search') search?: string,
    @Query('category') category?: string,
  ) {
    return this.inventory.list(user.sub, search, category);
  }

  @Post('sort')
  sort(@CurrentUser() user: JwtPayload, @Body() body: SortBody) {
    return this.inventory.sort(user.sub, body.order);
  }

  @Post('gift')
  gift(@CurrentUser() user: JwtPayload, @Body() body: GiftBody) {
    return this.inventory.gift(user.sub, body.toUserId, body.inventoryItemId, body.quantity);
  }
}
