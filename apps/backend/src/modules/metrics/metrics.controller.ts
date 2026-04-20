import { Controller, Get, UseGuards } from "@nestjs/common";

import { DemoAuthGuard } from "../../common/guards/demo-auth.guard";
import { type JiraService } from "../jira/jira.service";

@Controller({ path: "metrics", version: "1" })
export class MetricsController {
  constructor(private readonly jiraService: JiraService) {}

  @Get("overview")
  @UseGuards(DemoAuthGuard)
  overview() {
    return this.jiraService.getDashboard().metrics;
  }
}


