import { Controller, Get, UseGuards } from "@nestjs/common";

import { CurrentUser } from "../../common/decorators/current-user.decorator";
import { DemoAuthGuard } from "../../common/guards/demo-auth.guard";

@Controller({ path: "auth", version: "1" })
export class AuthController {
  @Get("session")
  @UseGuards(DemoAuthGuard)
  session(@CurrentUser() user: { email: string; role: string }) {
    return {
      user,
      mode: "demo",
      note: "Supabase-backed session verification is the next integration step.",
    };
  }
}


