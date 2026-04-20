import { Module } from "@nestjs/common";

import { AiModule } from "./modules/ai/ai.module";
import { AuthModule } from "./modules/auth/auth.module";
import { CopilotModule } from "./modules/copilot/copilot.module";
import { HealthModule } from "./modules/health/health.module";
import { JiraModule } from "./modules/jira/jira.module";
import { JobsModule } from "./modules/jobs/jobs.module";
import { MetricsModule } from "./modules/metrics/metrics.module";
import { ReportsModule } from "./modules/reports/reports.module";
import { RiskModule } from "./modules/risk/risk.module";
import { PrismaModule } from "./prisma/prisma.module";
import { SupabaseModule } from "./supabase/supabase.module";

@Module({
  imports: [
    PrismaModule,
    AuthModule,
    JiraModule,
    MetricsModule,
    RiskModule,
    ReportsModule,
    AiModule,
    CopilotModule,
    HealthModule,
    JobsModule,
    SupabaseModule,
  ],
})
export class AppModule {}


