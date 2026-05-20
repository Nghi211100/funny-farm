import { Controller, Get } from '@nestjs/common';
import { CropService } from './crop.service';

@Controller('crops')
export class CropController {
  constructor(private readonly crop: CropService) {}

  @Get()
  catalog() {
    return this.crop.catalog();
  }
}
