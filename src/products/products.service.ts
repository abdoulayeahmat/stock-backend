import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './product.entity.js';
import { CreateProductDto } from './create-product.dto.js';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private repo: Repository<Product>,
  ) {}

  findAll() {
    return this.repo.find();
  }
    async findLowStock() {
    const products = await this.repo.find();
    return products.filter((p) => p.quantity <= p.minStock);
  }

    create(data: CreateProductDto) {
    const product = this.repo.create(data);
    return this.repo.save(product);
  }
    async update(id: number, data: Partial<Product>) {
    const product = await this.repo.findOneBy({ id });
    if (!product) return null;

    Object.assign(product, data);
    return this.repo.save(product);
  }

  async delete(id: number) {
    await this.repo.delete(id);
    return { deleted: true };
  }
}