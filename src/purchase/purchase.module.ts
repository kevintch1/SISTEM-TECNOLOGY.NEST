import { Module } from '@nestjs/common';
import { PurchaseController } from './purchase.controller.js';
import { PurchaseService } from './purchase.service.js';
import { AuthModule } from '../auth/auth.module.js';
import { SupplierModule } from '../supplier/supplier.module.js';

@Module({
  imports: [AuthModule, SupplierModule],
  controllers: [PurchaseController],
  providers: [PurchaseService],
  exports: [PurchaseService],
})
export class PurchaseModule {}
