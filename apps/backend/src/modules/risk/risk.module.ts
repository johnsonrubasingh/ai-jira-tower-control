import { Module } from "@nestjs/common";

import { JiraModule } from "../jira/jira.module";
import { RiskController } from "./risk.controller";

@Module({
  imports: [JiraModule],
  controllers: [RiskController],
})
export class RiskModule {}


