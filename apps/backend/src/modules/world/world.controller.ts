import { Controller, Get } from '@nestjs/common';
import { WorldService } from './world.service';

@Controller('world')
export class WorldController {
  constructor(private readonly world: WorldService) {}

  @Get('events')
  events() {
    return this.world.activeEvents();
  }
}
