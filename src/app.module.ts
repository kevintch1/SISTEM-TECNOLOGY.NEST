import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { SupplierModule } from './supplier/supplier.module.js';
import { PurchaseModule } from './purchase/purchase.module.js';

import { CategoryModule } from './category/category.module.js';
import { ProductModule } from './product/product.module.js';
import { PurchaseDetailModule } from './purchase-detail/purchase-detail.module.js';
import { ConfigModule } from '@nestjs/config';

import { SaleDetailsModule } from './sale-details/sale-details.module.js';
import { SalesModule } from './sales/sales.module.js';
import { ClientsModule } from './clients/clients.module.js';
import { EmployeesModule } from './employees/employees.module.js';
import { AuthModule } from './auth/auth.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    PrismaModule,
    SupplierModule,
    PurchaseModule,
    CategoryModule,
    ProductModule,
    PurchaseDetailModule,

    SalesModule,
    SaleDetailsModule,
    ClientsModule,
    EmployeesModule,
    AuthModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
