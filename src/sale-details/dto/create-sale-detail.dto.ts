import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, Matches, Max, Min } from 'class-validator';

export class CreateSaleDetailDto {
  @ApiProperty({ description: 'cantidad vendida', example: 2 })
  @Type(() => Number)
  @IsInt({ message: 'quantity debe ser un número entero' })
  @Min(1, { message: 'quantity debe ser mayor que cero' })
  @Max(2_147_483_647, { message: 'quantity excede el rango de un entero' })
  quantity!: number;

  @ApiProperty({ description: 'precion unitario', example: '20.50' })
  @Type(() => String)
  @Matches(/^(?:0|[1-9]\d{0,34})(?:\.\d{1,30})?$/, {
    message:
      'unitPrice debe ser un decimal no negativo con hasta 35 dígitos enteros y 30 decimales',
  })
  unitPrice!: string;

  @ApiProperty({ description: 'el id de la compra debe ser mayor a 0 ', example: 1 })
  @Type(() => Number)
  @IsInt({ message: 'saleId debe ser un número entero' })
  @Min(1, { message: 'saleId debe ser mayor que cero' })
  @Max(2_147_483_647, { message: 'saleId excede el rango de un entero' })
  saleId!: number;

  @ApiProperty({ description: 'el id del producto debe ser mayor a 0', example: 1 })
  @Type(() => Number)
  @IsInt({ message: 'productId debe ser un número entero' })
  @Min(1, { message: 'productId debe ser mayor que cero' })
  @Max(2_147_483_647, { message: 'productId excede el rango de un entero' })
  productId!: number;
}
