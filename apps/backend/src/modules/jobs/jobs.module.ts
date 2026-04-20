import { Module } from "@nestjs/common";

import { JiraModule } from "../jira/jira.module";
import { ReportsModule } from "../reports/reports.module";
import { JobsController } from "./jobs.controller";

@Module({
  imports: [JiraModule, ReportsModule],
  controllers: [JobsController],
})
export class JobsModule {}


