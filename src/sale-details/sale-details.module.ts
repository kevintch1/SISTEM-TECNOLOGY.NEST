import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module.js';
import { SaleDetailsController } from './sale-details.controller.js';
import { SaleDetailsService } from './sale-details.service.js';
import { SalesModule } from '../sales/sales.module.js';
import { ProductModule } from '../product/product.module.js';

@Module({
  imports: [AuthModule, SalesModule, ProductModule],
  controllers: [SaleDetailsController],
  providers: [SaleDetailsService],
  exports: [SaleDetailsService],

})
export class SaleDetailsModule { }
