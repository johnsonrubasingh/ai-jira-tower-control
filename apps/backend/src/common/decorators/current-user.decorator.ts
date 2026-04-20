import { createParamDecorator, type ExecutionContext } from "@nestjs/common";
import type { Request } from "express";
import { type UserRole } from "@control-tower/shared";

export interface AuthenticatedUser {
  email: string;
  role: UserRole;
}

export interface AuthenticatedRequest extends Request {
  user?: AuthenticatedUser;
  requestId?: string;
}

export const CurrentUser = createParamDecorator((_: unknown, context: ExecutionContext) => {
  const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
  return request.user;
});


