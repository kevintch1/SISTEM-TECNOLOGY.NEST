import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Put, UseGuards, UsePipes, ValidationPipe, } from '@nestjs/common';
import { UserRole } from '../generated/prisma/client.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { ApiBearerAuth } from '@nestjs/swagger';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { SaleDetailsService } from './sale-details.service.js';
import { CreateSaleDetailDto } from './dto/create-sale-detail.dto.js';
import { UpdateSaleDetailDto } from './dto/update-sale-detail.dto.js';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('sale-details')
@Controller('sale-details')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@UsePipes(new ValidationPipe({ whitelist: true, transform: true }))
export class SaleDetailsController {
  constructor(private readonly saleDetailsService: SaleDetailsService) { }

  @Post()
  @Roles(UserRole.ADMIN, UserRole.CAJERO)
  @ApiOperation({ summary: 'Crear un detalle de venta' })
  create(@Body() createSaleDetailDto: CreateSaleDetailDto) {
    return this.saleDetailsService.create(createSaleDetailDto);
  }

  @Get()
  @Roles(UserRole.ADMIN, UserRole.CAJERO, UserRole.CLIENTE)
  @ApiOperation({ summary: 'Obtener todos los detalles de venta' })
  findAll() {
    return this.saleDetailsService.findAll();
  }

  @Get(':id')
  @Roles(UserRole.ADMIN, UserRole.CAJERO, UserRole.CLIENTE)
  @ApiOperation({ summary: 'Buscar un detalle de venta por ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.saleDetailsService.findOne(id);
  }

  @Put(':id')
  @Roles(UserRole.ADMIN, UserRole.CAJERO)
  @ApiOperation({ summary: 'Reemplazar un detalle de venta' })
  replace(
    @Param('id', ParseIntPipe) id: number,
    @Body() createSaleDetailDto: CreateSaleDetailDto,
  ) {
    return this.saleDetailsService.replace(id, createSaleDetailDto);
  }

  @Patch(':id')
  @Roles(UserRole.ADMIN, UserRole.CAJERO)
  @ApiOperation({ summary: 'Actualizar un detalle de venta' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateSaleDetailDto: UpdateSaleDetailDto,
  ) {
    return this.saleDetailsService.update(id, updateSaleDetailDto);
  }

  @Delete(':id')
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Eliminar un detalle de venta' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.saleDetailsService.remove(id);
  }
}
