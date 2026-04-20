import type { JiraIssue, MetricsSnapshot, RiskAssessment } from "./domain";

export function assessRisk(metrics: MetricsSnapshot, issues: JiraIssue[]): RiskAssessment {
  const reasons: string[] = [];
  let score = 0;

  if (metrics.sprintHealthScore < 70) {
    score += 30;
    reasons.push("Sprint health is below the healthy threshold.");
  }

  if (metrics.scopeChangeRate > 20) {
    score += 20;
    reasons.push("Scope increased materially after sprint start.");
  }

  if (metrics.carryoverRate > 15) {
    score += 20;
    reasons.push("Carryover is high relative to the sprint commitment.");
  }

  if (metrics.blockerCount > 0) {
    score += Math.min(25, metrics.blockerCount * 10);
    reasons.push("One or more blocked issues remain unresolved.");
  }

  if (issues.some((issue) => issue.blockedDays >= 3)) {
    score += 10;
    reasons.push("At least one issue has been blocked for multiple days.");
  }

  const boundedScore = Math.min(100, score);
  const level = boundedScore >= 70 ? "high" : boundedScore >= 40 ? "medium" : "low";
  const confidence = Math.min(95, 55 + reasons.length * 10);

  return {
    score: boundedScore,
    level,
    confidence,
    reasons,
  };
}
