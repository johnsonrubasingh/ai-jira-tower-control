export default function IntegrationSettingsPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col gap-6 px-6 py-8 lg:px-10">
      <header className="space-y-2">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-teal-700">Integrations</p>
        <h1 className="text-3xl font-semibold text-slate-900">Jira credentials stay backend-only.</h1>
        <p className="max-w-2xl text-slate-600">Live Atlassian OAuth is intentionally deferred. This screen explains the safe rollout path before any real workspace is connected.</p>
      </header>
      <section className="grid gap-4 rounded-[24px] border border-white/60 bg-white/75 p-6 shadow-[0_20px_80px_rgba(15,23,42,0.06)] backdrop-blur">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Current mode</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">Mock-only. No live Jira credential is required or stored in the frontend.</p>
        </div>
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Safe next step</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">Create a dedicated Atlassian 3LO app for development, then store the client ID and secret only in Vercel backend environment variables.</p>
        </div>
      </section>
    </main>
  );
}


