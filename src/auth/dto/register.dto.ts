import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, MinLength } from 'class-validator';

export class RegisterDto {
  @ApiProperty({
    example: 'admin@gmail.com',
    description: 'Correo del usuario',
  })
  @IsEmail()
  email!: string;

  @ApiProperty({
    example: 'Admin123456789',
    description: 'Contraseña (mínimo 8 caracteres)',
  })
  @MinLength(8)
  password!: string;
}
