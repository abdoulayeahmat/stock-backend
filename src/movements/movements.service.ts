import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Movement } from './movement.entity.js';
import { Product } from '../products/product.entity.js';

@Injectable()
export class MovementsService {
  constructor(
    @InjectRepository(Movement)
    private movementRepo: Repository<Movement>,
    @InjectRepository(Product)
    private productRepo: Repository<Product>,
  ) {}

  findAll() {
    return this.movementRepo.find({ order: { date: 'DESC' } });
  }

  async create(data: { type: string; quantity: number; productId: number }) {
    const product = await this.productRepo.findOneBy({ id: data.productId });
    if (!product) {
      throw new NotFoundException('Produit introuvable');
    }

    if (data.type === 'ENTREE') {
      product.quantity += data.quantity;
    } else if (data.type === 'SORTIE') {
      if (product.quantity < data.quantity) {
        throw new BadRequestException('Stock insuffisant');
      }
      product.quantity -= data.quantity;
    } else {
      throw new BadRequestException('Le type doit être ENTREE ou SORTIE');
    }

    await this.productRepo.save(product);

    const movement = this.movementRepo.create({
      type: data.type,
      quantity: data.quantity,
      product: product,
    });
    return this.movementRepo.save(movement);
  }
}