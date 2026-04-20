import type { JiraIssue, JiraSprint, MetricsSnapshot } from "./domain";

function percentage(numerator: number, denominator: number) {
  if (denominator === 0) {
    return 0;
  }

  return Math.round((numerator / denominator) * 100);
}

export function calculateMetrics(issues: JiraIssue[], sprint: JiraSprint): MetricsSnapshot {
  const totalPoints = issues.reduce((sum, issue) => sum + issue.storyPoints, 0);
  const donePoints = issues
    .filter((issue) => issue.status === "Done")
    .reduce((sum, issue) => sum + issue.storyPoints, 0);
  const carryoverCount = issues.filter((issue) => issue.carriedOver).length;
  const scopeAddedCount = issues.filter((issue) => issue.scopeAddedMidSprint).length;
  const blockers = issues.filter((issue) => issue.status === "Blocked");
  const averageBlockerAge = blockers.length
    ? Math.round(blockers.reduce((sum, issue) => sum + issue.blockedDays, 0) / blockers.length)
    : 0;
  const daysInSprint = Math.max(
    1,
    Math.ceil(
      (new Date(sprint.endDate).getTime() - new Date(sprint.startDate).getTime()) /
        (1000 * 60 * 60 * 24),
    ),
  );
  const completionPredictability = percentage(donePoints, totalPoints);
  const scopePenalty = Math.min(scopeAddedCount * 4, 20);
  const carryoverPenalty = Math.min(carryoverCount * 5, 25);
  const blockerPenalty = Math.min(blockers.length * 8 + averageBlockerAge * 2, 30);
  const health = Math.max(0, 100 - scopePenalty - carryoverPenalty - blockerPenalty);

  return {
    sprintHealthScore: health,
    velocityTrend: Math.max(0, Math.round((donePoints / daysInSprint) * 10)),
    carryoverRate: percentage(carryoverCount, issues.length),
    scopeChangeRate: percentage(scopeAddedCount, issues.length),
    blockerCount: blockers.length,
    blockerAgingDays: averageBlockerAge,
    completionPredictability,
  };
}
