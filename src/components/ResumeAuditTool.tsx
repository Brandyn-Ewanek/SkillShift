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
    <div className="space-y-12">
      <form onSubmit={handleAudit} className="border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label htmlFor="resume-input" className="font-mono text-xs font-bold uppercase tracking-wider text-[#111113]">
            Paste Your Experience Bullets
          </label>
          <button
            type="button"
            onClick={() => setResumeText(SAMPLE_RESUME)}
            className="font-mono text-xs font-semibold text-[#1d4ed8] underline underline-offset-4 hover:text-[#111113]"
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
          className="mt-4 w-full border border-stone-300 bg-[#faf9f6] p-4 font-mono text-xs leading-relaxed text-[#111113] placeholder-stone-400 focus:border-[#111113] focus:outline-none"
        />

        {error && <p className="mt-3 font-mono text-xs text-[#c81e1e]">{error}</p>}

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-stone-500">
            Scored against The Skill Shift pillars: Execution Traps, Systems Architecture, Empathy Broker, and Liability Premium.
          </p>
          <button
            type="submit"
            disabled={loading}
            className="bg-[#c81e1e] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#111113] disabled:opacity-50"
          >
            {loading ? "Auditing..." : "Run Orchestrator Audit"}
          </button>
        </div>
      </form>

      {result && (
        <div className="space-y-8 border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-stone-200 pb-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-stone-500">
                Orchestrator Readiness Score
              </p>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="font-mono text-5xl font-bold text-[#111113]">{result.score}</span>
                <span className="font-mono text-sm text-stone-400">/ 100</span>
              </div>
            </div>
            <div className="sm:text-right">
              <span className="inline-block border border-[#c81e1e]/30 bg-red-50 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#c81e1e]">
                {result.tier}
              </span>
              <p className="mt-2 max-w-md text-sm text-stone-600">{result.summary}</p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="border border-red-200/80 bg-red-50/40 p-5">
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#c81e1e]">
                Biological API Signals Detected
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-stone-700">
                {result.traps.map((item, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="font-bold text-[#c81e1e]">&times;</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-blue-200/80 bg-blue-50/40 p-5">
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#1d4ed8]">
                Orchestrator Signals Found
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-stone-700">
                {result.strengths.map((item, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="font-bold text-[#1d4ed8]">&rarr;</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-stone-500">
              Recommended Orchestrator Reframes
            </h3>
            <div className="mt-4 space-y-4">
              {result.rewrites.map((rw, idx) => (
                <div key={idx} className="border border-stone-200 bg-[#faf9f6] p-5">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#1d4ed8]">
                    {rw.pillar}
                  </span>
                  <p className="mt-2 text-xs text-stone-500 line-through">{rw.before}</p>
                  <p className="mt-2 text-sm font-semibold text-[#111113]">{rw.after}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="dot-matrix-dark border border-stone-800 bg-[#111113] p-8 text-white sm:p-10">
        <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#ef4444]">
          1-on-1 Resume Re-Architecture
        </p>
        <h3 className="mt-2 font-serif text-2xl font-semibold sm:text-3xl">
          Join the Priority Waitlist for Live Consultation Slots
        </h3>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stone-300">
          Monthly 1-on-1 consultation slots with Brandyn Ewanek are strictly limited. We rip your current resume down to the studs and rebuild your narrative around governance, architecture, and the Liability Premium.
        </p>
        <div className="mt-6 max-w-xl">
          <ToolkitForm
            source="resume-waitlist"
            buttonLabel="Join Priority Waitlist"
            theme="dark"
          />
        </div>
      </div>
    </div>
  );
}
