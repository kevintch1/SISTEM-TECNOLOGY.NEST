import { Module } from '@nestjs/common';
import { PurchaseDetailService } from './purchase-detail.service.js';
import { PurchaseDetailController } from './purchase-detail.controller.js';
import { PurchaseModule } from '../purchase/purchase.module.js';
import { ProductModule } from '../product/product.module.js';

@Module({
  controllers: [PurchaseDetailController],
  providers: [PurchaseDetailService],
  exports: [PurchaseDetailService],
  imports: [PurchaseModule, ProductModule]
})
export class PurchaseDetailModule { }
