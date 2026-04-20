import { Body, Controller, Post, UseGuards } from "@nestjs/common";
import { IsString, MaxLength, MinLength } from "class-validator";
import type { JiraIssue } from "@control-tower/shared";

import { DemoAuthGuard } from "../../common/guards/demo-auth.guard";
import { type AiService } from "../ai/ai.service";
import { type JiraService } from "../jira/jira.service";

class CopilotDto {
  @IsString()
  @MinLength(3)
  @MaxLength(500)
  question!: string;
}

@Controller({ path: "copilot", version: "1" })
export class CopilotController {
  constructor(
    private readonly aiService: AiService,
    private readonly jiraService: JiraService,
  ) {}

  @Post("chat")
  @UseGuards(DemoAuthGuard)
  chat(@Body() body: CopilotDto) {
    const dashboard = this.jiraService.getDashboard();
    const evidence = dashboard.topIssues.map((issue: JiraIssue) => `${issue.key}: ${issue.summary}`);
    const response = this.aiService.buildNarrative(body.question, evidence);

    return {
      answer: response.answer,
      citations: response.citations,
      safeContext: [response.safeQuestion, `Risk level: ${dashboard.risk.level}`],
    };
  }
}


