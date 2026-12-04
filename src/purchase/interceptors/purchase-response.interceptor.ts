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
export class PurchaseResponseInterceptor implements NestInterceptor {
  private readonly logger = new Logger('PurchaseResponse');

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      map((response) => {
        this.logger.log('Purchase response generated');
        return response;
      }),
    );
  }
}
