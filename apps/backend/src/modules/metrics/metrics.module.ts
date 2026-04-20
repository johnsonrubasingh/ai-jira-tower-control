import { Module } from "@nestjs/common";

import { JiraModule } from "../jira/jira.module";
import { MetricsController } from "./metrics.controller";

@Module({
  imports: [JiraModule],
  controllers: [MetricsController],
})
export class MetricsModule {}


