import { describe, expect, it } from "vitest";

import { mockIssues, mockSprint } from "./fixtures";
import { calculateMetrics } from "./metrics";

describe("calculateMetrics", () => {
  it("produces bounded executive metrics from the mock sprint", () => {
    const result = calculateMetrics(mockIssues, mockSprint);

    expect(result.sprintHealthScore).toBeGreaterThanOrEqual(0);
    expect(result.sprintHealthScore).toBeLessThanOrEqual(100);
    expect(result.blockerCount).toBe(1);
    expect(result.scopeChangeRate).toBeGreaterThan(0);
  });
});



