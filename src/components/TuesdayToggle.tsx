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
    <div className="border border-stone-200 bg-white shadow-sm">
      <div className="flex flex-col justify-between gap-4 border-b border-stone-200 bg-stone-50/70 p-5 sm:flex-row sm:items-center sm:px-8">
        <div>
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-stone-500">
            Chapter 1 Case Study &middot; Interactive Timeline
          </p>
          <h3 className="mt-1 text-lg font-bold text-[#111113]">
            {mode === "elena"
              ? "Elena (The Orchestrator) — 15 Minutes"
              : "Mark (The Executor) — 3.5 Hours"}
          </h3>
        </div>

        <div className="inline-flex border border-stone-300 bg-white p-1">
          <button
            type="button"
            onClick={() => setMode("mark")}
            className={
              "px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider transition " +
              (mode === "mark"
                ? "bg-[#111113] text-white"
                : "text-stone-600 hover:text-[#111113]")
            }
          >
            2019 Executor
          </button>
          <button
            type="button"
            onClick={() => setMode("elena")}
            className={
              "px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider transition " +
              (mode === "elena"
                ? "bg-[#c81e1e] text-white"
                : "text-stone-600 hover:text-[#111113]")
            }
          >
            Agentic Orchestrator
          </button>
        </div>
      </div>

      <div className="grid divide-y divide-stone-200 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
        {steps.map((s) => (
          <div key={s.time} className="p-6">
            <span
              className={
                "inline-block font-mono text-xs font-bold " +
                (mode === "elena" ? "text-[#1d4ed8]" : "text-stone-400")
              }
            >
              {s.time}
            </span>
            <h4 className="mt-2 font-sans text-base font-bold text-[#111113]">{s.task}</h4>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">{s.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
