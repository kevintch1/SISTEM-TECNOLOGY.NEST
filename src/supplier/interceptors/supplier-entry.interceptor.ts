import {
  CallHandler,
  ExecutionContext,
  Injectable,
  Logger,
  NestInterceptor,
} from '@nestjs/common';
import { Observable } from 'rxjs';

@Injectable()
export class SupplierEntryInterceptor implements NestInterceptor {
  private readonly logger = new Logger('SupplierEntry');

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const { method, url } = request;
    const receivedAt = new Date().toISOString();

    this.logger.log(`${method} ${url} - Received at: ${receivedAt}`);

    return next.handle();
  }
}
