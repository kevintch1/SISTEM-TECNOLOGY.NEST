import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCategoryDto } from './dto/create-category.dto.js';
import { UpdateCategoryDto } from './dto/update-category.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { ProductService } from '../product/product.service.js';

@Injectable()
export class CategoryService {

  constructor(private readonly prisma: PrismaService) { }

  create(data: CreateCategoryDto) {
    return this.prisma.category.create({
      data
    });
  }

  findAll() {
    return this.prisma.category.findMany({
      orderBy: { id: 'asc' }
    });
  }

  async findOne(id: number) {
    const category = await this.prisma.category.findUnique({
      where: { id }
    });
    if (!category) {
      throw new NotFoundException('Registro no encontrado');
    }
    return category;
  }

  update(id: number, data: UpdateCategoryDto) {
    return this.prisma.category.update({
      where: { id },
      data
    });
  }

  remove(id: number) {
    return this.prisma.category.delete({
      where: { id }
    });
  }
}
