import { Injectable } from "@nestjs/common";
import { type DashboardOverview, type SyncRun, createMockDashboard } from "@control-tower/shared";

@Injectable()
export class JiraService {
  private readonly syncRuns: SyncRun[] = [];

  getDashboard(): DashboardOverview {
    return createMockDashboard();
  }

  startSync(jobType: SyncRun["jobType"], requestId: string) {
    const run: SyncRun = {
      jobType,
      status: "success",
      startedAt: new Date().toISOString(),
      finishedAt: new Date().toISOString(),
      requestId,
    };

    this.syncRuns.unshift(run);
    return run;
  }

  listRuns(): SyncRun[] {
    return this.syncRuns;
  }

  oauthStart() {
    return {
      status: "pending",
      mode: "mock",
      nextStep: "Configure a dedicated Atlassian OAuth 2.0 (3LO) app before enabling live Jira auth.",
    };
  }

  oauthCallback(code?: string) {
    return {
      status: code ? "captured" : "missing_code",
      mode: "mock",
      note: "Callback is wired as a placeholder and intentionally does not exchange real credentials yet.",
    };
  }
}


