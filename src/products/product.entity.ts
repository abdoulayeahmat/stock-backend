import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Category } from '../categories/category.entity.js';

@Entity()
export class Product {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ type: 'float', default: 0 })
  price: number;

  @Column({ default: 0 })
  quantity: number;

  @Column({ default: 5 })
  minStock: number;

  @ManyToOne(() => Category, { eager: true })
  category: Category;
}