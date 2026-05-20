import { Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { AnimalService } from './animal.service';

@Controller('animals')
@UseGuards(JwtAuthGuard)
export class AnimalController {
  constructor(private readonly animal: AnimalService) {}

  @Get(':farmId')
  list(@Param('farmId') farmId: string) {
    return this.animal.list(farmId);
  }

  @Post(':id/feed')
  feed(@Param('id') id: string) {
    return this.animal.feed(id);
  }
}
