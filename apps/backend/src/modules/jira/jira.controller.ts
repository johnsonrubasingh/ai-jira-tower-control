import { Controller, Get, Headers, Post, Query, UseGuards } from "@nestjs/common";

import { DemoAuthGuard } from "../../common/guards/demo-auth.guard";
import { type JiraService } from "./jira.service";

@Controller({ path: "jira", version: "1" })
export class JiraController {
  constructor(private readonly jiraService: JiraService) {}

  @Get("oauth/start")
  @UseGuards(DemoAuthGuard)
  oauthStart() {
    return this.jiraService.oauthStart();
  }

  @Get("oauth/callback")
  oauthCallback(@Query("code") code?: string) {
    return this.jiraService.oauthCallback(code);
  }

  @Post("sync")
  @UseGuards(DemoAuthGuard)
  sync(@Headers("x-request-id") requestId?: string) {
    return this.jiraService.startSync("manual_sync", requestId ?? crypto.randomUUID());
  }

  @Get("sync-runs")
  @UseGuards(DemoAuthGuard)
  syncRuns() {
    return this.jiraService.listRuns();
  }
}


