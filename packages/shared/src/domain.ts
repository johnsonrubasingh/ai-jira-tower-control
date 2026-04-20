export type UserRole = "owner" | "viewer";
export type SyncJobType = "manual_sync" | "scheduled_refresh" | "weekly_report";
export type JobStatus = "idle" | "running" | "success" | "error";

export interface JiraIssue {
  id: string;
  key: string;
  summary: string;
  status: "Done" | "In Progress" | "Blocked" | "To Do";
  storyPoints: number;
  blockedDays: number;
  carriedOver: boolean;
  scopeAddedMidSprint: boolean;
  assignee: string;
}

export interface JiraSprint {
  id: string;
  boardId: string;
  name: string;
  startDate: string;
  endDate: string;
  goal: string;
  teamName: string;
}

export interface SyncRun {
  jobType: SyncJobType;
  status: JobStatus;
  startedAt: string;
  finishedAt?: string;
  requestId: string;
  errorSummary?: string;
}

export interface MetricsSnapshot {
  sprintHealthScore: number;
  velocityTrend: number;
  carryoverRate: number;
  scopeChangeRate: number;
  blockerCount: number;
  blockerAgingDays: number;
  completionPredictability: number;
}

export interface RiskAssessment {
  score: number;
  level: "low" | "medium" | "high";
  confidence: number;
  reasons: string[];
}

export interface DashboardOverview {
  sprint: JiraSprint;
  metrics: MetricsSnapshot;
  risk: RiskAssessment;
  topIssues: JiraIssue[];
}

export interface WeeklyReport {
  id: string;
  generatedAt: string;
  headline: string;
  summary: string[];
  actions: string[];
  evidence: string[];
}

export interface CopilotResponse {
  answer: string;
  citations: string[];
  safeContext: string[];
}



