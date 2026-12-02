import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
    IsInt,
    IsNumber,
    IsPositive,
} from 'class-validator';

export class CreatePurchaseDetailDto {
  @ApiProperty({
    description: 'Cantidad de productos comprados',
    example: 2,
    minimum: 1,
  })
  @IsInt()
  @IsPositive()
  quantity!: number;

  @ApiProperty({
    description: 'Precio unitario del producto',
    example: 150.50,
    minimum: 0,
  })
  @IsNumber()
  @IsPositive()
  unitPrice!: number;

  @ApiProperty({
    description: 'ID de la compra asociada',
    example: 1,
    minimum: 1,
  })
  @IsInt()
  @IsPositive()
  purchaseId!: number;

  @ApiProperty({
    description: 'ID del producto asociado',
    example: 1,
    minimum: 1,
  })
  @IsInt()
  @IsPositive()
  productId!: number;
}