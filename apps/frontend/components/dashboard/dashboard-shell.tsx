import { type DashboardOverview } from "@control-tower/shared";

interface DashboardShellProps {
  dashboard: DashboardOverview;
}

const statCards = [
  { label: "Sprint health", valueKey: "sprintHealthScore", suffix: "/100" },
  { label: "Velocity trend", valueKey: "velocityTrend", suffix: " pts/day" },
  { label: "Carryover", valueKey: "carryoverRate", suffix: "%" },
  { label: "Scope churn", valueKey: "scopeChangeRate", suffix: "%" },
  { label: "Blocked issues", valueKey: "blockerCount", suffix: "" },
  { label: "Predictability", valueKey: "completionPredictability", suffix: "%" },
] as const;

export function DashboardShell({ dashboard }: DashboardShellProps) {
  return (
    <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {statCards.map((card) => (
            <article key={card.label} className="rounded-[24px] border border-white/60 bg-[var(--card)] p-5 shadow-[0_20px_60px_rgba(15,23,42,0.05)] backdrop-blur">
              <p className="text-sm font-medium text-slate-500">{card.label}</p>
              <p className="mt-4 text-3xl font-semibold text-slate-900">
                {dashboard.metrics[card.valueKey]}
                <span className="text-sm font-medium text-slate-500">{card.suffix}</span>
              </p>
            </article>
          ))}
        </div>
        <article className="rounded-[28px] border border-white/60 bg-[var(--card)] p-6 shadow-[0_20px_60px_rgba(15,23,42,0.05)] backdrop-blur">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700">Current sprint</p>
              <h2 className="mt-2 text-2xl font-semibold text-slate-900">{dashboard.sprint.name}</h2>
              <p className="mt-1 text-sm text-slate-600">{dashboard.sprint.teamName} · Goal: {dashboard.sprint.goal}</p>
            </div>
            <div className="rounded-2xl bg-slate-950 px-5 py-4 text-slate-50">
              <div className="text-xs uppercase tracking-[0.18em] text-slate-400">Risk level</div>
              <div className="mt-2 text-2xl font-semibold capitalize">{dashboard.risk.level}</div>
              <div className="text-sm text-slate-300">Confidence {dashboard.risk.confidence}%</div>
            </div>
          </div>
          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <div className="rounded-2xl bg-teal-50 p-5">
              <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-700">Risk reasons</h3>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-700">
                {dashboard.risk.reasons.map((reason) => <li key={reason}>{reason}</li>)}
              </ul>
            </div>
            <div className="rounded-2xl bg-slate-50 p-5">
              <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">Evidence issues</h3>
              <ul className="mt-3 space-y-3 text-sm leading-6 text-slate-700">
                {dashboard.topIssues.map((issue) => (
                  <li key={issue.id} className="rounded-xl border border-slate-200 bg-white p-3">
                    <div className="font-semibold text-slate-900">{issue.key}</div>
                    <div>{issue.summary}</div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      </div>
      <aside className="space-y-6">
        <article className="rounded-[28px] border border-white/60 bg-[var(--card)] p-6 shadow-[0_20px_60px_rgba(15,23,42,0.05)] backdrop-blur">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">Blocker aging</p>
          <div className="mt-4 text-5xl font-semibold text-slate-900">{dashboard.metrics.blockerAgingDays}<span className="text-lg text-slate-500"> days</span></div>
          <p className="mt-4 text-sm leading-6 text-slate-600">Use this card as the operational trigger for leadership attention and the future workflow automation layer.</p>
        </article>
        <article className="rounded-[28px] border border-white/60 bg-slate-950 p-6 text-slate-50 shadow-[0_20px_60px_rgba(15,23,42,0.16)]">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">Background processing</p>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-200">
            <li>Manual sync is available now through the backend API.</li>
            <li>Protected scheduled refresh and weekly report endpoints are scaffolded.</li>
            <li>Durable workflow orchestration is intentionally deferred until the sync path is stable.</li>
          </ul>
        </article>
      </aside>
    </section>
  );
}


