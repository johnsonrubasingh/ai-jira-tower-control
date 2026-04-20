import { Controller, Get } from "@nestjs/common";

@Controller({ path: "health", version: "1" })
export class HealthController {
  @Get()
  health() {
    return { status: "ok", service: "api", timestamp: new Date().toISOString() };
  }

  @Get("ready")
  ready() {
    return { status: "ready", service: "api", timestamp: new Date().toISOString() };
  }
}


