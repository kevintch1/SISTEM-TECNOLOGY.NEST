import { Controller, Get, Post, Body, Put, Param, Delete, UseGuards } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { PurchaseDetailService } from './purchase-detail.service.js';
import { CreatePurchaseDetailDto } from './dto/create-purchase-detail.dto.js';
import { UpdatePurchaseDetailDto } from './dto/update-purchase-detail.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';

@ApiTags('Detalles de compra')
@ApiBearerAuth()
@Controller('purchase-detail')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ADMIN', 'CAJERO')
export class PurchaseDetailController {
  constructor(private readonly purchaseDetailService: PurchaseDetailService) { }

  @Post()
  @ApiOperation({ summary: 'Crear un detalle de compra' })
  create(@Body() createPurchaseDetailDto: CreatePurchaseDetailDto) {
    return this.purchaseDetailService.create(createPurchaseDetailDto);
  }

  @Get()
  @ApiOperation({ summary: 'Obtener todos los detalles de compra' })
  findAll() {
    return this.purchaseDetailService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un detalle de compra por ID' })
  findOne(@Param('id') id: string) {
    return this.purchaseDetailService.findOne(+id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar un detalle de compra' })
  update(@Param('id') id: string, @Body() updatePurchaseDetailDto: UpdatePurchaseDetailDto) {
    return this.purchaseDetailService.update(+id, updatePurchaseDetailDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar un detalle de compra' })
  remove(@Param('id') id: string) {
    return this.purchaseDetailService.remove(+id);
  }
}
