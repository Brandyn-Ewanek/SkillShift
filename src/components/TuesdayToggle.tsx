"use client";

import { useState } from "react";

const MARK_STEPS = [
  { time: "7:00 AM", task: "Inbox Defense", detail: "Spends 45 minutes manually triaging 45 overnight emails and newsletters." },
  { time: "8:00 AM", task: "Biological API Mode", detail: "Downloads 3 CSVs from separate platforms, runs VLOOKUPs, and formats pivot tables." },
  { time: "10:00 AM", task: "Slide Assembly", detail: "Copy-pastes charts into a weekly deck while cortisol spikes." },
  { time: "10:30 AM", task: "Passive ChatGPT Prompt", detail: "Pastes bullet points to polish one vendor email. Exhausted before lunch." },
];

const ELENA_STEPS = [
  { time: "4:00 AM", task: "Event-Driven Trigger (Atlas)", detail: "Webhook catches a 15% conversion drop, pulls uptime logs via API, and spots a broken link." },
  { time: "4:02 AM", task: "Autonomous Tool Call", detail: "Deterministic script pauses wasted ad spend and drafts an escalation to the web team." },
  { time: "7:00 AM", task: "Control Room Review", detail: "Opens one dashboard: 45 emails triaged, weekly report compiled, 2 strategic sign-offs waiting." },
  { time: "7:15 AM", task: "High-Stakes Leverage", detail: "Approves the vendor draft over coffee and spends the morning on strategy and client trust." },
];

export default function TuesdayToggle() {
  const [mode, setMode] = useState<"elena" | "mark">("elena");
  const steps = mode === "elena" ? ELENA_STEPS : MARK_STEPS;

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/50">
      <div className="flex flex-col justify-between gap-4 border-b border-white/10 bg-zinc-900/80 p-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-blue-400">
            Chapter 1 Case Study &middot; Interactive Timeline
          </p>
          <h3 className="mt-1 text-lg font-bold text-white">
            {mode === "elena"
              ? "Elena (The Orchestrator) — 15 Minutes"
              : "Mark (The Executor) — 3.5 Hours"}
          </h3>
        </div>

        <div className="inline-flex rounded-lg border border-white/10 bg-zinc-950 p-1">
          <button
            type="button"
            onClick={() => setMode("mark")}
            className={
              "rounded-md px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider transition " +
              (mode === "mark" ? "bg-zinc-800 text-white" : "text-zinc-400 hover:text-white")
            }
          >
            2019 Executor
          </button>
          <button
            type="button"
            onClick={() => setMode("elena")}
            className={
              "rounded-md px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider transition " +
              (mode === "elena" ? "bg-red-600 text-white" : "text-zinc-400 hover:text-white")
            }
          >
            Agentic Orchestrator
          </button>
        </div>
      </div>

      <div className="grid divide-y divide-white/10 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
        {steps.map((s) => (
          <div key={s.time} className="p-6">
            <span
              className={
                "inline-block font-mono text-xs font-bold " +
                (mode === "elena" ? "text-blue-400" : "text-zinc-500")
              }
            >
              {s.time}
            </span>
            <h4 className="mt-2 text-base font-bold text-white">{s.task}</h4>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">{s.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
