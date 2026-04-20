import { Controller, Headers, Post, UnauthorizedException } from "@nestjs/common";

import { apiEnv } from "../../env";
import { type JiraService } from "../jira/jira.service";
import { type ReportsService } from "../reports/reports.service";

@Controller({ path: "jobs", version: "1" })
export class JobsController {
  constructor(
    private readonly jiraService: JiraService,
    private readonly reportsService: ReportsService,
  ) {}

  @Post("scheduled-refresh")
  scheduledRefresh(
    @Headers("x-cron-shared-secret") sharedSecret?: string,
    @Headers("x-request-id") requestId?: string,
  ) {
    if (sharedSecret !== apiEnv.CRON_SHARED_SECRET) {
      throw new UnauthorizedException("Invalid cron secret");
    }

    return this.jiraService.startSync("scheduled_refresh", requestId ?? crypto.randomUUID());
  }

  @Post("weekly-report")
  weeklyReport(@Headers("x-cron-shared-secret") sharedSecret?: string) {
    if (sharedSecret !== apiEnv.CRON_SHARED_SECRET) {
      throw new UnauthorizedException("Invalid cron secret");
    }

    return this.reportsService.generate();
  }
}


