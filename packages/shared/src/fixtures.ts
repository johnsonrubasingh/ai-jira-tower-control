import type { DashboardOverview, JiraIssue, JiraSprint, WeeklyReport } from "./domain";
import { calculateMetrics } from "./metrics";
import { assessRisk } from "./risk";

export const mockSprint: JiraSprint = {
  id: "sprint-42",
  boardId: "board-7",
  name: "Platform Reliability Sprint 42",
  startDate: "2026-04-14T00:00:00.000Z",
  endDate: "2026-04-27T00:00:00.000Z",
  goal: "Reduce blocker aging and stabilize release readiness",
  teamName: "Platform Ops",
};

export const mockIssues: JiraIssue[] = [
  {
    id: "10001",
    key: "OPS-101",
    summary: "Stabilize deployment rollback playbook",
    status: "Done",
    storyPoints: 5,
    blockedDays: 0,
    carriedOver: false,
    scopeAddedMidSprint: false,
    assignee: "Asha",
  },
  {
    id: "10002",
    key: "OPS-102",
    summary: "Investigate flaky regression suite",
    status: "Blocked",
    storyPoints: 8,
    blockedDays: 4,
    carriedOver: true,
    scopeAddedMidSprint: false,
    assignee: "Ravi",
  },
  {
    id: "10003",
    key: "OPS-103",
    summary: "Reduce failed deploy recovery time",
    status: "In Progress",
    storyPoints: 8,
    blockedDays: 1,
    carriedOver: false,
    scopeAddedMidSprint: true,
    assignee: "Nina",
  },
  {
    id: "10004",
    key: "OPS-104",
    summary: "Automate release checklist evidence capture",
    status: "To Do",
    storyPoints: 3,
    blockedDays: 0,
    carriedOver: false,
    scopeAddedMidSprint: true,
    assignee: "Joel",
  },
];

export function createMockDashboard(): DashboardOverview {
  const metrics = calculateMetrics(mockIssues, mockSprint);
  const risk = assessRisk(metrics, mockIssues);

  return {
    sprint: mockSprint,
    metrics,
    risk,
    topIssues: mockIssues.slice(0, 3),
  };
}

export function createMockReport(): WeeklyReport {
  const dashboard = createMockDashboard();

  return {
    id: "report-2026-04-20",
    generatedAt: "2026-04-20T09:00:00.000Z",
    headline: "Platform delivery is slipping due to blocker aging and mid-sprint scope churn.",
    summary: [
      `Sprint health is ${dashboard.metrics.sprintHealthScore}/100 with a ${dashboard.risk.level} risk posture.`,
      `${dashboard.metrics.blockerCount} blocked issue(s) are reducing completion predictability.`,
      `Scope change reached ${dashboard.metrics.scopeChangeRate}% this sprint.`,
    ],
    actions: [
      "Escalate the flaky regression blocker within 24 hours.",
      "Freeze new scope until blocked work returns to flow.",
      "Review release readiness evidence on the next leadership sync.",
    ],
    evidence: dashboard.topIssues.map((issue) => `${issue.key}: ${issue.summary}`),
  };
}
