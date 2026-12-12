import ToolkitForm from "@/components/ToolkitForm";

const ASSETS = [
  {
    title: "1. The 80/20 AI Audit Matrix & Ctrl+C Tracker",
    desc: "Map your weekly cognitive leakage and separate Agent-Ready SOPs from Human-Critical judgment.",
  },
  {
    title: "2. The 4-Pillar Taste Rubric",
    desc: "Pre-publish scorecard for Brand Architecture, Emotional Resonance, Contrarian Risk, and Signal-to-Noise.",
  },
  {
    title: "3. Context Engineering & Fracture Worksheets",
    desc: "The verbatim Constraint Test prompt plus a 3-node Input/Output template for shattering complex tasks.",
  },
  {
    title: "4. The Orchestrator OKR Matrix & Pitch Scripts",
    desc: "Boardroom-ready metrics and fill-in-the-blank scripts for pitching IT a compliant Proof of Concept.",
  },
  {
    title: "5. The First 90 Days Action Plan Checklist",
    desc: "Weeks 1 through 12 condensed into a clear operational roadmap.",
  },
  {
    title: "6. Biological API vs. Orchestrator Resume Checklist",
    desc: "Spot depreciating execution bullets and reframe your career around governance and liability.",
  },
];

export default function ToolkitPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-20">
      <p className="font-mono text-xs uppercase tracking-widest text-red-500">
        skillshift.work/toolkit
      </p>
      <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
        The Skill Shift Toolkit
      </h1>
      <p className="mt-4 max-w-2xl text-zinc-400">
        Every worksheet, rubric, prompt, and checklist referenced in <em>The Skill Shift: From Execution to Orchestration</em>—bundled so you can execute your first 90 days immediately.
      </p>

      <div className="mt-8 border border-zinc-800 bg-zinc-900/40 p-6 sm:p-8">
        <ToolkitForm source="toolkit-page" />
      </div>

      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        {ASSETS.map((asset) => (
          <div key={asset.title} className="border border-zinc-800 bg-zinc-950 p-5">
            <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-100">
              {asset.title}
            </h2>
            <p className="mt-2 text-sm text-zinc-400">{asset.desc}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
