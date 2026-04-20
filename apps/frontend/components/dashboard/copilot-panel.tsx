"use client";

import { type FormEvent, useState } from "react";

import { chatWithCopilot } from "../../lib/api-client";

export function CopilotPanel() {
  const [question, setQuestion] = useState("Why is this sprint considered risky?");
  const [answer, setAnswer] = useState<string | null>(null);
  const [citations, setCitations] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);

    try {
      const response = await chatWithCopilot(question);
      setAnswer(response.answer);
      setCitations(response.citations);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section className="grid gap-6 rounded-[28px] border border-white/60 bg-white/75 p-6 shadow-[0_20px_80px_rgba(15,23,42,0.06)] backdrop-blur">
      <form className="grid gap-4" onSubmit={handleSubmit}>
        <label className="text-sm font-semibold text-slate-700" htmlFor="question">Question</label>
        <textarea
          id="question"
          className="min-h-32 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none ring-0 transition focus:border-teal-500"
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
        />
        <button className="inline-flex w-fit rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-500" disabled={isLoading} type="submit">
          {isLoading ? "Thinking..." : "Ask Copilot"}
        </button>
      </form>
      <div className="grid gap-4 rounded-2xl bg-slate-50 p-5">
        <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">Grounded answer</h2>
        <p className="text-sm leading-7 text-slate-700">{answer ?? "Ask a question to see a safe, evidence-backed explanation."}</p>
        {citations.length > 0 ? (
          <ul className="space-y-2 text-sm text-slate-600">
            {citations.map((citation) => <li key={citation}>{citation}</li>)}
          </ul>
        ) : null}
      </div>
    </section>
  );
}


