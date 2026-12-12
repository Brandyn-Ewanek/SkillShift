import ToolkitForm from "@/components/ToolkitForm";

const ASSETS = [
  {
    num: "01",
    title: "The 80/20 AI Audit Matrix & Ctrl+C Tracker",
    desc: "Map your 60-minute cognitive leakage and separate Agent-Ready SOPs from Human-Critical judgment.",
  },
  {
    num: "02",
    title: "The 4-Pillar Taste Rubric",
    desc: "Pre-publish scorecard for Brand Architecture, Emotional Resonance, Contrarian Risk, and Signal-to-Noise.",
  },
  {
    num: "03",
    title: "Context Engineering & Fracture Worksheets",
    desc: "The verbatim Constraint Test prompt plus a 3-node Input/Output blueprint for shattering complex work.",
  },
  {
    num: "04",
    title: "The Orchestrator OKR Matrix & Pitch Scripts",
    desc: "Boardroom-ready metrics and fill-in-the-blank scripts for pitching IT a compliant Proof of Concept.",
  },
  {
    num: "05",
    title: "The First 90 Days Action Plan Checklist",
    desc: "Weeks 1 through 12 condensed into a clear operational roadmap from Audit to Sovereign Megaphone.",
  },
  {
    num: "06",
    title: "Biological API vs. Orchestrator Resume Checklist",
    desc: "Spot depreciating execution bullets and reframe your career around governance and liability.",
  },
];

export default function ToolkitPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-20">
      <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#c81e1e]">
        skillshift.work/toolkit
      </p>
      <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-[#111113] sm:text-5xl">
        The Skill Shift Companion Toolkit
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-stone-600">
        Every worksheet, rubric, prompt, and checklist referenced in <em>The Skill Shift: From Execution to Orchestration</em>—bundled so you can execute your first 90 days immediately.
      </p>

      <div className="mt-10 border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
        <p className="mb-4 font-mono text-xs font-bold uppercase tracking-wider text-stone-500">
          Enter your email for instant access
        </p>
        <ToolkitForm source="toolkit-page" />
      </div>

      <div className="mt-14 grid gap-5 sm:grid-cols-2">
        {ASSETS.map((asset) => (
          <div key={asset.num} className="border border-stone-200 bg-white p-6">
            <span className="font-mono text-xs font-bold text-[#1d4ed8]">ASSET {asset.num}</span>
            <h2 className="mt-2 font-serif text-xl font-semibold text-[#111113]">
              {asset.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">{asset.desc}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
