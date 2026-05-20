import { Controller, Get } from '@nestjs/common';

/** Admin routes — protect with role guard in production */
@Controller('admin')
export class AdminController {
  @Get('status')
  status() {
    return { service: 'funny-farm-api', version: '1.0.0', admin: true };
  }
}
