import { describe, expect, it } from "vitest";

import { getDashboardData } from "./api";

describe("getDashboardData", () => {
  it("falls back to fixture data when the API is unavailable", async () => {
    const dashboard = await getDashboardData();

    expect(dashboard.sprint.name).toContain("Sprint");
    expect(dashboard.metrics.sprintHealthScore).toBeGreaterThanOrEqual(0);
  });
});
