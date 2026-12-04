import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreatePurchaseDto } from './dto/create-purchase.dto.js';
import { UpdatePurchaseDto } from './dto/update-purchase.dto.js';
import { SupplierService } from '../supplier/supplier.service.js';

@Injectable()
export class PurchaseService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly supplierService: SupplierService,
  ) {}

  async create(createPurchaseDto: CreatePurchaseDto) {
    const proveedor = await this.supplierService.findOne(
      createPurchaseDto.supplierId,
    );
    if (!proveedor) throw new NotFoundException('El proveedor no existe');

    return this.prisma.purchase.create({ data: createPurchaseDto });
  }
  findAll() {
    return this.prisma.purchase.findMany({
      where: { deletedAt: null },
      orderBy: { id: 'asc' },
    });
  }

  async findOne(id: number) {
    const purchase = await this.prisma.purchase.findFirst({
      where: {
        id,
        deletedAt: null,
      },
    });

    if (!purchase) {
      throw new NotFoundException('La compra no existe');
    }

    return purchase;
  }

  async update(id: number, updatePurchaseDto: UpdatePurchaseDto) {
    await this.findOne(id);

    return this.prisma.purchase.update({
      where: { id },
      data: updatePurchaseDto,
    });
  }

  async remove(id: number) {
    const purchase = await this.prisma.purchase.findFirst({
      where: {
        id,
        deletedAt: null,
      },
    });

    if (!purchase) {
      throw new NotFoundException('La compra no existe');
    }

    return this.prisma.purchase.update({
      where: { id },
      data: { deletedAt: new Date() },
    });
  }
}
