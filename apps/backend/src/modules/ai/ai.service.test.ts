import { describe, expect, it } from "vitest";

import { AiService } from "./ai.service";

describe("AiService", () => {
  it("redacts obvious credentials and emails from prompt text", () => {
    const service = new AiService();
    const result = service.sanitizePrompt("Bearer secret-token contact me at owner@example.com");

    expect(result).not.toContain("secret-token");
    expect(result).not.toContain("owner@example.com");
    expect(result).toContain("[REDACTED_TOKEN]");
    expect(result).toContain("[REDACTED_EMAIL]");
  });
});
