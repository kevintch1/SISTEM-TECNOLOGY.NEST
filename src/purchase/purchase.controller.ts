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

import { PurchaseService } from './purchase.service.js';
import { CreatePurchaseDto } from './dto/create-purchase.dto.js';
import { UpdatePurchaseDto } from './dto/update-purchase.dto.js';
import { UserRole } from '../generated/prisma/client.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { PurchaseEntryInterceptor } from './interceptors/purchase-entry.interceptor.js';
import { PurchaseResponseInterceptor } from './interceptors/purchase-response.interceptor.js';

@ApiTags('Purchases')
@ApiBearerAuth()
@UseInterceptors(PurchaseEntryInterceptor, PurchaseResponseInterceptor)
@Controller('purchase')
@UseGuards(JwtAuthGuard, RolesGuard)
export class PurchaseController {
  constructor(private readonly purchaseService: PurchaseService) {}

  @Roles(UserRole.ADMIN, UserRole.CAJERO)
  @Post()
  @ApiOperation({ summary: 'Registrar una compra' })
  @ApiResponse({ status: 201, description: 'Compra creada correctamente' })
  @ApiResponse({ status: 400, description: 'Datos de entrada inválidos' })
  @ApiUnauthorizedResponse({ description: 'Token no proporcionado o inválido' })
  @ApiForbiddenResponse({
    description: 'No tienes permisos para registrar compras',
  })
  create(@Body() createPurchaseDto: CreatePurchaseDto) {
    return this.purchaseService.create(createPurchaseDto);
  }

  @Roles(UserRole.ADMIN, UserRole.CAJERO)
  @Get()
  @ApiOperation({ summary: 'Consultar todas las compras' })
  @ApiResponse({
    status: 200,
    description: 'Lista de compras obtenida correctamente',
  })
  @ApiUnauthorizedResponse({ description: 'Token no proporcionado o inválido' })
  @ApiForbiddenResponse({
    description: 'No tienes permisos para hacer esta consulta',
  })
  findAll() {
    return this.purchaseService.findAll();
  }

  @Roles(UserRole.ADMIN, UserRole.CAJERO)
  @Get(':id')
  @ApiOperation({ summary: 'Consultar una compra por su identificador' })
  @ApiParam({
    name: 'id',
    type: Number,
    description: 'Identificador numérico positivo de la compra',
    example: 1,
  })
  @ApiResponse({
    status: 200,
    description: 'Compra consultada correctamente',
  })
  @ApiUnauthorizedResponse({ description: 'Token no proporcionado o inválido' })
  @ApiForbiddenResponse({
    description: 'No tienes permisos para hacer esta consulta',
  })
  @ApiNotFoundResponse({ description: 'Compra no encontrada' })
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

    return this.purchaseService.findOne(id);
  }

  @Roles(UserRole.ADMIN)
  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar una compra' })
  @ApiParam({
    name: 'id',
    type: Number,
    description: 'Identificador numérico positivo de la compra',
    example: 1,
  })
  @ApiResponse({
    status: 200,
    description: 'Compra actualizada correctamente',
  })
  @ApiUnauthorizedResponse({ description: 'Token no proporcionado o inválido' })
  @ApiForbiddenResponse({
    description: 'No tienes permisos para efectuar esta actualización',
  })
  @ApiNotFoundResponse({ description: 'Compra no encontrada' })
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
    @Body() updatePurchaseDto: UpdatePurchaseDto,
  ) {
    if (id <= 0) {
      throw new BadRequestException('Identificador inválido');
    }

    return this.purchaseService.update(id, updatePurchaseDto);
  }

  @Roles(UserRole.ADMIN)
  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar una compra' })
  @ApiParam({
    name: 'id',
    type: Number,
    description: 'Identificador numérico positivo de la compra',
    example: 1,
  })
  @ApiResponse({
    status: 200,
    description: 'Compra eliminada correctamente',
  })
  @ApiUnauthorizedResponse({ description: 'Token no proporcionado o inválido' })
  @ApiForbiddenResponse({
    description: 'No tienes permisos para efectuar esta eliminación',
  })
  @ApiNotFoundResponse({ description: 'Compra no encontrada' })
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

    return this.purchaseService.remove(id);
  }
}
