import {
  type CanActivate,
  type ExecutionContext,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";

import { type AuthenticatedRequest } from "../decorators/current-user.decorator";
import { apiEnv } from "../../env";

@Injectable()
export class DemoAuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();

    if (apiEnv.AUTH_MODE !== "demo") {
      throw new UnauthorizedException("Supabase auth mode is not configured yet.");
    }

    const roleHeader = request.headers["x-demo-role"];
    const emailHeader = request.headers["x-demo-email"];
    const role = Array.isArray(roleHeader) ? roleHeader[0] : roleHeader;
    const email = Array.isArray(emailHeader) ? emailHeader[0] : emailHeader;

    request.user = {
      role: role === "viewer" ? "viewer" : "owner",
      email: email ?? apiEnv.DEMO_OWNER_EMAIL,
    };

    return true;
  }
}


