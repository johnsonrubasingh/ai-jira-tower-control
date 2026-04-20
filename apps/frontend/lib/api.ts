import { type CopilotResponse, type DashboardOverview, type MetricsSnapshot, type WeeklyReport, createMockDashboard, createMockReport } from "@control-tower/shared";

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api/v1";
const demoHeaders = {
  "x-demo-role": "owner",
  "x-demo-email": "owner@example.com",
};

async function fetchJson<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers: {
      "content-type": "application/json",
      ...demoHeaders,
      ...(init?.headers ?? {}),
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return (await response.json()) as T;
}

export async function getDashboardData(): Promise<DashboardOverview> {
  try {
    const metrics = await fetchJson<MetricsSnapshot>("/metrics/overview");
    return {
      ...createMockDashboard(),
      metrics,
    };
  } catch {
    return createMockDashboard();
  }
}

export async function getSessionData() {
  try {
    return await fetchJson<{ user: { email: string; role: string } }>("/auth/session");
  } catch {
    return { user: { email: "owner@example.com", role: "owner" } };
  }
}

export async function getReportsData(): Promise<WeeklyReport[]> {
  try {
    return await fetchJson<WeeklyReport[]>("/reports");
  } catch {
    return [createMockReport()];
  }
}

export async function postCopilot(question: string): Promise<CopilotResponse> {
  try {
    return await fetchJson<CopilotResponse>("/copilot/chat", {
      method: "POST",
      body: JSON.stringify({ question }),
    });
  } catch {
    return {
      answer: "The demo API is unavailable, so the frontend is showing a local fixture-backed explanation instead.",
      citations: createMockDashboard().topIssues.map((issue) => `${issue.key}: ${issue.summary}`),
      safeContext: [question],
    };
  }
}


