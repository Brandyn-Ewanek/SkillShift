"use client";

import { useState } from "react";
import Link from "next/link";

export default function LeakageCalculator() {
  const [salary, setSalary] = useState<number>(120000);
  const [weeklyHours, setWeeklyHours] = useState<number>(14);

  const hourlyRate = Math.round(salary / 2080);
  const annualHours = weeklyHours * 48;
  const annualLeakage = annualHours * hourlyRate;

  let status = "Control Room Ready";
  let badgeClass = "border-[#1d4ed8]/30 bg-blue-50 text-[#1d4ed8]";
  let verdict =
    "Your mechanical drag is lean. Focus on governance, taste rubrics, and cross-functional orchestration.";

  if (weeklyHours >= 15) {
    status = "High Biological API Risk";
    badgeClass = "border-[#c81e1e]/30 bg-red-50 text-[#c81e1e]";
    verdict =
      "You are a high-paid asset doing $2/hour API work. Offload your repeatable 80% before the market reprices it to compute cost.";
  } else if (weeklyHours >= 8) {
    status = "Transitional Executor";
    badgeClass = "border-amber-500/40 bg-amber-50 text-amber-800";
    verdict =
      "Significant capital is trapped in manual handoffs. Fracture your top three recurring workflows into a personal sandbox this month.";
  }

  return (
    <section id="calculator" className="border-y border-stone-200 bg-white py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#c81e1e]">
              Chapter 8 &middot; The Ctrl+C Audit
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#111113] sm:text-4xl">
              How much of your salary is trapped in manual execution?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-stone-600">
              Every time you copy-paste between tabs, format a CSV, or manually assemble a recurring deck, you are acting as a Biological API. Calculate your annual cognitive leakage.
            </p>

            <div className="mt-8 space-y-7 border-t border-stone-200 pt-7">
              <div>
                <div className="flex items-baseline justify-between">
                  <label htmlFor="salary" className="font-mono text-xs font-semibold uppercase tracking-wider text-stone-500">
                    Annual Compensation
                  </label>
                  <span className="font-mono text-xl font-bold text-[#111113]">
                    {"$" + salary.toLocaleString()}
                  </span>
                </div>
                <input
                  id="salary"
                  type="range"
                  min={50000}
                  max={300000}
                  step={5000}
                  value={salary}
                  onChange={(e) => setSalary(Number(e.target.value))}
                  className="mt-3 w-full accent-[#c81e1e]"
                />
                <div className="mt-1 flex justify-between font-mono text-[11px] text-stone-400">
                  <span>$50k</span>
                  <span>~{"$" + hourlyRate}/hr</span>
                  <span>$300k</span>
                </div>
              </div>

              <div>
                <div className="flex items-baseline justify-between">
                  <label htmlFor="hours" className="font-mono text-xs font-semibold uppercase tracking-wider text-stone-500">
                    Weekly Manual / SOP Hours
                  </label>
                  <span className="font-mono text-xl font-bold text-[#111113]">
                    {weeklyHours} hrs / wk
                  </span>
                </div>
                <input
                  id="hours"
                  type="range"
                  min={2}
                  max={35}
                  step={1}
                  value={weeklyHours}
                  onChange={(e) => setWeeklyHours(Number(e.target.value))}
                  className="mt-3 w-full accent-[#c81e1e]"
                />
                <div className="mt-1 flex justify-between font-mono text-[11px] text-stone-400">
                  <span>2 hrs</span>
                  <span>Copy-paste, CSVs, status decks</span>
                  <span>35 hrs</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="border border-stone-200 bg-[#faf9f6] p-8 sm:p-10">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 pb-5">
                <span className="font-mono text-xs uppercase tracking-widest text-stone-500">
                  Diagnostic Output
                </span>
                <span className={"border px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider " + badgeClass}>
                  {status}
                </span>
              </div>

              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-stone-500">
                    Annual Execution Leakage
                  </p>
                  <p className="mt-2 font-mono text-4xl font-bold tracking-tight text-[#111113] sm:text-5xl">
                    {"$" + annualLeakage.toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-stone-500">
                    Reclaimable Bandwidth
                  </p>
                  <p className="mt-2 font-mono text-4xl font-bold tracking-tight text-[#1d4ed8] sm:text-5xl">
                    {annualHours.toLocaleString()} <span className="text-lg font-normal text-stone-500">hrs/yr</span>
                  </p>
                </div>
              </div>

              <p className="mt-6 border-l-2 border-[#c81e1e] pl-4 text-sm leading-relaxed text-stone-700">
                {verdict}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/toolkit"
                  className="bg-[#111113] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#c81e1e]"
                >
                  Download the 90-Day Toolkit
                </Link>
                <Link
                  href="/resumeconsultation"
                  className="border border-stone-300 bg-white px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#111113] transition hover:border-[#111113]"
                >
                  Run Free AI Resume Audit
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
