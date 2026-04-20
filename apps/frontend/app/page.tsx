import Link from "next/link";

import { DashboardShell } from "../components/dashboard/dashboard-shell";
import { getDashboardData, getSessionData } from "../lib/api";

export default async function HomePage() {
  const [dashboard, session] = await Promise.all([getDashboardData(), getSessionData()]);

  return (
    <main className="mx-auto flex min-h-screen max-w-7xl flex-col gap-8 px-6 py-8 lg:px-10">
      <section className="flex flex-col gap-4 rounded-[28px] border border-white/60 bg-white/70 p-8 shadow-[0_20px_80px_rgba(15,23,42,0.08)] backdrop-blur">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-3">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-teal-700">AI Jira Tower Control</p>
            <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-slate-900">Executive reporting, sprint risk prediction, and an AI copilot grounded in Jira evidence.</h1>
            <p className="max-w-2xl text-base leading-7 text-slate-600">This starter is running in secure demo mode with mock Jira data so you can build the product safely before wiring live Atlassian credentials.</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-950 px-5 py-4 text-sm text-slate-50 shadow-lg">
            <div className="text-slate-300">Signed in as</div>
            <div className="font-medium">{session.user.email}</div>
            <div className="text-slate-300">Role: {session.user.role}</div>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link className="rounded-full bg-teal-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-800" href="/reports">Open Weekly Reports</Link>
          <Link className="rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50" href="/copilot">Ask Copilot</Link>
          <Link className="rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50" href="/settings/integrations">Integration Settings</Link>
        </div>
      </section>
      <DashboardShell dashboard={dashboard} />
    </main>
  );
}


