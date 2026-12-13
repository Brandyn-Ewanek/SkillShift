import Link from "next/link";
import ToolkitForm from "@/components/ToolkitForm";

const ASSETS = [
  {
    num: "01",
    value: "$47 Value",
    title: "The 80/20 AI Audit Matrix & Ctrl+C Tracker",
    desc: "Map your 60-minute cognitive leakage and separate Agent-Ready SOPs from Human-Critical judgment.",
  },
  {
    num: "02",
    value: "$47 Value",
    title: "The 4-Pillar Taste Rubric Scorecard",
    desc: "Pre-publish filter for Brand Architecture, Emotional Resonance, Contrarian Risk, and Signal-to-Noise.",
  },
  {
    num: "03",
    value: "$47 Value",
    title: "Context Engineering & Fracture Worksheets",
    desc: "The verbatim Constraint Test prompt plus a 3-node Input/Output blueprint for shattering complex work.",
  },
  {
    num: "04",
    value: "$97 Value",
    title: "The Orchestrator OKR Matrix & IT Pitch Scripts",
    desc: "Boardroom-ready metrics and fill-in-the-blank scripts for pitching IT a compliant Proof of Concept.",
  },
  {
    num: "05",
    value: "$29 Value",
    title: "The First 90 Days Action Plan Checklist",
    desc: "Weeks 1 through 12 condensed into a clear operational roadmap from Audit to Sovereign Megaphone.",
  },
  {
    num: "06",
    value: "$30 Value",
    title: "Biological API vs. Orchestrator Resume Checklist",
    desc: "Spot depreciating execution bullets and reframe your career around governance and liability.",
  },
];

export default function ToolkitPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-20">
      <div className="inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-3.5 py-1 font-mono text-xs font-semibold text-red-300">
        <span>skillshift.work/toolkit &middot; Total Value: $297 (Yours Free)</span>
      </div>

      <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
        Get the 90-Day Orchestrator&apos;s Toolkit + 5-Day Control Room Course
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-400">
        Every worksheet, rubric, prompt, and IT pitch script referenced in <em>The Skill Shift</em>—delivered alongside a 5-day email implementation sprint so you actually execute instead of letting another PDF collect dust.
      </p>

      <div className="mt-10 rounded-2xl border border-white/15 bg-zinc-900/70 p-6 sm:p-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-300">
            Unlock Instant Access
          </p>
          <span className="font-mono text-xs text-emerald-400">
            $297 Value &rarr; $0 Today
          </span>
        </div>
        <ToolkitForm
          source="toolkit-page"
          buttonLabel="Yes, Send Me the 90-Day Toolkit"
          becauseNote="Zero spam — because you only need the 6 exact frameworks to start offloading routine execution this week."
        />
        <p className="mt-4 font-mono text-xs text-zinc-500">
          Already unlocked or reading the book?{" "}
          <Link href="/toolkit/vault" className="text-blue-400 underline underline-offset-4 hover:text-blue-300">
            Go straight to the Interactive Vault &rarr;
          </Link>
        </p>
      </div>

      <div className="mt-14">
        <div className="mb-6 flex items-baseline justify-between border-b border-white/10 pb-4">
          <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-blue-400">
            Everything Stacked Inside
          </h2>
          <span className="font-mono text-xs text-zinc-400">
            Combined Value: <strong className="text-white">$297</strong>
          </span>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {ASSETS.map((asset) => (
            <div key={asset.num} className="rounded-2xl border border-white/10 bg-zinc-900/40 p-6">
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="font-bold text-blue-400">ASSET {asset.num}</span>
                <span className="text-zinc-500 line-through">{asset.value}</span>
              </div>
              <h3 className="mt-2 text-lg font-bold text-white">{asset.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{asset.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
