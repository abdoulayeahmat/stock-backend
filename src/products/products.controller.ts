import { Controller, Get, Post, Patch, Delete, Param, Body } from '@nestjs/common';
import { ProductsService } from './products.service.js';
import { CreateProductDto } from './create-product.dto.js';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  findAll() {
    return this.productsService.findAll();
  }
    @Get('low-stock')
  findLowStock() {
    return this.productsService.findLowStock();
  }

   @Post()
  create(@Body() body: CreateProductDto) {
    return this.productsService.create(body);
  }
    @Patch(':id')
  update(@Param('id') id: string, @Body() body: any) {
    return this.productsService.update(Number(id), body);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.productsService.delete(Number(id));
  }
}