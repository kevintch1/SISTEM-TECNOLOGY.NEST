import { PartialType } from '@nestjs/swagger';
import { CreatePurchaseDetailDto } from './create-purchase-detail.dto.js';

export class UpdatePurchaseDetailDto extends PartialType(CreatePurchaseDetailDto) { }
