"use client";

import { useState } from "react";
import Link from "next/link";

export default function LeakageCalculator() {
  const [salary, setSalary] = useState<number>(110000);
  const [weeklyHours, setWeeklyHours] = useState<number>(14);

  const hourlyRate = Math.round(salary / 2080);
  const annualHours = weeklyHours * 48;
  const annualLeakage = annualHours * hourlyRate;

  let status = "Control Room Orchestrator";
  let statusColor = "text-blue-400 border-blue-500/40 bg-blue-950/40";
  let verdict =
    "Your execution drag is lean. Focus on governance, taste rubrics, and cross-functional leverage.";

  if (weeklyHours >= 15) {
    status = "High Biological API Risk";
    statusColor = "text-red-400 border-red-500/40 bg-red-950/40";
    verdict =
      "You are operating as a high-paid digital router. Offload the repeatable 80% before the market reprices it to compute cost.";
  } else if (weeklyHours >= 8) {
    status = "Transitional Executor";
    statusColor = "text-amber-300 border-amber-500/40 bg-amber-950/40";
    verdict =
      "You have real leverage on the table. Fracture your top three recurring workflows into a personal sandbox this month.";
  }

  return (
    <section id="calculator" className="border-y border-zinc-800 bg-zinc-900/40 py-20">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-10">
          <p className="font-mono text-xs uppercase tracking-widest text-red-500">
            Chapter 8 &middot; The Ctrl+C Audit
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Cognitive Leakage Calculator
          </h2>
          <p className="mt-3 max-w-2xl text-zinc-400">
            Estimate how much of your annual compensation is burned on copy-pasting, formatting reports, and repeatable SOP execution that an agentic workflow can handle for pennies.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-8 border border-zinc-800 bg-zinc-950 p-6 sm:p-8">
            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="salary" className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                  Annual Compensation
                </label>
                <span className="font-mono text-lg font-bold text-white">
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
                className="mt-4 w-full accent-red-600"
              />
              <div className="mt-1 flex justify-between font-mono text-xs text-zinc-500">
                <span>$50k</span>
                <span>~{"$" + hourlyRate}/hr</span>
                <span>$300k</span>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="hours" className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                  Weekly Manual / SOP Hours
                </label>
                <span className="font-mono text-lg font-bold text-white">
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
                className="mt-4 w-full accent-red-600"
              />
              <div className="mt-1 flex justify-between font-mono text-xs text-zinc-500">
                <span>2 hrs</span>
                <span>Copy-paste, CSVs, formatting</span>
                <span>35 hrs</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between border border-zinc-800 bg-zinc-950 p-6 sm:p-8">
            <div>
              <span className={"inline-block border px-3 py-1 font-mono text-xs uppercase tracking-wider " + statusColor}>
                {status}
              </span>
              <div className="mt-6">
                <p className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                  Annual Capital Trapped in Execution
                </p>
                <p className="mt-2 font-mono text-4xl font-bold text-white sm:text-5xl">
                  {"$" + annualLeakage.toLocaleString()}
                </p>
                <p className="mt-2 font-mono text-sm text-zinc-400">
                  {annualHours.toLocaleString()} reclaimable hours per year
                </p>
              </div>
              <p className="mt-5 text-sm leading-relaxed text-zinc-300">{verdict}</p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/toolkit"
                className="bg-red-600 px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-white hover:bg-red-500 transition"
              >
                Get the 90-Day Toolkit
              </Link>
              <Link
                href="/resumeconsultation"
                className="border border-zinc-700 px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-200 hover:border-zinc-400 hover:text-white transition"
              >
                Audit My Resume
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
