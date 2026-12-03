import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module.js';
import { SalesController } from './sales.controller.js';
import { SalesService } from './sales.service.js';
import { ClientsModule } from '../clients/clients.module.js';
import { EmployeesModule } from '../employees/employees.module.js';

@Module({
  imports: [AuthModule, ClientsModule, EmployeesModule],
  controllers: [SalesController],
  providers: [SalesService],
  exports: [SalesService],
})
export class SalesModule {}
