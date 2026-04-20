import { Injectable } from "@nestjs/common";

@Injectable()
export class AiService {
  sanitizePrompt(input: string) {
    return input
      .replace(/Bearer\s+[A-Za-z0-9\-_.]+/gi, "[REDACTED_TOKEN]")
      .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, "[REDACTED_EMAIL]")
      .trim();
  }

  buildNarrative(question: string, evidence: string[]) {
    const safeQuestion = this.sanitizePrompt(question);

    return {
      safeQuestion,
      answer: `Based on the current sprint signals, the safest interpretation is: ${safeQuestion || "Focus on blockers and scope control."}`,
      citations: evidence,
    };
  }
}


