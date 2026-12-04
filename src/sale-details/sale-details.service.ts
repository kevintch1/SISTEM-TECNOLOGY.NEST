import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateSaleDetailDto } from './dto/create-sale-detail.dto.js';
import { UpdateSaleDetailDto } from './dto/update-sale-detail.dto.js';
import { SalesService } from '../sales/sales.service.js';
import { ProductService } from '../product/product.service.js';

@Injectable()
export class SaleDetailsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly saleService: SalesService,
    private readonly productservice: ProductService,
  ) {}
  async create(createSaleDetailDto: CreateSaleDetailDto) {
    await this.saleService.findOne(createSaleDetailDto.saleId);
    await this.productservice.findOne(createSaleDetailDto.productId);

    try {
      return await this.prisma.$transaction(async (transaction) => {
        const stockUpdate = await transaction.product.updateMany({
          where: {
            id: createSaleDetailDto.productId,
            stock: { gte: createSaleDetailDto.quantity },
          },
          data: { stock: { decrement: createSaleDetailDto.quantity } },
        });

        if (stockUpdate.count === 0) {
          throw new BadRequestException(
            'Stock insuficiente para completar la venta',
          );
        }

        return transaction.saleDetail.create({ data: createSaleDetailDto });
      });
    } catch (error) {
      this.handleWriteError(error);
    }
  }

  findAll() {
    return this.prisma.saleDetail.findMany({
      include: { sale: true, product: true },
    });
  }

  async findOne(id: number) {
    const saleDetail = await this.prisma.saleDetail.findUnique({
      where: { id },
      include: { sale: true, product: true },
    });

    if (!saleDetail) {
      throw new NotFoundException(`El detalle de venta ${id} no existe`);
    }

    return saleDetail;
  }

  async replace(id: number, createSaleDetailDto: CreateSaleDetailDto) {
    try {
      return await this.prisma.saleDetail.update({
        where: { id },
        data: createSaleDetailDto,
      });
    } catch (error) {
      this.handleWriteError(error);
    }
  }

  async update(id: number, updateSaleDetailDto: UpdateSaleDetailDto) {
    try {
      return await this.prisma.saleDetail.update({
        where: { id },
        data: updateSaleDetailDto,
      });
    } catch (error) {
      this.handleWriteError(error);
    }
  }

  async remove(id: number) {
    return this.prisma.$transaction(async (tx) => {
      const detalle = await tx.saleDetail.findUnique({ where: { id } });
      if (!detalle)
        throw new NotFoundException(`El detalle de venta ${id} no existe`);
      await tx.product.update({
        where: { id: detalle.productId },
        data: { stock: { increment: detalle.quantity } },
      });
      return tx.saleDetail.delete({ where: { id } });
    });
  }

  private handleWriteError(error: unknown): never {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === 'P2003') {
        throw new BadRequestException(
          'El detalle de venta hace referencia a una venta o un producto inexistente',
        );
      }
    }

    throw error;
  }
}
