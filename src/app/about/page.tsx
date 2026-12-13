import Link from "next/link";
import ToolkitForm from "@/components/ToolkitForm";

const BULK_TIERS = [
  {
    tier: "TEAM PACK",
    copies: "25+ Copies",
    price: "Book Cost + Bonus",
    highlight: false,
    perks: [
      "25+ softcover copies shipped to your office or remote team",
      "Team license for the 90-Day Orchestrator's Toolkit & OKR Matrix",
      "Live 60-minute virtual Q&A and Ctrl+C Audit kickoff with Brandyn",
    ],
  },
  {
    tier: "DEPARTMENT ROLLOUT",
    copies: "100+ Copies",
    price: "Most Popular",
    highlight: true,
    perks: [
      "100+ softcover copies for leadership and department operators",
      "Live 60–90 min Executive Briefing Keynote (virtual or GTA/Toronto)",
      "Custom Governance & Native AI Risk checklist for your IT/HR leads",
    ],
  },
  {
    tier: "ENTERPRISE TRANSFORMATION",
    copies: "250+ Copies",
    price: "Custom Advisory",
    highlight: false,
    perks: [
      "250+ softcover copies across business units",
      "Half-Day Mixed-Team Manager Workshop + Safe Sandbox Lab",
      "Executive debrief on bifurcating agent KPIs from human OKRs",
    ],
  },
];

const WORKSHOPS = [
  {
    title: "Executive Briefing: From Execution to Orchestration",
    audience: "C-Suite & VPs (60–90 Min Keynote)",
    desc: "Why North American enterprises cannot afford to sit out the agentic shift, how to govern native AI without data leaks, and how to hedge algorithmic liability.",
  },
  {
    title: "The Mixed-Team Manager Workshop",
    audience: "Directors & Team Leads (Half-Day)",
    desc: "Hands-on rollout of the Orchestrator OKR Matrix, bifurcating agent KPIs from human outcomes, and eliminating Workslop with the 4-Pillar Taste Rubric.",
  },
  {
    title: "Safe Sandbox & Context Engineering Lab",
    audience: "Analysts, Engineers & Operators (Half-Day)",
    desc: "Practical workflow fracturing, compliant API handoffs, and moving teams off ad-hoc chat prompts into structured agentic pipelines.",
  },
];

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-20">
      <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-400">
        Author, Bulk Orders &amp; Advisory
      </p>
      <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
        Brandyn Ewanek, CFA
      </h1>

      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        <div className="space-y-5 text-base leading-relaxed text-zinc-300 lg:col-span-7">
          <p>
            I didn&apos;t start my career theorizing about artificial intelligence. I started in the trenches of high finance—spending eight years in investment management before moving into private equity in Colombia and stepping into the role of Head of Risk and Analytics at a fast-moving fintech.
          </p>
          <p>
            When leadership handed me an existential mandate to build a predictive risk model from scratch, it dragged me directly into data science and machine learning. Since then, I have completed a B.Sc. in Applied Artificial Intelligence, earned cloud generative AI architecture credentials, founded <strong className="text-white">DataSimple.education</strong>, and mentored over 300 professionals transitioning into data science and AI engineering.
          </p>
          <p>
            And no, I don&apos;t live in an ivory tower. Most of the architectures in this book were stress-tested in a condo in Vaughan—where my &ldquo;flawless&rdquo; multi-agent pipelines have crashed more than once because one of our two cats walked across my keyboard. Real systems have to survive real chaos, not just look clean on a slide deck.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-zinc-900/50 p-7 lg:col-span-5">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-red-400">
            Credentials &amp; Track Record
          </p>
          <ul className="mt-5 space-y-3 text-sm text-zinc-300">
            <li className="border-b border-white/10 pb-3">CFA Charterholder &amp; Former Head of Risk &amp; Analytics</li>
            <li className="border-b border-white/10 pb-3">B.Sc. in Applied Artificial Intelligence</li>
            <li className="border-b border-white/10 pb-3">AWS Certified Generative AI Developer &amp; Azure AI Engineer</li>
            <li className="border-b border-white/10 pb-3">300+ Data Science &amp; AI Professionals Mentored</li>
            <li className="border-b border-white/10 pb-3">
              Founder of{" "}
              <a
                href="https://resonatecampaigns.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 underline underline-offset-4 hover:text-blue-300"
              >
                Resonate Campaigns
              </a>{" "}
              (AI Authority &amp; Campaign Engine)
            </li>
            <li>Founder of DataSimple.education &middot; Author of <em>Parallel Productivity</em> &amp; <em>The Skill Shift</em></li>
          </ul>
        </div>
      </div>

      {/* CORPORATE BULK ORDERS */}
      <section id="bulk" className="mt-20 border-t border-white/10 pt-16">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-red-400">
          Equip Your Organization
        </p>
        <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
          Corporate Bulk Book Orders
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400">
          Aligning a whole department around AI governance and orchestration beats ad-hoc tool adoption. Order copies for your team and unlock live executive sessions at zero extra speaking fee.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {BULK_TIERS.map((b) => (
            <div
              key={b.tier}
              className={
                "flex flex-col justify-between rounded-2xl border p-7 " +
                (b.highlight
                  ? "border-red-500/60 bg-zinc-900/80 shadow-lg shadow-red-600/10"
                  : "border-white/10 bg-zinc-900/40")
              }
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className="font-bold uppercase tracking-widest text-blue-400">{b.tier}</span>
                  <span className={b.highlight ? "text-red-400 font-semibold" : "text-zinc-500"}>
                    {b.price}
                  </span>
                </div>
                <h3 className="mt-3 text-2xl font-extrabold text-white">{b.copies}</h3>
                <ul className="mt-5 space-y-3 text-sm text-zinc-300">
                  {b.perks.map((perk) => (
                    <li key={perk} className="flex gap-2.5">
                      <span className="text-red-400">&rarr;</span>
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href="#speaking"
                className={
                  "mt-8 block rounded-lg px-4 py-3 text-center font-mono text-xs font-semibold uppercase tracking-wider transition " +
                  (b.highlight
                    ? "bg-red-600 text-white hover:bg-red-500"
                    : "border border-white/15 bg-white/5 text-zinc-100 hover:bg-white/10")
                }
              >
                Request Bulk Quote
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* KEYNOTES & WORKSHOPS */}
      <section id="speaking" className="mt-20 border-t border-white/10 pt-16">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-400">
          Keynotes &amp; Corporate Training
        </p>
        <h2 className="mt-2 text-3xl font-bold text-white">
          Bring The Skill Shift to Your Team
        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {WORKSHOPS.map((w) => (
            <div key={w.title} className="rounded-2xl border border-white/10 bg-zinc-900/40 p-6">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-blue-400">
                {w.audience}
              </p>
              <h3 className="mt-2 text-lg font-bold text-white">{w.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">{w.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-white/10 bg-zinc-900/70 p-8 sm:p-10">
          <h3 className="text-2xl font-bold text-white">
            Request Bulk Orders, Workshops, or Speaking Dates
          </h3>
          <p className="mt-2 max-w-xl text-sm text-zinc-400">
            Drop your work email below and I will send over bulk pricing, workshop outlines, and available Q1/Q2 dates directly.
          </p>
          <div className="mt-6 max-w-xl">
            <ToolkitForm
              source="bulk-and-speaking-inquiry"
              buttonLabel="Send Bulk & Workshop Details"
              becauseNote="Direct response from Brandyn — no agency middlemen."
            />
          </div>
          <div className="mt-5">
            <Link href="/resumeconsultation" className="font-mono text-xs text-zinc-400 underline hover:text-white">
              Looking for individual 1-on-1 career coaching? Visit /resumeconsultation &rarr;
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
