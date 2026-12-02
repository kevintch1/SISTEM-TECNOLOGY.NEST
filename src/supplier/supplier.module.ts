import { Module } from '@nestjs/common';
import { SupplierController } from './supplier.controller.js';
import { SupplierService } from './supplier.service.js';
import { AuthModule } from '../auth/auth.module.js';

@Module({
  imports: [AuthModule],
  controllers: [SupplierController],
  providers: [SupplierService],
  exports: [SupplierService],
})
export class SupplierModule {}
