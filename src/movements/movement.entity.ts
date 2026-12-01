import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { Product } from '../products/product.entity.js';

@Entity()
export class Movement {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  type: string; // 'ENTREE' ou 'SORTIE'

  @Column()
  quantity: number;

  @CreateDateColumn()
  date: Date;

    @ManyToOne(() => Product, { eager: true, onDelete: 'CASCADE' })
  product: Product;
}