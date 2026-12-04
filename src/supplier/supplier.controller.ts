import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  BadRequestException,
  UseGuards,
  UseInterceptors,
  ParseIntPipe,
} from '@nestjs/common';

import {
  ApiTags,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiBearerAuth,
  ApiUnauthorizedResponse,
  ApiForbiddenResponse,
  ApiNotFoundResponse,
} from '@nestjs/swagger';

import { SupplierService } from './supplier.service.js';
import { CreateSupplierDto } from './dto/create-supplier.dto.js';
import { UpdateSupplierDto } from './dto/update-supplier.dto.js';
import { UserRole } from '../generated/prisma/client.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { SupplierEntryInterceptor } from './interceptors/supplier-entry.interceptor.js';
import { SupplierResponseInterceptor } from './interceptors/supplier-response.interceptor.js';

@ApiTags('Suppliers')
@ApiBearerAuth()
@Controller('suppliers')
@UseGuards(JwtAuthGuard, RolesGuard)
@UseInterceptors(SupplierEntryInterceptor, SupplierResponseInterceptor)
export class SupplierController {
  constructor(private readonly supplierService: SupplierService) {}

  @Roles(UserRole.ADMIN)
  @Post()
  @ApiOperation({ summary: 'Registrar un proveedor' })
  @ApiResponse({ status: 201, description: 'Proveedor creado correctamente' })
  @ApiResponse({ status: 400, description: 'Datos de entrada inválidos' })
  @ApiUnauthorizedResponse({ description: 'Token no proporcionado o inválido' })
  @ApiForbiddenResponse({
    description: 'No tienes permisos para realizar esta operación',
  })
  create(@Body() createSupplierDto: CreateSupplierDto) {
    return this.supplierService.create(createSupplierDto);
  }

  @Roles(UserRole.ADMIN, UserRole.CAJERO)
  @Get()
  @ApiOperation({ summary: 'Consultar todos los proveedores' })
  @ApiResponse({
    status: 200,
    description: 'Lista de proveedores obtenida correctamente',
  })
  @ApiUnauthorizedResponse({ description: 'Token no proporcionado o inválido' })
  @ApiForbiddenResponse({
    description: 'No tienes permisos para realizar esta operación',
  })
  findAll() {
    return this.supplierService.findAll();
  }

  @Roles(UserRole.ADMIN, UserRole.CAJERO)
  @Get(':id')
  @ApiOperation({ summary: 'Consultar un proveedor por su identificador' })
  @ApiParam({
    name: 'id',
    type: Number,
    description: 'Identificador numérico positivo del proveedor',
    example: 1,
  })
  @ApiResponse({
    status: 200,
    description: 'Proveedor consultado correctamente',
  })
  @ApiUnauthorizedResponse({ description: 'Token no proporcionado o inválido' })
  @ApiForbiddenResponse({
    description: 'No tienes permisos para realizar esta operación',
  })
  @ApiNotFoundResponse({ description: 'Proveedor no encontrado' })
  @ApiResponse({ status: 400, description: 'Identificador inválido' })
  findOne(
    @Param(
      'id',
      new ParseIntPipe({
        exceptionFactory: () =>
          new BadRequestException('Identificador inválido'),
      }),
    )
    id: number,
  ) {
    if (id <= 0) {
      throw new BadRequestException('Identificador inválido');
    }

    return this.supplierService.findOne(id);
  }

  @Roles(UserRole.ADMIN)
  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar un proveedor' })
  @ApiParam({
    name: 'id',
    type: Number,
    description: 'Identificador numérico positivo del proveedor',
    example: 1,
  })
  @ApiResponse({
    status: 200,
    description: 'Proveedor actualizado correctamente',
  })
  @ApiUnauthorizedResponse({ description: 'Token no proporcionado o inválido' })
  @ApiForbiddenResponse({
    description: 'No tienes permisos para realizar esta operación',
  })
  @ApiNotFoundResponse({ description: 'Proveedor no encontrado' })
  @ApiResponse({ status: 400, description: 'Datos o identificador inválidos' })
  update(
    @Param(
      'id',
      new ParseIntPipe({
        exceptionFactory: () =>
          new BadRequestException('Identificador inválido'),
      }),
    )
    id: number,
    @Body() updateSupplierDto: UpdateSupplierDto,
  ) {
    if (id <= 0) {
      throw new BadRequestException('Identificador inválido');
    }

    return this.supplierService.update(id, updateSupplierDto);
  }

  @Roles(UserRole.ADMIN)
  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar un proveedor' })
  @ApiParam({
    name: 'id',
    type: Number,
    description: 'Identificador numérico positivo del proveedor',
    example: 1,
  })
  @ApiResponse({
    status: 200,
    description: 'Proveedor eliminado correctamente',
  })
  @ApiUnauthorizedResponse({ description: 'Token no proporcionado o inválido' })
  @ApiForbiddenResponse({
    description: 'No tienes permisos para realizar esta operación',
  })
  @ApiNotFoundResponse({ description: 'Proveedor no encontrado' })
  @ApiResponse({ status: 400, description: 'Identificador inválido' })
  remove(
    @Param(
      'id',
      new ParseIntPipe({
        exceptionFactory: () =>
          new BadRequestException('Identificador inválido'),
      }),
    )
    id: number,
  ) {
    if (id <= 0) {
      throw new BadRequestException('Identificador inválido');
    }

    return this.supplierService.remove(id);
  }
}
