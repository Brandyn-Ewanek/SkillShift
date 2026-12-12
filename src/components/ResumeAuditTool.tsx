"use client";

import { useState, FormEvent } from "react";
import ToolkitForm from "./ToolkitForm";

interface AuditResult {
  score: number;
  tier: string;
  summary: string;
  traps: string[];
  strengths: string[];
  rewrites: { before: string; after: string; pillar: string }[];
}

const SAMPLE_RESUME = [
  "Senior Data Analyst - Acme Financial (2022 - Present)",
  "- Manually pulled weekly CSV exports from Salesforce and formatted pivot tables in Excel for leadership.",
  "- Wrote Python scripts and debugged pandas dataframes to clean recurring marketing reports.",
  "- Maintained standard operating procedures (SOPs) and assisted managers with ad-hoc SQL queries.",
  "- Built PowerPoint slide decks summarizing monthly KPIs and sent status emails to stakeholders.",
].join("\n");

export default function ResumeAuditTool() {
  const [resumeText, setResumeText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<AuditResult | null>(null);

  async function handleAudit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/resume-audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resumeText }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to analyze resume.");
        setLoading(false);
        return;
      }
      setResult(data);
    } catch {
      setError("Network error while running the audit. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-10">
      <form onSubmit={handleAudit} className="rounded-2xl border border-white/10 bg-zinc-900/50 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label htmlFor="resume-input" className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-300">
            Paste Your Experience Bullets
          </label>
          <button
            type="button"
            onClick={() => setResumeText(SAMPLE_RESUME)}
            className="font-mono text-xs font-semibold text-blue-400 underline underline-offset-4 hover:text-blue-300"
          >
            Load Sample Resume
          </button>
        </div>

        <textarea
          id="resume-input"
          rows={9}
          required
          value={resumeText}
          onChange={(e) => setResumeText(e.target.value)}
          placeholder="Paste 4 to 15 bullet points from your current resume (strip personal contact details)..."
          className="mt-4 w-full rounded-xl border border-white/15 bg-zinc-950 p-4 font-mono text-xs leading-relaxed text-zinc-100 placeholder-zinc-600 focus:border-red-500 focus:outline-none"
        />

        {error && <p className="mt-3 font-mono text-xs text-red-400">{error}</p>}

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-zinc-500">
            Evaluated against The Skill Shift pillars: Execution Traps, Systems Architecture, Empathy Broker, and Liability Premium.
          </p>
          <button
            type="submit"
            disabled={loading}
            className="rounded-lg bg-red-600 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white shadow-lg shadow-red-600/20 transition hover:bg-red-500 disabled:opacity-50"
          >
            {loading ? "Auditing..." : "Run Orchestrator Audit"}
          </button>
        </div>
      </form>

      {result && (
        <div className="space-y-8 rounded-2xl border border-white/10 bg-zinc-900/70 p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-zinc-400">
                Orchestrator Readiness Score
              </p>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="font-mono text-5xl font-bold text-white">{result.score}</span>
                <span className="font-mono text-sm text-zinc-500">/ 100</span>
              </div>
            </div>
            <div className="sm:text-right">
              <span className="inline-block rounded-full border border-red-500/40 bg-red-500/10 px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-red-300">
                {result.tier}
              </span>
              <p className="mt-2 max-w-md text-sm text-zinc-300">{result.summary}</p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-red-500/20 bg-red-950/20 p-5">
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-red-400">
                Biological API Signals Detected
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-zinc-300">
                {result.traps.map((item, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="font-bold text-red-400">&times;</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-blue-500/20 bg-blue-950/20 p-5">
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-blue-400">
                Orchestrator Signals Found
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-zinc-300">
                {result.strengths.map((item, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="font-bold text-blue-400">&rarr;</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-400">
              Recommended Orchestrator Reframes
            </h3>
            <div className="mt-4 space-y-4">
              {result.rewrites.map((rw, idx) => (
                <div key={idx} className="rounded-xl border border-white/10 bg-zinc-950 p-5">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-blue-400">
                    {rw.pillar}
                  </span>
                  <p className="mt-2 text-xs text-zinc-500 line-through">{rw.before}</p>
                  <p className="mt-2 text-sm font-medium text-zinc-100">{rw.after}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-zinc-900 to-zinc-950 p-8 sm:p-10">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-red-400">
          1-on-1 Resume Re-Architecture
        </p>
        <h3 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
          Join the Priority Waitlist for Live Consultation Slots
        </h3>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400">
          Monthly 1-on-1 consultation slots with Brandyn Ewanek are strictly limited. We rip your current resume down to the studs and rebuild your narrative around governance, architecture, and the Liability Premium.
        </p>
        <div className="mt-6 max-w-xl">
          <ToolkitForm source="resume-waitlist" buttonLabel="Join Priority Waitlist" />
        </div>
      </div>
    </div>
  );
}
