"use client";

import { useState, FormEvent } from "react";

interface ToolkitFormProps {
  source: string;
  buttonLabel?: string;
  theme?: "light" | "dark";
}

export default function ToolkitForm({
  source,
  buttonLabel = "Unlock the Free Toolkit",
  theme = "light",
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
      setMessage("Access unlocked. Check your inbox or explore the frameworks below.");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  }

  const inputClass =
    theme === "dark"
      ? "flex-1 border border-stone-700 bg-stone-900 px-4 py-3.5 text-sm text-white placeholder-stone-400 focus:border-[#c81e1e] focus:outline-none"
      : "flex-1 border border-stone-300 bg-white px-4 py-3.5 text-sm text-[#111113] placeholder-stone-400 focus:border-[#111113] focus:outline-none";

  return (
    <div>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@company.com"
          className={inputClass}
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="bg-[#c81e1e] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#a61717] disabled:opacity-50"
        >
          {status === "loading" ? "Unlocking..." : buttonLabel}
        </button>
      </form>
      {status === "error" && (
        <p className="mt-3 font-mono text-xs text-red-500">{message}</p>
      )}
      {status === "success" && (
        <div
          className={
            "mt-4 border p-4 text-sm " +
            (theme === "dark"
              ? "border-emerald-500/40 bg-emerald-950/40 text-emerald-200"
              : "border-emerald-300 bg-emerald-50 text-emerald-900")
          }
        >
          <p className="font-semibold">{message}</p>
          <p className="mt-1 text-xs opacity-80">
            Includes: 80/20 AI Audit Matrix, 4-Pillar Taste Rubric, Context Engineering Constraint Test, Fracture Exercise, Orchestrator OKR Matrix, and the 90-Day Action Plan.
          </p>
        </div>
      )}
    </div>
  );
}
