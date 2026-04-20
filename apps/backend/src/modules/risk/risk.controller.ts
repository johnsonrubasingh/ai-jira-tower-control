import { Controller, Get, UseGuards } from "@nestjs/common";

import { DemoAuthGuard } from "../../common/guards/demo-auth.guard";
import { type JiraService } from "../jira/jira.service";

@Controller({ path: "risk", version: "1" })
export class RiskController {
  constructor(private readonly jiraService: JiraService) {}

  @Get("current")
  @UseGuards(DemoAuthGuard)
  current() {
    return this.jiraService.getDashboard().risk;
  }
}


