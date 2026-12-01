import { IsIn, IsInt, Min } from 'class-validator';

export class CreateMovementDto {
  @IsIn(['ENTREE', 'SORTIE'])
  type: string;

  @IsInt()
  @Min(1)
  quantity: number;

  @IsInt()
  productId: number;
}