import { NextResponse } from "next/server";
import { BedrockRuntimeClient, ConverseCommand } from "@aws-sdk/client-bedrock-runtime";

interface RewriteItem {
  before: string;
  after: string;
  pillar: string;
}

interface AuditPayload {
  score: number;
  tier: string;
  summary: string;
  traps: string[];
  strengths: string[];
  rewrites: RewriteItem[];
  engine: "bedrock" | "heuristic";
}

const BEDROCK_MODEL_ID = process.env.BEDROCK_MODEL_ID || "us.amazon.nova-lite-v1:0";
const BEDROCK_REGION = process.env.BEDROCK_REGION || "us-east-1";
const bedrock = new BedrockRuntimeClient({ region: BEDROCK_REGION });

const SYSTEM_PROMPT = [
  "You are the AI Resume Auditor for The Skill Shift: From Execution to Orchestration by Brandyn Ewanek.",
  "Your job is to ruthlessly evaluate pasted resume experience bullets and rewrite them from depreciating Biological API labor into high-value AI Orchestrator positioning.",
  "Evaluate against 4 pillars from the book:",
  "1. Systems Architecture (Chapter 5): fracturing repeatable workflows into automated pipelines and handoffs.",
  "2. The Empathy Broker (Chapter 6): cross-functional stakeholder alignment, executive trust, and human negotiation.",
  "3. The Liability Premium (Chapter 7): governance, SOC2/compliance boundaries, human-in-the-loop circuit breakers, and risk ownership.",
  "4. The Taste Rubric (Chapter 3): editing, curation, signal-to-noise, and strategic direction over raw volume.",
  "Return ONLY valid JSON matching this exact schema (no markdown fences, no commentary):",
  "{",
  '  "score": <integer 15 to 95>,',
  '  "tier": "<High Biological API Risk | Transitional Executor | Control Room Ready>",',
  '  "summary": "<2 sharp sentences diagnosing their positioning>",',
  '  "traps": ["<specific execution trap quoted or inferred from THEIR resume>", ... (2 to 4 items)],',
  '  "strengths": ["<specific orchestrator signal found in THEIR resume, or the biggest missing opportunity>", ... (2 to 3 items)],',
  '  "rewrites": [',
  '    { "pillar": "<Pillar Name (Chapter X)>", "before": "<actual bullet or phrase from their resume>", "after": "<concrete, truthful Orchestrator rewrite without inventing fake dollar figures>" }',
  "  ] (3 to 4 rewrites directly transforming their actual bullets)",
  "}"
].join("\n");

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

function runHeuristicFallback(resumeText: string): AuditPayload {
  const lower = resumeText.toLowerCase();
  const foundTraps = EXECUTION_PATTERNS.filter((p) => lower.includes(p.keyword)).map((p) => p.label);
  const foundStrengths = ORCHESTRATOR_PATTERNS.filter((p) => lower.includes(p.keyword)).map((p) => p.label);

  let score = 52 + foundStrengths.length * 8 - foundTraps.length * 7;
  score = Math.max(18, Math.min(94, score));

  let tier = "Transitional Executor";
  let summary = "Your resume blends real domain knowledge with depreciating execution language. Reframing your bullets around architecture, governance, and business liability will immediately elevate your positioning.";

  if (score < 45) {
    tier = "High Biological API Risk";
    summary = "Your current narrative advertises repeatable execution — the exact layer AI agents are commoditizing to zero. Strip out manual tool labor and anchor every bullet to systems, outcomes, and accountability.";
  } else if (score >= 75) {
    tier = "Control Room Ready";
    summary = "Strong Orchestrator positioning. Sharpen your quantified risk mitigation, agentic governance, and executive alignment metrics to command the top-tier premium.";
  }

  return {
    score,
    tier,
    summary,
    traps: foundTraps.length > 0 ? foundTraps : ["No blatant manual-labor buzzwords caught, but verify every bullet leads with an outcome rather than a tool."],
    strengths: foundStrengths.length > 0 ? foundStrengths : ["No explicit orchestration, governance, or liability keywords found yet — this is your highest-ROI rewrite opportunity."],
    rewrites: [
      {
        pillar: "Systems Architecture (Chapter 5)",
        before: "Manually pulled weekly reports, cleaned CSVs, and built status decks for leadership.",
        after: "Architected an automated reporting pipeline that eliminated recurring manual data routing and redirected team bandwidth to strategic decisions.",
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
    ],
    engine: "heuristic",
  };
}

function extractJsonObject(raw: string): Record<string, unknown> | null {
  const cleaned = raw.replace(/```json/gi, "").replace(/```/g, "").trim();
  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");
  if (start === -1 || end === -1 || end <= start) return null;
  try {
    return JSON.parse(cleaned.slice(start, end + 1)) as Record<string, unknown>;
  } catch {
    return null;
  }
}

async function runBedrockAudit(resumeText: string): Promise<AuditPayload | null> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);

  try {
    const response = await bedrock.send(
      new ConverseCommand({
        modelId: BEDROCK_MODEL_ID,
        system: [{ text: SYSTEM_PROMPT }],
        messages: [
          {
            role: "user",
            content: [
              {
                text: "Audit and rewrite the following resume experience bullets:\n\n" + resumeText.slice(0, 4500),
              },
            ],
          },
        ],
        inferenceConfig: {
          maxTokens: 1400,
          temperature: 0.3,
        },
      }),
      { abortSignal: controller.signal }
    );

    const blocks = response.output?.message?.content ?? [];
    const rawText = blocks.map((b) => ("text" in b && typeof b.text === "string" ? b.text : "")).join("\n");
    const parsed = extractJsonObject(rawText);
    if (!parsed) return null;

    const rawScore = Number(parsed.score);
    const score = Number.isFinite(rawScore) ? Math.max(15, Math.min(95, Math.round(rawScore))) : 55;
    const tier = typeof parsed.tier === "string" && parsed.tier.trim() ? parsed.tier.trim() : score < 45 ? "High Biological API Risk" : score >= 75 ? "Control Room Ready" : "Transitional Executor";
    const summary = typeof parsed.summary === "string" && parsed.summary.trim() ? parsed.summary.trim() : "Reframe your manual execution bullets around architecture, governance, and stakeholder outcomes.";
    const traps = Array.isArray(parsed.traps) ? parsed.traps.filter((x): x is string => typeof x === "string" && x.trim().length > 0).slice(0, 5) : [];
    const strengths = Array.isArray(parsed.strengths) ? parsed.strengths.filter((x): x is string => typeof x === "string" && x.trim().length > 0).slice(0, 4) : [];
    const rewrites = Array.isArray(parsed.rewrites)
      ? parsed.rewrites
          .filter((r): r is RewriteItem => {
            if (!r || typeof r !== "object") return false;
            const item = r as Record<string, unknown>;
            return typeof item.before === "string" && typeof item.after === "string" && typeof item.pillar === "string";
          })
          .slice(0, 4)
      : [];

    if (rewrites.length === 0) return null;

    return {
      score,
      tier,
      summary,
      traps: traps.length > 0 ? traps : ["Check each bullet to ensure it highlights system ownership rather than manual execution."],
      strengths: strengths.length > 0 ? strengths : ["Strong foundation to elevate into explicit governance and orchestration language."],
      rewrites,
      engine: "bedrock",
    };
  } catch (err) {
    console.warn("[SKILL_SHIFT_BEDROCK_FALLBACK]", err instanceof Error ? err.message : String(err));
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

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

    const aiResult = await runBedrockAudit(resumeText);
    if (aiResult) {
      return NextResponse.json(aiResult);
    }

    return NextResponse.json(runHeuristicFallback(resumeText));
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}
