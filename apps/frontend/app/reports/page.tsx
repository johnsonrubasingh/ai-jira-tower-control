import { getReportsData } from "../../lib/api";

export default async function ReportsPage() {
  const reports = await getReportsData();

  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col gap-6 px-6 py-8 lg:px-10">
      <header className="space-y-2">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-teal-700">Weekly reports</p>
        <h1 className="text-3xl font-semibold text-slate-900">Stored executive narratives</h1>
        <p className="max-w-2xl text-slate-600">Reports are generated on demand now and can later be triggered by a scheduled protected job.</p>
      </header>
      <section className="grid gap-4">
        {reports.map((report) => (
          <article key={report.id} className="rounded-[24px] border border-white/60 bg-white/75 p-6 shadow-[0_20px_80px_rgba(15,23,42,0.06)] backdrop-blur">
            <div className="flex flex-col gap-2">
              <div className="text-sm text-slate-500">Generated {new Date(report.generatedAt).toLocaleString()}</div>
              <h2 className="text-2xl font-semibold text-slate-900">{report.headline}</h2>
            </div>
            <div className="mt-4 grid gap-5 lg:grid-cols-3">
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">Summary</h3>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-700">
                  {report.summary.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">Actions</h3>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-700">
                  {report.actions.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">Evidence</h3>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-700">
                  {report.evidence.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}


