import { Controller, Get, Post, Body } from '@nestjs/common';
import { MovementsService } from './movements.service.js';
import { CreateMovementDto } from './create-movement.dto.js';

@Controller('movements')
export class MovementsController {
  constructor(private readonly movementsService: MovementsService) {}

  @Get()
  findAll() {
    return this.movementsService.findAll();
  }

   @Post()
  create(@Body() body: CreateMovementDto) {
    return this.movementsService.create(body);
  }
}