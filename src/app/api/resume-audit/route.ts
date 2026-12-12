import { NextResponse } from "next/server";

const EXECUTION_PATTERNS = [
  { keyword: "manually", label: "Explicit manual execution ('manually') signals low-leverage API labor." },
  { keyword: "csv", label: "CSV / spreadsheet handling reads as automatable data routing." },
  { keyword: "pivot table", label: "Pivot tables and formatting are commoditized execution skills." },
  { keyword: "excel", label: "Highlighting Excel execution without system ownership risks depreciation." },
  { keyword: "formatted", label: "Formatting and cleanup tasks are zero-margin agent work." },
  { keyword: "assisted", label: "Passive phrasing ('assisted') hides ownership and accountability." },
  { keyword: "maintained", label: "Routine maintenance phrasing undersells architectural leadership." },
  { keyword: "pandas", label: "Listing syntax/library debugging ('pandas') signals coder over architect." },
  { keyword: "slide deck", label: "Building status decks manually is classic Biological API friction." },
  { keyword: "powerpoint", label: "Deck production should be reframed around executive alignment, not slides." },
  { keyword: "sop", label: "Executing SOPs is the exact boundary of what agents automate first." },
];

const ORCHESTRATOR_PATTERNS = [
  { keyword: "architect", label: "Systems architecture ownership detected." },
  { keyword: "orchestrat", label: "Multi-step or agentic orchestration framing detected." },
  { keyword: "govern", label: "Governance and compliance boundary ownership detected." },
  { keyword: "stakeholder", label: "Empathy Broker / cross-functional stakeholder alignment detected." },
  { keyword: "pipeline", label: "Automated pipeline design detected." },
  { keyword: "risk", label: "High-stakes risk and liability framing detected." },
  { keyword: "strategy", label: "Strategic outcome focus detected." },
  { keyword: "agent", label: "Direct AI / agentic system exposure detected." },
  { keyword: "roi", label: "Capital allocation and ROI framing detected." },
];

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const resumeText = typeof body?.resumeText === "string" ? body.resumeText.trim() : "";

    if (resumeText.length < 40) {
      return NextResponse.json(
        { error: "Please paste at least a few resume bullets (40+ characters) for an accurate audit." },
        { status: 400 }
      );
    }

    const lower = resumeText.toLowerCase();
    const foundTraps = EXECUTION_PATTERNS.filter((p) => lower.includes(p.keyword)).map((p) => p.label);
    const foundStrengths = ORCHESTRATOR_PATTERNS.filter((p) => lower.includes(p.keyword)).map((p) => p.label);

    let score = 52 + foundStrengths.length * 8 - foundTraps.length * 7;
    score = Math.max(18, Math.min(94, score));

    let tier = "Transitional Executor";
    let summary =
      "Your resume blends real domain knowledge with depreciating execution language. Reframing your bullets around architecture, governance, and business liability will immediately elevate your positioning.";

    if (score < 45) {
      tier = "High Biological API Risk";
      summary =
        "Your current narrative advertises repeatable execution—the exact layer AI agents are commoditizing to zero. Strip out manual tool labor and anchor every bullet to systems, outcomes, and accountability.";
    } else if (score >= 75) {
      tier = "Control Room Ready";
      summary =
        "Strong Orchestrator positioning. Sharpen your quantified risk mitigation, agentic governance, and executive alignment metrics to command the top-tier premium.";
    }

    const traps =
      foundTraps.length > 0
        ? foundTraps
        : ["No blatant manual-labor buzzwords caught, but verify every bullet leads with an outcome rather than a tool."];

    const strengths =
      foundStrengths.length > 0
        ? foundStrengths
        : ["No explicit orchestration, governance, or liability keywords found yet—this is your highest-ROI rewrite opportunity."];

    const rewrites = [
      {
        pillar: "Systems Architecture (Chapter 5)",
        before: "Manually pulled weekly reports, cleaned CSVs, and built status decks for leadership.",
        after: "Architected an automated reporting pipeline that eliminated 12+ hours/week of manual data routing and redirected team bandwidth to strategic pricing decisions.",
      },
      {
        pillar: "The Liability Premium (Chapter 7)",
        before: "Wrote Python scripts and maintained internal data workflows.",
        after: "Governed production AI and analytics workflows with auditable human-in-the-loop circuit breakers, reducing decision latency while maintaining strict compliance.",
      },
      {
        pillar: "The Empathy Broker (Chapter 6)",
        before: "Assisted managers with ad-hoc queries and presented monthly KPIs.",
        after: "Partnered directly with executive stakeholders to translate complex model outputs into board-level trade-offs, securing buy-in for cross-functional initiatives.",
      },
    ];

    return NextResponse.json({ score, tier, summary, traps, strengths, rewrites });
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}
