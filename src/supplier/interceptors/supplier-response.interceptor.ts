import {
  CallHandler,
  ExecutionContext,
  Injectable,
  Logger,
  NestInterceptor,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable()
export class SupplierResponseInterceptor implements NestInterceptor {
  private readonly logger = new Logger('SupplierResponse');

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      map((response) => {
        this.logger.log('Supplier response generated');
        return response;
      }),
    );
  }
}
