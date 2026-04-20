import { Injectable } from "@nestjs/common";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { type WeeklyReport, createMockReport } from "@control-tower/shared";

import { PrismaService } from "../../prisma/prisma.service";

@Injectable()
export class ReportsService {
  private readonly reportsPath = path.resolve(process.cwd(), ".data", "weekly-reports.json");

  constructor(private readonly prisma: PrismaService) {}

  async list() {
    if (process.env.DATABASE_URL) {
      return this.listFromDatabase();
    }

    return this.readReports();
  }

  async generate() {
    const report: WeeklyReport = {
      ...createMockReport(),
      id: `report-${Date.now()}`,
      generatedAt: new Date().toISOString(),
    };

    if (process.env.DATABASE_URL) {
      return this.createInDatabase(report);
    }

    const reports = await this.readReports();
    reports.unshift(report);
    await this.writeReports(reports);
    return report;
  }

  private async listFromDatabase() {
    const organization = await this.ensureDefaultOrganization();
    const reports = await this.prisma.weeklyReport.findMany({
      where: { organizationId: organization.id },
      orderBy: { generatedAt: "desc" },
    });

    if (reports.length === 0) {
      return this.readReports();
    }

    return reports.map((report) => {
      const body = report.body as {
        summary?: unknown;
        actions?: unknown;
        evidence?: unknown;
      };

      return {
        id: report.id,
        generatedAt: report.generatedAt.toISOString(),
        headline: report.headline,
        summary: asStringArray(body.summary),
        actions: asStringArray(body.actions),
        evidence: asStringArray(body.evidence),
      };
    });
  }

  private async createInDatabase(report: WeeklyReport) {
    const organization = await this.ensureDefaultOrganization();
    const created = await this.prisma.weeklyReport.create({
      data: {
        organizationId: organization.id,
        headline: report.headline,
        generatedAt: new Date(report.generatedAt),
        body: {
          summary: report.summary,
          actions: report.actions,
          evidence: report.evidence,
        },
      },
    });

    return {
      ...report,
      id: created.id,
      generatedAt: created.generatedAt.toISOString(),
    };
  }

  private async ensureDefaultOrganization() {
    const existing = await this.prisma.organization.findFirst({
      where: { name: "Demo Organization" },
      select: { id: true },
    });

    if (existing) {
      return existing;
    }

    return this.prisma.organization.create({
      data: { name: "Demo Organization" },
      select: { id: true },
    });
  }

  private async readReports() {
    try {
      const file = await readFile(this.reportsPath, "utf8");
      const reports = JSON.parse(file) as WeeklyReport[];

      return Array.isArray(reports) && reports.length > 0 ? reports : [createMockReport()];
    } catch {
      const fallback = [createMockReport()];
      await this.writeReports(fallback);
      return fallback;
    }
  }

  private async writeReports(reports: WeeklyReport[]) {
    await mkdir(path.dirname(this.reportsPath), { recursive: true });
    await writeFile(this.reportsPath, JSON.stringify(reports, null, 2), "utf8");
  }
}

function asStringArray(value: unknown) {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.filter((item): item is string => typeof item === "string");
}


