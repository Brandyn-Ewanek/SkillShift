"use client";

import { useState, FormEvent } from "react";

interface ToolkitFormProps {
  source: string;
  buttonLabel?: string;
  becauseNote?: string;
}

export default function ToolkitForm({
  source,
  buttonLabel = "Yes, Send Me the 90-Day Toolkit",
  becauseNote = "Instant access — because you should be able to audit your workflow in under 15 minutes without reading a 200-page manual first.",
}: ToolkitFormProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setMessage(data.error || "Please enter a valid email address.");
        return;
      }
      setStatus("success");
      setMessage("You are in. Your Skill Shift Toolkit and 5-Day Control Room sequence are unlocked.");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@company.com"
          className="flex-1 rounded-lg border border-white/15 bg-zinc-950 px-4 py-3.5 text-sm text-white placeholder-zinc-500 focus:border-red-500 focus:outline-none"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="rounded-lg bg-red-600 px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-white shadow-lg shadow-red-600/20 transition hover:bg-red-500 disabled:opacity-50"
        >
          {status === "loading" ? "Sending..." : buttonLabel}
        </button>
      </form>
      {becauseNote && status !== "success" && (
        <p className="mt-2.5 text-xs text-zinc-400">{becauseNote}</p>
      )}
      {status === "error" && (
        <p className="mt-3 font-mono text-xs text-red-400">{message}</p>
      )}
      {status === "success" && (
        <div className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-950/30 p-4 text-sm text-emerald-200">
          <p className="font-semibold">{message}</p>
          <p className="mt-1 text-xs text-emerald-300/80">
            Includes all 6 assets ($297 value): 80/20 AI Audit Matrix, 4-Pillar Taste Rubric, Context Engineering Constraint Test, Fracture Exercise, Orchestrator OKR Matrix, and the 90-Day Action Plan.
          </p>
        </div>
      )}
    </div>
  );
}
