import { Controller, Post, Body, Get, Param, ParseIntPipe } from '@nestjs/common';
import { CurriculumService } from './curriculum.service';
import { CreateCurriculumDto } from './dto/create-curriculum.dto';

@Controller('api/curriculum')
export class CurriculumController {
  constructor(private readonly service: CurriculumService) {}

  @Post()
  create(@Body() dto: CreateCurriculumDto) {
    return this.service.create(dto);
  }

  @Get('user/:userId')
  findByUser(@Param('userId', ParseIntPipe) userId: number) {
    return this.service.findByUser(userId);
  }
}