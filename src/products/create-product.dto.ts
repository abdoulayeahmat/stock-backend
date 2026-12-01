import { IsString, IsNotEmpty, IsNumber, IsInt, Min, IsObject } from 'class-validator';

export class CreateProductDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsNumber()
  @Min(0)
  price: number;

  @IsInt()
  @Min(0)
  quantity: number;

  @IsInt()
  @Min(0)
  minStock: number;

  @IsObject()
  category: { id: number };
}