import { Controller, Get, Post, UseGuards } from "@nestjs/common";

import { DemoAuthGuard } from "../../common/guards/demo-auth.guard";
import { type ReportsService } from "./reports.service";

@Controller({ path: "reports", version: "1" })
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

  @Get()
  @UseGuards(DemoAuthGuard)
  list() {
    return this.reportsService.list();
  }

  @Post("weekly/generate")
  @UseGuards(DemoAuthGuard)
  generate() {
    return this.reportsService.generate();
  }
}


