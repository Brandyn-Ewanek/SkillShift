"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

type TabId = "audit" | "taste" | "context" | "okr" | "plan" | "resume";

interface AuditTask {
  id: string;
  name: string;
  weeklyHours: number;
  structure: "rule-based" | "ambiguous";
  stakes: "low" | "high";
}

const TABS: { id: TabId; num: string; label: string }[] = [
  { id: "audit", num: "01", label: "80/20 Audit & Ctrl+C" },
  { id: "taste", num: "02", label: "4-Pillar Taste Rubric" },
  { id: "context", num: "03", label: "Context & Fracture" },
  { id: "okr", num: "04", label: "OKR Matrix & Pitch" },
  { id: "plan", num: "05", label: "90-Day Action Plan" },
  { id: "resume", num: "06", label: "Resume Checklist" },
];

const DEFAULT_TASKS: AuditTask[] = [
  { id: "t1", name: "Pull weekly CSV exports & format leadership pivot tables", weeklyHours: 4, structure: "rule-based", stakes: "low" },
  { id: "t2", name: "Triage routine inbox updates & vendor status replies", weeklyHours: 5, structure: "rule-based", stakes: "low" },
  { id: "t3", name: "Review production AI/analytics compliance guardrails", weeklyHours: 2, structure: "rule-based", stakes: "high" },
  { id: "t4", name: "Negotiate Q3 roadmap trade-offs with executive stakeholders", weeklyHours: 3, structure: "ambiguous", stakes: "high" },
];

const CONSTRAINT_PROMPT =
  "Analyze this text. Reverse-engineer my specific communication style. Give me a bulleted list of the strict structural constraints, tone rules, and vocabulary limits I naturally use. Explicitly tell me what types of words or formatting I avoid.";

const NINETY_DAY_PLAN = [
  {
    month: "Month 1: The Audit and the Sandbox",
    weeks: [
      { id: "w1", week: "Week 1", title: "The Ctrl+C Test", desc: "Tally every copy-paste for 60 minutes and map the repeatable 80% of your calendar." },
      { id: "w2", week: "Week 2", title: "The Personal Sandbox", desc: "Pick a messy personal/public-data workflow to train on with zero Shadow IT or SOC2 risk." },
      { id: "w3", week: "Week 3", title: "The Independent Build", desc: "Fracture that personal task into 3 explicit Input -> Output nodes in n8n, Make, or CrewAI." },
      { id: "w4", week: "Week 4", title: "Pay the Friction Tax", desc: "Debug broken nodes, tighten sandbox constraints, and resist retreating to manual execution." },
    ],
  },
  {
    month: "Month 2: The Bureaucratic Pivot",
    weeks: [
      { id: "w5", week: "Week 5", title: "The IT Proof-of-Concept Pitch", desc: "Demo an outward-facing public-data prototype to IT and request a secure enterprise sandbox." },
      { id: "w6", week: "Week 6", title: "Strategic Ambush & KPI Renegotiation", desc: "Claim a high-stakes unsolved problem and present the Orchestrator OKR Matrix simultaneously." },
      { id: "w7", week: "Week 7", title: "Applying the 4-Pillar Taste Rubric", desc: "Audit every agent draft for Brand DNA, Emotional Resonance, Contrarian Risk, and Signal-to-Noise." },
      { id: "w8", week: "Week 8", title: "The Handoff", desc: "Route baseline execution through your IT-approved pipeline with mandatory human circuit breakers." },
    ],
  },
  {
    month: "Month 3: The Sovereign Megaphone",
    weeks: [
      { id: "w9", week: "Week 9", title: "Native Enterprise Governance", desc: "Audit native SaaS AI permissions (Copilot/Einstein) and lock down sensitive tenant data boundaries." },
      { id: "w10", week: "Week 10", title: "Agent-to-Agent Boundaries", desc: "Define deterministic non-AI financial/legal circuit breakers for outward-facing workflows." },
      { id: "w11", week: "Week 11", title: "Attractive Character & Assertive Warmth", desc: "Build your Thought Leadership drafting workflow using real backstories, parables, and polarity." },
      { id: "w12", week: "Week 12", title: "Execute the 5 P's Capstone Launch", desc: "Publish your public proof-of-work portfolio so hiring leaders see undeniable orchestration leverage." },
    ],
  },
];

const RESUME_CHECKS = [
  { id: "r1", bad: "Lists software syntax & libraries ('Python, Pandas, Excel VLOOKUPs') as primary value", good: "Leads with automated pipelines, system architecture, and reclaimed team hours" },
  { id: "r2", bad: "Uses passive execution verbs ('Maintained', 'Assisted', 'Formatted', 'Pulled CSVs')", good: "Uses ownership verbs ('Architected', 'Governed', 'Orchestrated', 'Negotiated')" },
  { id: "r3", bad: "Highlights volume of deliverables ('Built 50 weekly slide decks')", good: "Highlights executive decisions unlocked and stakeholder alignment secured" },
  { id: "r4", bad: "Omits risk, compliance, and accuracy guardrails on automated work", good: "Quantifies human-in-the-loop circuit breakers, SOC2/governance boundaries, and risk averted" },
  { id: "r5", bad: "Positions you inside a single narrow silo (high 2-year skill depreciation risk)", good: "Demonstrates T-Shaped cross-functional handoffs across marketing, finance, ops, or IT" },
  { id: "r6", bad: "Reads like a Biological API executing documented SOPs", good: "Reads like a Capital Allocator directing both human stakeholders and AI workflows" },
];

function classifyTask(t: AuditTask) {
  if (t.structure === "rule-based" && t.stakes === "low") {
    return { label: "Agent-Ready (Offload Now)", badge: "border-red-500/40 bg-red-500/10 text-red-300" };
  }
  if (t.structure === "rule-based" && t.stakes === "high") {
    return { label: "Agent + Circuit Breaker", badge: "border-amber-500/40 bg-amber-500/10 text-amber-300" };
  }
  if (t.structure === "ambiguous" && t.stakes === "low") {
    return { label: "Sandbox Draft + Taste Filter", badge: "border-blue-500/40 bg-blue-500/10 text-blue-300" };
  }
  return { label: "Human-Critical (Protect)", badge: "border-emerald-500/40 bg-emerald-500/10 text-emerald-300" };
}

export default function ToolkitVault() {
  const [activeTab, setActiveTab] = useState<TabId>("audit");
  const [copiedKey, setCopiedKey] = useState<string>("");

  // Tool 1: Ctrl+C Counter & 80/20 Audit
  const [ctrlCCount, setCtrlCCount] = useState<number>(0);
  const [tasks, setTasks] = useState<AuditTask[]>(DEFAULT_TASKS);
  const [newTaskName, setNewTaskName] = useState("");
  const [newTaskHours, setNewTaskHours] = useState(2);
  const [newTaskStructure, setNewTaskStructure] = useState<"rule-based" | "ambiguous">("rule-based");
  const [newTaskStakes, setNewTaskStakes] = useState<"low" | "high">("low");

  // Tool 2: 4-Pillar Taste Rubric
  const [draftTitle, setDraftTitle] = useState("Q3 Executive Memo / Client Proposal");
  const [brandScore, setBrandScore] = useState(3);
  const [emotionScore, setEmotionScore] = useState(2);
  const [contrarianScore, setContrarianScore] = useState(2);
  const [signalScore, setSignalScore] = useState(3);

  // Tool 3: 3-Node Fracture Builder
  const [macroGoal, setMacroGoal] = useState("Respond to an escalated client SLA issue");
  const [n1In, setN1In] = useState("Raw client email thread");
  const [n1Out, setN1Out] = useState("Bulleted list of 3 core complaints");
  const [n2In, setN2In] = useState("3 complaints + standard SLA document");
  const [n2Out, setN2Out] = useState("Proposed remediation timeline & owner");
  const [n3In, setN3In] = useState("Remediation timeline + Brand Voice rules");
  const [n3Out, setN3Out] = useState("150-word diplomatic draft for human sign-off");

  // Tool 4: IT Pitch & KPI Generator
  const [roleTitle, setRoleTitle] = useState("Senior Operations Manager");
  const [workflowName, setWorkflowName] = useState("Automated Competitive Intelligence & Reporting Pipeline");
  const [hoursSaved, setHoursSaved] = useState("10");
  const [strategicTarget, setStrategicTarget] = useState("Enterprise client retention & Q4 margin expansion");

  // Tool 5: 90-Day Checklist
  const [completedWeeks, setCompletedWeeks] = useState<Record<string, boolean>>({});

  // Tool 6: Resume Checklist
  const [checkedResume, setCheckedResume] = useState<Record<string, boolean>>({});

  // Hydrate persisted state from localStorage asynchronously to satisfy react-hooks/set-state-in-effect
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const savedTasks = window.localStorage.getItem("skillshift_audit_tasks");
        if (savedTasks) setTasks(JSON.parse(savedTasks));
        const savedCtrlC = window.localStorage.getItem("skillshift_ctrlc_count");
        if (savedCtrlC) setCtrlCCount(Number(savedCtrlC) || 0);
        const savedWeeks = window.localStorage.getItem("skillshift_90day_weeks");
        if (savedWeeks) setCompletedWeeks(JSON.parse(savedWeeks));
        const savedResume = window.localStorage.getItem("skillshift_resume_checks");
        if (savedResume) setCheckedResume(JSON.parse(savedResume));
      } catch {
        // Ignore storage errors
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  function updateCtrlC(next: number) {
    const val = Math.max(0, next);
    setCtrlCCount(val);
    try {
      window.localStorage.setItem("skillshift_ctrlc_count", String(val));
    } catch {}
  }

  function addTask() {
    const trimmed = newTaskName.trim();
    if (!trimmed) return;
    const next = [
      ...tasks,
      {
        id: "t-" + Date.now(),
        name: trimmed,
        weeklyHours: newTaskHours,
        structure: newTaskStructure,
        stakes: newTaskStakes,
      },
    ];
    setTasks(next);
    setNewTaskName("");
    try {
      window.localStorage.setItem("skillshift_audit_tasks", JSON.stringify(next));
    } catch {}
  }

  function removeTask(id: string) {
    const next = tasks.filter((t) => t.id !== id);
    setTasks(next);
    try {
      window.localStorage.setItem("skillshift_audit_tasks", JSON.stringify(next));
    } catch {}
  }

  function toggleWeek(id: string) {
    const next = { ...completedWeeks, [id]: !completedWeeks[id] };
    setCompletedWeeks(next);
    try {
      window.localStorage.setItem("skillshift_90day_weeks", JSON.stringify(next));
    } catch {}
  }

  function toggleResumeCheck(id: string) {
    const next = { ...checkedResume, [id]: !checkedResume[id] };
    setCheckedResume(next);
    try {
      window.localStorage.setItem("skillshift_resume_checks", JSON.stringify(next));
    } catch {}
  }

  async function copyText(key: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(""), 2000);
    } catch {
      setCopiedKey("");
    }
  }

  // Computed metrics for Tool 1
  const totalTaskHours = tasks.reduce((sum, t) => sum + t.weeklyHours, 0);
  const offloadableHours = tasks
    .filter((t) => t.structure === "rule-based" && t.stakes === "low")
    .reduce((sum, t) => sum + t.weeklyHours, 0);

  // Computed metrics for Tool 2
  const tasteTotal = brandScore + emotionScore + contrarianScore + signalScore;
  const tastePillars = [
    { name: "Brand Architecture", score: brandScore, fix: "Strip generic AI phrasing and inject your team's real vocabulary and point of view." },
    { name: "Emotional Resonance", score: emotionScore, fix: "Open with the human anxiety or stakes before presenting logic or data." },
    { name: "Contrarian Risk", score: contrarianScore, fix: "Replace the safe consensus takeaway with one sharp, defensible stance." },
    { name: "Signal-to-Noise Ratio", score: signalScore, fix: "Cut the length by 40% so every remaining sentence earns its space." },
  ];
  const weakestPillar = [...tastePillars].sort((a, b) => a.score - b.score)[0];
  let tasteVerdict = "Workslop — Do Not Ship";
  let tasteBadge = "border-red-500/40 bg-red-500/10 text-red-300";
  if (tasteTotal >= 17) {
    tasteVerdict = "Signal — Ready to Ship";
    tasteBadge = "border-emerald-500/40 bg-emerald-500/10 text-emerald-300";
  } else if (tasteTotal >= 13) {
    tasteVerdict = "Close — Inject Human Edge";
    tasteBadge = "border-amber-500/40 bg-amber-500/10 text-amber-300";
  }

  // Computed Markdown for Tool 3
  const fractureMarkdown = [
    "# 3-Node Fracture Blueprint",
    "**Macro Goal:** " + macroGoal,
    "",
    "- **Node 1 (Ingest & Structure):** Input: " + n1In + " -> Output: " + n1Out,
    "- **Node 2 (Synthesize & Decide):** Input: " + n2In + " -> Output: " + n2Out,
    "- **Node 3 (Draft & Format):** Input: " + n3In + " -> Output: " + n3Out,
    "- **Human-in-the-Loop Gate:** Apply 4-Pillar Taste Rubric & authorize final send.",
  ].join("\n");

  // Computed Scripts for Tool 4
  const itPitchScript = [
    "Hi [IT Business Partner / Department Head],",
    "Over the last two weeks, I built a completely air-gapped proof of concept on my personal hardware using strictly public data (zero corporate VPN, zero proprietary schemas, zero client PII). The architecture ('" + workflowName + "') demonstrates an ~" + hoursSaved + " hour/week reduction in manual execution drag.",
    "I am NOT deploying any unauthorized third-party tools. Instead, I am requesting a secure, ring-fenced enterprise environment (e.g., our approved cloud tenant) to pilot this as a formal Operational Efficiency Proof of Concept with full audit logs and human-in-the-loop circuit breakers.",
    "Can we book 15 minutes this week so I can show you the blueprint and align on security boundaries?",
  ].join("\n\n");

  const kpiPitchScript = [
    "Hi [Manager],",
    "As " + roleTitle + ", I have mapped a compliant workflow (" + workflowName + ") that guarantees our current baseline deliverables while reclaiming roughly " + hoursSaved + " hours per week of repeatable execution.",
    "Rather than leaving that capacity idle, I want to formally reinvest those reclaimed hours into solving " + strategicTarget + ". To measure this cleanly, I would like to pilot the Orchestrator OKR Matrix this quarter — tracking my impact on Context Engineering, Stakeholder Alignment, and High-Stakes Risk Mitigation rather than raw manual hours.",
  ].join("\n\n");

  // Computed progress for Tool 5
  const totalWeeksCount = 12;
  const doneWeeksCount = Object.values(completedWeeks).filter(Boolean).length;
  const planPercent = Math.round((doneWeeksCount / totalWeeksCount) * 100);

  // Computed progress for Tool 6
  const resumeCleared = Object.values(checkedResume).filter(Boolean).length;

  return (
    <div className="space-y-8">
      {/* TOP BAR */}
      <div className="no-print flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-zinc-900/60 p-4 sm:px-6">
        <div className="flex flex-wrap gap-2">
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={
                  "rounded-lg px-3.5 py-2 font-mono text-xs font-semibold transition " +
                  (active
                    ? "bg-red-600 text-white shadow-lg shadow-red-600/20"
                    : "border border-white/10 bg-zinc-950 text-zinc-400 hover:border-white/25 hover:text-white")
                }
              >
                <span className={active ? "text-red-200 mr-1.5" : "text-blue-400 mr-1.5"}>{tab.num}</span>
                {tab.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="rounded-lg border border-white/15 bg-white/5 px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-200 transition hover:border-white/30 hover:bg-white/10"
        >
          Print / Save PDF
        </button>
      </div>

      {/* TOOL 01: 80/20 AI AUDIT & CTRL+C TRACKER */}
      {activeTab === "audit" && (
        <div className="space-y-8">
          <div className="print-card grid gap-6 rounded-2xl border border-white/10 bg-zinc-900/50 p-6 sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-red-400">
                Asset 01 &middot; Chapter 8 Micro-Experiment
              </p>
              <h2 className="mt-2 text-2xl font-bold text-white">60-Minute Ctrl+C Tracker</h2>
              <p className="mt-2 text-sm text-zinc-400">
                Keep this tab open for one hour. Click every time you copy-paste between tabs, drag an Excel formula, or move data manually between systems.
              </p>

              <div className="mt-6 flex items-center gap-4">
                <div className="rounded-xl border border-white/10 bg-zinc-950 px-6 py-4 text-center">
                  <span className="block font-mono text-4xl font-extrabold text-white">{ctrlCCount}</span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">Tallies</span>
                </div>
                <div className="no-print flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => updateCtrlC(ctrlCCount + 1)}
                    className="rounded-lg bg-red-600 px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-white hover:bg-red-500 transition"
                  >
                    +1 Ctrl+C / Copy-Paste
                  </button>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => updateCtrlC(ctrlCCount + 5)}
                      className="rounded-lg border border-white/15 bg-zinc-950 px-3 py-1.5 font-mono text-xs text-zinc-300 hover:text-white"
                    >
                      +5
                    </button>
                    <button
                      type="button"
                      onClick={() => updateCtrlC(0)}
                      className="rounded-lg border border-white/15 bg-zinc-950 px-3 py-1.5 font-mono text-xs text-zinc-400 hover:text-white"
                    >
                      Reset
                    </button>
                  </div>
                </div>
              </div>
              <p className="mt-4 text-xs text-zinc-400">
                {ctrlCCount >= 15
                  ? "High Biological API alert: you are acting as a manual data router. Prioritize offloading your top rule-based tasks below."
                  : "Log every manual handoff for a full 60-minute block to expose hidden execution drag."}
              </p>
            </div>

            <div className="border-t border-white/10 pt-6 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-bold text-white">80/20 AI Audit Matrix</h3>
                <span className="font-mono text-xs text-zinc-400">
                  Offloadable: <strong className="text-red-400">{offloadableHours} hrs/wk</strong> of {totalTaskHours} hrs mapped
                </span>
              </div>

              <div className="no-print mt-4 grid gap-3 sm:grid-cols-12">
                <input
                  type="text"
                  value={newTaskName}
                  onChange={(e) => setNewTaskName(e.target.value)}
                  placeholder="Add recurring weekly task..."
                  className="rounded-lg border border-white/15 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 sm:col-span-5"
                />
                <input
                  type="number"
                  min={1}
                  max={40}
                  value={newTaskHours}
                  onChange={(e) => setNewTaskHours(Number(e.target.value) || 1)}
                  className="rounded-lg border border-white/15 bg-zinc-950 px-3 py-2.5 font-mono text-sm text-white sm:col-span-2"
                  title="Hours per week"
                />
                <select
                  value={newTaskStructure}
                  onChange={(e) => setNewTaskStructure(e.target.value as "rule-based" | "ambiguous")}
                  className="rounded-lg border border-white/15 bg-zinc-950 px-2.5 py-2.5 text-xs text-zinc-200 sm:col-span-2"
                >
                  <option value="rule-based">Rule-Based</option>
                  <option value="ambiguous">Ambiguous</option>
                </select>
                <select
                  value={newTaskStakes}
                  onChange={(e) => setNewTaskStakes(e.target.value as "low" | "high")}
                  className="rounded-lg border border-white/15 bg-zinc-950 px-2.5 py-2.5 text-xs text-zinc-200 sm:col-span-2"
                >
                  <option value="low">Low Stakes</option>
                  <option value="high">High Stakes</option>
                </select>
                <button
                  type="button"
                  onClick={addTask}
                  className="rounded-lg bg-blue-600 px-3 py-2.5 font-mono text-xs font-semibold text-white hover:bg-blue-500 sm:col-span-1"
                >
                  Add
                </button>
              </div>

              <div className="mt-5 space-y-2.5">
                {tasks.map((t) => {
                  const tag = classifyTask(t);
                  return (
                    <div
                      key={t.id}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-zinc-950 px-4 py-3"
                    >
                      <div>
                        <p className="text-sm font-medium text-zinc-100">{t.name}</p>
                        <p className="font-mono text-[11px] text-zinc-500">
                          {t.weeklyHours} hrs/wk &middot; {t.structure} &middot; {t.stakes} liability
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={"rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold uppercase " + tag.badge}>
                          {tag.label}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeTask(t.id)}
                          className="no-print font-mono text-xs text-zinc-500 hover:text-red-400"
                          aria-label="Remove task"
                        >
                          &times;
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TOOL 02: 4-PILLAR TASTE RUBRIC */}
      {activeTab === "taste" && (
        <div className="print-card grid gap-8 rounded-2xl border border-white/10 bg-zinc-900/50 p-6 sm:p-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-red-400">
                Asset 02 &middot; Chapter 3 Quality Gate
              </p>
              <h2 className="mt-2 text-2xl font-bold text-white">The 4-Pillar Taste Rubric</h2>
              <p className="mt-2 text-sm text-zinc-400">
                Score any AI-assisted draft before it hits a client, inbox, or boardroom. Anything under 13/20 is synthetic Workslop.
              </p>
            </div>

            <div>
              <label htmlFor="draft-title" className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                Deliverable Being Audited
              </label>
              <input
                id="draft-title"
                type="text"
                value={draftTitle}
                onChange={(e) => setDraftTitle(e.target.value)}
                className="mt-2 w-full rounded-lg border border-white/15 bg-zinc-950 px-4 py-2.5 text-sm text-white"
              />
            </div>

            {[
              { label: "1. Brand Architecture (DNA Match)", sub: "Sounds unmistakably like your organization, not a polite default LLM.", val: brandScore, set: setBrandScore },
              { label: "2. Emotional Resonance (Human Anchor)", sub: "Addresses real human anxiety, urgency, or status—not sterile facts.", val: emotionScore, set: setEmotionScore },
              { label: "3. Contrarian Risk (The Edge)", sub: "Injects a specific, non-consensus point of view the AI was too safe to suggest.", val: contrarianScore, set: setContrarianScore },
              { label: "4. Signal-to-Noise Ratio (Editing)", sub: "Violently edited down so every single word, chart, or metric earns its place.", val: signalScore, set: setSignalScore },
            ].map((p) => (
              <div key={p.label} className="rounded-xl border border-white/10 bg-zinc-950 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-white">{p.label}</span>
                  <span className="font-mono text-sm font-bold text-blue-400">{p.val} / 5</span>
                </div>
                <p className="mt-1 text-xs text-zinc-400">{p.sub}</p>
                <input
                  type="range"
                  min={1}
                  max={5}
                  step={1}
                  value={p.val}
                  onChange={(e) => p.set(Number(e.target.value))}
                  className="mt-3 w-full accent-red-600"
                />
              </div>
            ))}
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-zinc-950 p-6 lg:col-span-5">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-zinc-400">Pre-Publish Verdict</p>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="font-mono text-5xl font-extrabold text-white">{tasteTotal}</span>
                <span className="font-mono text-sm text-zinc-500">/ 20</span>
              </div>
              <span className={"mt-4 inline-block rounded-full border px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider " + tasteBadge}>
                {tasteVerdict}
              </span>

              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-red-400">
                  Lowest Pillar to Fix First: {weakestPillar.name}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">{weakestPillar.fix}</p>
              </div>
            </div>

            <div className="mt-8 space-y-3 border-t border-white/10 pt-4">
              <p className="font-mono text-[11px] text-zinc-500">
                Rule: Never ship a 10-page AI draft when a razor-sharp 1-page brief wins the decision.
              </p>
              <p className="no-print text-xs text-zinc-400">
                Want your Brand DNA and Taste Rubric enforced automatically?{" "}
                <a
                  href="https://resonatecampaigns.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-blue-400 underline underline-offset-4 hover:text-blue-300"
                >
                  Try Resonate Campaigns &rarr;
                </a>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TOOL 03: CONTEXT ENGINEERING & 3-NODE FRACTURE */}
      {activeTab === "context" && (
        <div className="space-y-6">
          <div className="print-card rounded-2xl border border-white/10 bg-zinc-900/50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-blue-400">
                  Asset 03A &middot; Chapter 4 Micro-Experiment
                </p>
                <h2 className="mt-1 text-2xl font-bold text-white">The Constraint Test Prompt</h2>
              </div>
              <button
                type="button"
                onClick={() => copyText("constraint", CONSTRAINT_PROMPT)}
                className="no-print rounded-lg bg-red-600 px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-white hover:bg-red-500 transition"
              >
                {copiedKey === "constraint" ? "Copied!" : "Copy Verbatim Prompt"}
              </button>
            </div>
            <p className="mt-3 text-sm text-zinc-400">
              Paste your best high-stakes sent email into a compliant AI workspace, then run this exact diagnostic prompt to extract your permanent voice constraints:
            </p>
            <blockquote className="mt-4 rounded-xl border border-white/10 bg-zinc-950 p-5 font-mono text-xs leading-relaxed text-zinc-200">
              &ldquo;{CONSTRAINT_PROMPT}&rdquo;
            </blockquote>
          </div>

          <div className="print-card rounded-2xl border border-white/10 bg-zinc-900/50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-red-400">
                  Asset 03B &middot; Chapter 5 Micro-Experiment
                </p>
                <h2 className="mt-1 text-2xl font-bold text-white">The 3-Node Fracture Worksheet</h2>
              </div>
              <button
                type="button"
                onClick={() => copyText("fracture", fractureMarkdown)}
                className="no-print rounded-lg border border-white/15 bg-white/5 px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-100 hover:bg-white/10 transition"
              >
                {copiedKey === "fracture" ? "Copied Markdown!" : "Copy Blueprint (Markdown)"}
              </button>
            </div>

            <div className="mt-5">
              <label htmlFor="macro-goal" className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                Dreaded Ambiguous Macro-Goal
              </label>
              <input
                id="macro-goal"
                type="text"
                value={macroGoal}
                onChange={(e) => setMacroGoal(e.target.value)}
                className="mt-2 w-full rounded-lg border border-white/15 bg-zinc-950 px-4 py-2.5 text-sm text-white"
              />
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {[
                { num: "NODE 1", title: "Ingest & Extract", i: n1In, setI: setN1In, o: n1Out, setO: setN1Out },
                { num: "NODE 2", title: "Synthesize & Plan", i: n2In, setI: setN2In, o: n2Out, setO: setN2Out },
                { num: "NODE 3", title: "Draft & Format", i: n3In, setI: setN3In, o: n3Out, setO: setN3Out },
              ].map((node) => (
                <div key={node.num} className="rounded-xl border border-white/10 bg-zinc-950 p-5 space-y-3">
                  <span className="font-mono text-[11px] font-bold text-blue-400">{node.num} &middot; {node.title}</span>
                  <div>
                    <label className="block font-mono text-[10px] uppercase text-zinc-500">Explicit Input</label>
                    <textarea
                      rows={2}
                      value={node.i}
                      onChange={(e) => node.setI(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-white/10 bg-zinc-900 p-2.5 text-xs text-zinc-100"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] uppercase text-zinc-500">Explicit Output</label>
                    <textarea
                      rows={2}
                      value={node.o}
                      onChange={(e) => node.setO(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-white/10 bg-zinc-900 p-2.5 text-xs text-zinc-100"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TOOL 04: OKR MATRIX & IT PITCH SCRIPTS */}
      {activeTab === "okr" && (
        <div className="space-y-6">
          <div className="print-card rounded-2xl border border-white/10 bg-zinc-900/50 p-6 sm:p-8">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-red-400">
              Asset 04A &middot; Weeks 5 &amp; 6 Script Generator
            </p>
            <h2 className="mt-1 text-2xl font-bold text-white">IT Proof-of-Concept &amp; KPI Renegotiation Scripts</h2>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="font-mono text-[11px] uppercase text-zinc-400">Your Role / Title</label>
                <input
                  type="text"
                  value={roleTitle}
                  onChange={(e) => setRoleTitle(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-zinc-950 px-3.5 py-2.5 text-sm text-white"
                />
              </div>
              <div>
                <label className="font-mono text-[11px] uppercase text-zinc-400">Prototype Workflow Name</label>
                <input
                  type="text"
                  value={workflowName}
                  onChange={(e) => setWorkflowName(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-zinc-950 px-3.5 py-2.5 text-sm text-white"
                />
              </div>
              <div>
                <label className="font-mono text-[11px] uppercase text-zinc-400">Estimated Hours Saved / Week</label>
                <input
                  type="text"
                  value={hoursSaved}
                  onChange={(e) => setHoursSaved(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-zinc-950 px-3.5 py-2.5 font-mono text-sm text-white"
                />
              </div>
              <div>
                <label className="font-mono text-[11px] uppercase text-zinc-400">High-Stakes Problem to Reinvest In</label>
                <input
                  type="text"
                  value={strategicTarget}
                  onChange={(e) => setStrategicTarget(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-zinc-950 px-3.5 py-2.5 text-sm text-white"
                />
              </div>
            </div>

            <div className="mt-6 grid gap-5 lg:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-zinc-950 p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold uppercase text-blue-400">Week 5: IT Compliance Pitch</span>
                  <button
                    type="button"
                    onClick={() => copyText("it-pitch", itPitchScript)}
                    className="no-print rounded border border-white/15 px-3 py-1 font-mono text-[11px] text-zinc-200 hover:bg-white/10"
                  >
                    {copiedKey === "it-pitch" ? "Copied!" : "Copy"}
                  </button>
                </div>
                <pre className="mt-3 whitespace-pre-wrap font-sans text-xs leading-relaxed text-zinc-300">{itPitchScript}</pre>
              </div>

              <div className="rounded-xl border border-white/10 bg-zinc-950 p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold uppercase text-red-400">Week 6: Manager KPI Pivot</span>
                  <button
                    type="button"
                    onClick={() => copyText("kpi-pitch", kpiPitchScript)}
                    className="no-print rounded border border-white/15 px-3 py-1 font-mono text-[11px] text-zinc-200 hover:bg-white/10"
                  >
                    {copiedKey === "kpi-pitch" ? "Copied!" : "Copy"}
                  </button>
                </div>
                <pre className="mt-3 whitespace-pre-wrap font-sans text-xs leading-relaxed text-zinc-300">{kpiPitchScript}</pre>
              </div>
            </div>
          </div>

          <div className="print-card rounded-2xl border border-white/10 bg-zinc-900/50 p-6 sm:p-8">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-blue-400">
              Asset 04B &middot; Chapter 10 Boardroom Scorecard
            </p>
            <h3 className="mt-1 text-xl font-bold text-white">The Orchestrator&apos;s OKR Matrix</h3>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              <div className="rounded-xl border border-white/10 bg-zinc-950 p-5">
                <p className="font-mono text-xs font-bold text-red-400">OBJECTIVE 1</p>
                <h4 className="mt-1 font-bold text-white">Context Engineering &amp; Architecture</h4>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-zinc-400">
                  <li>&bull; KR1: Number of legacy manual loops fractured and handed off to compliant workflows.</li>
                  <li>&bull; KR2: % decrease in AI hallucination/error rates via tightened sandbox constraints.</li>
                </ul>
              </div>
              <div className="rounded-xl border border-white/10 bg-zinc-950 p-5">
                <p className="font-mono text-xs font-bold text-blue-400">OBJECTIVE 2</p>
                <h4 className="mt-1 font-bold text-white">The Empathy Broker (Relational Trust)</h4>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-zinc-400">
                  <li>&bull; KR1: High-stakes stakeholder/client alignments closed through human-led negotiation.</li>
                  <li>&bull; KR2: Retention or NPS gains tied directly to proactive human crisis intervention.</li>
                </ul>
              </div>
              <div className="rounded-xl border border-white/10 bg-zinc-950 p-5">
                <p className="font-mono text-xs font-bold text-emerald-400">OBJECTIVE 3</p>
                <h4 className="mt-1 font-bold text-white">High-Stakes Judgment &amp; Liability</h4>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-zinc-400">
                  <li>&bull; KR1: Critical circuit-breaker overrides logged before flawed AI actions hit production.</li>
                  <li>&bull; KR2: Quantified financial, legal, or reputational risk averted via human oversight.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TOOL 05: FIRST 90 DAYS CHECKLIST */}
      {activeTab === "plan" && (
        <div className="print-card rounded-2xl border border-white/10 bg-zinc-900/50 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-red-400">
                Asset 05 &middot; Appendix Execution Tracker
              </p>
              <h2 className="mt-1 text-2xl font-bold text-white">The First 90 Days Action Plan</h2>
            </div>
            <div className="text-right">
              <p className="font-mono text-2xl font-extrabold text-white">{planPercent}%</p>
              <p className="font-mono text-[11px] text-zinc-400">{doneWeeksCount} / {totalWeeksCount} Weeks Completed</p>
            </div>
          </div>

          <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-zinc-950">
            <div
              className="h-full bg-gradient-to-r from-red-600 to-blue-500 transition-all duration-300"
              style={{ width: planPercent + "%" }}
            />
          </div>

          <div className="mt-8 space-y-8">
            {NINETY_DAY_PLAN.map((block) => (
              <div key={block.month}>
                <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-blue-400">
                  {block.month}
                </h3>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {block.weeks.map((w) => {
                    const checked = Boolean(completedWeeks[w.id]);
                    return (
                      <label
                        key={w.id}
                        className={
                          "flex cursor-pointer items-start gap-3.5 rounded-xl border p-4 transition " +
                          (checked
                            ? "border-emerald-500/40 bg-emerald-950/20"
                            : "border-white/10 bg-zinc-950 hover:border-white/25")
                        }
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleWeek(w.id)}
                          className="mt-1 h-4 w-4 accent-red-600"
                        />
                        <div>
                          <p className="font-mono text-[11px] font-bold uppercase text-red-400">{w.week}</p>
                          <p className={"text-sm font-bold " + (checked ? "text-emerald-200 line-through" : "text-white")}>
                            {w.title}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-zinc-400">{w.desc}</p>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="no-print mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-blue-500/30 bg-zinc-950 p-6">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-blue-400">
                Month 3 Accelerator &middot; The Sovereign Megaphone
              </p>
              <h3 className="mt-1 text-lg font-bold text-white">
                Skip building Month 3 from scratch
              </h3>
              <p className="mt-1 max-w-xl text-xs leading-relaxed text-zinc-400">
                Run your Thought Leadership Engine on Resonate Campaigns — a closed-world AI authority engine that locks in your Brand Vault, stories, and Taste Rubric with zero generic Workslop.
              </p>
            </div>
            <a
              href="https://resonatecampaigns.com"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-blue-600 px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-blue-500"
            >
              Explore Resonate Campaigns &rarr;
            </a>
          </div>
        </div>
      )}

      {/* TOOL 06: RESUME CHECKLIST + BRIDGE */}
      {activeTab === "resume" && (
        <div className="print-card space-y-6 rounded-2xl border border-white/10 bg-zinc-900/50 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-red-400">
                Asset 06 &middot; Pre-Application Audit
              </p>
              <h2 className="mt-1 text-2xl font-bold text-white">Biological API vs. Orchestrator Resume Checklist</h2>
              <p className="mt-1 text-sm text-zinc-400">
                Check off each standard once your resume eliminates the Biological API signal on the left.
              </p>
            </div>
            <span className="font-mono text-xs text-zinc-300">
              {resumeCleared} / {RESUME_CHECKS.length} Cleared
            </span>
          </div>

          <div className="space-y-3">
            {RESUME_CHECKS.map((item) => {
              const done = Boolean(checkedResume[item.id]);
              return (
                <label
                  key={item.id}
                  className={
                    "flex cursor-pointer items-start gap-4 rounded-xl border p-4 transition " +
                    (done ? "border-emerald-500/40 bg-emerald-950/20" : "border-white/10 bg-zinc-950")
                  }
                >
                  <input
                    type="checkbox"
                    checked={done}
                    onChange={() => toggleResumeCheck(item.id)}
                    className="mt-1 h-4 w-4 accent-red-600"
                  />
                  <div className="grid flex-1 gap-3 md:grid-cols-2">
                    <div>
                      <span className="font-mono text-[10px] font-bold uppercase text-red-400">Biological API Trap</span>
                      <p className="mt-1 text-xs text-zinc-400 line-through">{item.bad}</p>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] font-bold uppercase text-blue-400">Orchestrator Standard</span>
                      <p className="mt-1 text-sm font-medium text-zinc-100">{item.good}</p>
                    </div>
                  </div>
                </label>
              );
            })}
          </div>

          <div className="no-print flex flex-wrap items-center justify-between gap-4 rounded-xl border border-red-500/30 bg-zinc-950 p-6">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-red-400">Next Step</p>
              <h3 className="mt-1 text-lg font-bold text-white">Run the Live AI Resume Audit on Your Actual Bullets</h3>
              <p className="mt-1 text-xs text-zinc-400">
                Paste your current experience bullets for an instant Orchestrator Readiness Score and tailored reframes.
              </p>
            </div>
            <Link
              href="/resumeconsultation"
              className="rounded-lg bg-red-600 px-6 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-white hover:bg-red-500 transition"
            >
              Launch AI Resume Audit &rarr;
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
