import { Module } from '@nestjs/common';
import { ProductService } from './product.service.js';
import { ProductController } from './product.controller.js';
import { CategoryService } from '../category/category.service.js';
import { CategoryModule } from '../category/category.module.js';

@Module({
  controllers: [ProductController],
  providers: [ProductService],
  exports: [ProductService],
  imports: [CategoryModule],
})
export class ProductModule { }
