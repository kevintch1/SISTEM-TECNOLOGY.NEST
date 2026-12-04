import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateSaleDto } from './dto/create-sale.dto.js';
import { ReplaceSaleDto } from './dto/replace-sale.dto.js';
import { UpdateSaleDto } from './dto/update-sale.dto.js';
import { ClientsService } from '../clients/clients.service.js';
import { EmployeesService } from '../employees/employees.service.js';


@Injectable()
export class SalesService {
  constructor(private readonly prisma: PrismaService,
    private readonly clientService: ClientsService, private readonly employeeService: EmployeesService
  ) { }

  async create(createSaleDto: CreateSaleDto) {
    this.validateSaleDate(createSaleDto.date);

    await this.clientService.findOne(createSaleDto.clientId);
    await this.employeeService.findOne(createSaleDto.employeeId);

    try {
      return await this.prisma.sale.create({ data: createSaleDto });
    } catch (error) {
      this.handleWriteError(error);
    }
  }

  findAll() {
    return this.prisma.sale.findMany({
      include: { client: true, employee: true, details: true },
    });
  }

  async findOne(id: number) {
    const sale = await this.prisma.sale.findUnique({
      where: { id },
      include: { client: true, employee: true, details: true },
    });

    if (!sale) {
      throw new NotFoundException(`La venta ${id} no existe`);
    }

    return sale;
  }

  async replace(id: number, replaceSaleDto: ReplaceSaleDto) {
    this.validateSaleDate(replaceSaleDto.date);

    try {
      return await this.prisma.sale.update({
        where: { id },
        data: replaceSaleDto,
      });
    } catch (error) {
      this.handleWriteError(error);
    }
  }

  async update(id: number, updateSaleDto: UpdateSaleDto) {
    this.validateSaleDate(updateSaleDto.date);

    try {
      return await this.prisma.sale.update({
        where: { id },
        data: updateSaleDto,
      });
    } catch (error) {
      this.handleWriteError(error);
    }
  }

  async remove(id: number) {
    try {
      return await this.prisma.sale.delete({ where: { id } });
    } catch (error) {
      this.handleWriteError(error);
    }
  }

  private validateSaleDate(date?: string) {
    if (date !== undefined && new Date(date).getTime() > Date.now()) {
      throw new BadRequestException('La fecha de venta no puede ser futura');
    }
  }

  private handleWriteError(error: unknown): never {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === 'P2003') {
        throw new BadRequestException(
          'La venta hace referencia a un cliente o empleado inexistente, o aún tiene detalles asociados',
        );
      }
    }

    throw error;
  }
}
