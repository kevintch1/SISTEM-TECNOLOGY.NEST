import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
    IsString,
    IsNotEmpty,
    IsOptional,
    IsNumber,
    IsInt,
    IsPositive,
    Min,
    MaxLength,
} from 'class-validator';

export class CreateProductDto {
    @ApiProperty({
        description: 'Nombre del producto',
        example: 'Teclado mecánico',
        maxLength: 100,
    })
    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    name!: string;

    @ApiPropertyOptional({
        description: 'Descripción del producto',
        example: 'Teclado mecánico con conexión USB',
        maxLength: 500,
    })
    @IsOptional()
    @IsString()
    @MaxLength(500)
    description?: string;

    @ApiProperty({
        description: 'Precio del producto',
        example: 250.50,
        minimum: 0,
    })
    @IsNumber()
    @IsPositive()
    price!: number;

    @ApiProperty({
        description: 'Cantidad disponible en stock',
        example: 20,
        minimum: 0,
    })
    @IsInt()
    @Min(0)
    stock!: number;

    @ApiProperty({
        description: 'ID de la categoría a la que pertenece el producto',
        example: 1,
        minimum: 1,
    })
    @IsInt()
    @IsPositive()
    categoryId!: number;
}