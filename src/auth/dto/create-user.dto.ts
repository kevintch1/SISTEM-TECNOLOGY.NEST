import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsEnum, MinLength } from 'class-validator';
import { UserRole } from '../../generated/prisma/client.js';

export class CreateUserDto {
  @ApiProperty({
    example: 'cajero@gmail.com',
    description: 'Correo del nuevo usuario',
  })
  @IsEmail()
  email!: string;

  @ApiProperty({
    example: 'Cajero12345678',
    description: 'Contraseña (mínimo 8 caracteres)',
  })
  @MinLength(8)
  password!: string;

  @ApiProperty({
    enum: UserRole,
    example: 'CAJERO',
    description: 'Rol: ADMIN, CAJERO o CLIENTE',
  })
  @IsEnum(UserRole)
  role!: UserRole;
}
