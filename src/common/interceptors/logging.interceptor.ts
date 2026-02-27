import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { Request } from 'express';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const request = context.switchToHttp().getRequest<Request>();
    const traceId = (request.headers['x-request-id'] as string) || uuidv4();
    request.headers['x-request-id'] = traceId;

    const { method, url, ip } = request;
    const start = Date.now();

    return next.handle().pipe(
      tap({
        next: () => {
          const duration = Date.now() - start;
          console.log(
            `[${traceId}] ${method} ${url} ${context.getType()} ${duration}ms`,
          );
        },
        error: (err) => {
          const duration = Date.now() - start;
          console.error(
            `[${traceId}] ${method} ${url} ERROR ${duration}ms - ${err.message}`,
          );
        },
      }),
    );
  }
}
