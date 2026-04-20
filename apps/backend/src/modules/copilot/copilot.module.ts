import { Module } from "@nestjs/common";

import { AiModule } from "../ai/ai.module";
import { JiraModule } from "../jira/jira.module";
import { CopilotController } from "./copilot.controller";

@Module({
  imports: [AiModule, JiraModule],
  controllers: [CopilotController],
})
export class CopilotModule {}


