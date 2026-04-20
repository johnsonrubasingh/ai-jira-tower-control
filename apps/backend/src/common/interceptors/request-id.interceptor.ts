import {
  type CallHandler,
  type ExecutionContext,
  Injectable,
  type NestInterceptor,
} from "@nestjs/common";
import { randomUUID } from "crypto";
import { type Observable } from "rxjs";

import { type AuthenticatedRequest } from "../decorators/current-user.decorator";

@Injectable()
export class RequestIdInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const response = context.switchToHttp().getResponse<{ setHeader: (name: string, value: string) => void }>();
    const incoming = request.headers["x-request-id"];
    const requestId = Array.isArray(incoming)
      ? incoming[0] ?? randomUUID()
      : incoming ?? randomUUID();

    request.requestId = requestId;
    response.setHeader("x-request-id", requestId);

    return next.handle();
  }
}


