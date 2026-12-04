import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePurchaseDetailDto } from './dto/create-purchase-detail.dto.js';
import { UpdatePurchaseDetailDto } from './dto/update-purchase-detail.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { PurchaseService } from '../purchase/purchase.service.js';
import { ProductService } from '../product/product.service.js';

@Injectable()
export class PurchaseDetailService {
  constructor(private readonly prisma: PrismaService,
    private readonly purchaseService: PurchaseService,
    private readonly productService: ProductService
  ) { }

  async create(data: CreatePurchaseDetailDto) {
    const compra = await this.purchaseService.findOne(data.purchaseId);
    if (!compra) throw new NotFoundException('La compra no existe');
    const producto = await this.productService.findOne(data.productId);
    if (!producto) throw new NotFoundException('El producto no existe');

    const detalleExistente = await this.prisma.purchaseDetail.findFirst({
      where: {
        purchaseId: data.purchaseId,
        productId: data.productId,
      }
    })

    if (detalleExistente) {
      return this.prisma.purchaseDetail.update({
        where: { id: detalleExistente.id },
        data: {
          quantity: {
            increment: data.quantity
          },
        },
      });
    }
    return this.prisma.purchaseDetail.create({ data });
  }

  findAll() {
    return this.prisma.purchaseDetail.findMany({
      include: {
        product: true,
        purchase: true
      }
    });
  }

  async findOne(id: number) {
    const detail = await this.prisma.purchaseDetail.findUnique({
      where: { id },
      include: {
        product: true,
        purchase: true
      }
    });

    if (!detail) {
      throw new NotFoundException('Registro no encontrado');
    }

    return detail;
  }

  update(id: number, data: UpdatePurchaseDetailDto) {
    return this.prisma.purchaseDetail.update({
      where: { id },
      data
    });
  }

  remove(id: number) {
    return this.prisma.purchaseDetail.delete({
      where: { id }
    });
  }
}
