import { CopilotPanel } from "../../components/dashboard/copilot-panel";

export default function CopilotPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col gap-6 px-6 py-8 lg:px-10">
      <header className="space-y-2">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-teal-700">Copilot</p>
        <h1 className="text-3xl font-semibold text-slate-900">Ask grounded questions about sprint risk and delivery health.</h1>
        <p className="max-w-2xl text-slate-600">The current implementation sanitizes prompts and answers from mock-backed evidence, keeping secrets out of AI context.</p>
      </header>
      <CopilotPanel />
    </main>
  );
}


