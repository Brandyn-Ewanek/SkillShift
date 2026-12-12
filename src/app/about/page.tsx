import Link from "next/link";
import ToolkitForm from "@/components/ToolkitForm";

const WORKSHOPS = [
  {
    title: "Executive Briefing: From Execution to Orchestration",
    audience: "C-Suite & VPs (60–90 Min Keynote)",
    desc: "Why Canadian and North American enterprises cannot afford to sit out the agentic shift, how to govern native AI (Copilot/Einstein) without data leaks, and how to hedge algorithmic liability.",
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
      <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#1d4ed8]">
        Author &amp; Advisory
      </p>
      <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-[#111113] sm:text-5xl">
        Brandyn Ewanek, CFA
      </h1>

      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        <div className="space-y-5 text-base leading-relaxed text-stone-700 lg:col-span-7">
          <p>
            I didn&apos;t start my career theorizing about artificial intelligence. I started in the trenches of high finance—spending eight years in investment management before moving into private equity in Colombia and stepping into the role of Head of Risk and Analytics at a fast-moving fintech.
          </p>
          <p>
            When leadership handed me an existential mandate to build a predictive risk model from scratch, it dragged me directly into data science and machine learning. Since then, I have completed a B.Sc. in Applied Artificial Intelligence, earned cloud generative AI architecture credentials, founded <strong>DataSimple.education</strong>, and mentored over 300 professionals transitioning into data science and AI engineering.
          </p>
          <p>
            <em>The Skill Shift</em> was written for a simple reason: the game of building intelligence is over for most of the market. The new game is orchestrating it—and using machines to amplify our humanity rather than compete with them as Biological APIs.
          </p>
        </div>

        <div className="border border-stone-200 bg-white p-7 lg:col-span-5">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#c81e1e]">
            Credentials &amp; Track Record
          </p>
          <ul className="mt-5 space-y-3 text-sm text-stone-700">
            <li className="border-b border-stone-100 pb-3">CFA Charterholder &amp; Former Head of Risk &amp; Analytics</li>
            <li className="border-b border-stone-100 pb-3">B.Sc. in Applied Artificial Intelligence</li>
            <li className="border-b border-stone-100 pb-3">AWS Certified Generative AI Developer &amp; Azure AI Engineer</li>
            <li className="border-b border-stone-100 pb-3">300+ Data Science &amp; AI Professionals Mentored</li>
            <li>Founder of DataSimple.education &middot; Author of <em>Parallel Productivity</em> &amp; <em>The Skill Shift</em></li>
          </ul>
        </div>
      </div>

      <section id="speaking" className="mt-20 border-t border-stone-200 pt-16">
        <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#c81e1e]">
          Keynotes &amp; Corporate Training
        </p>
        <h2 className="mt-2 font-serif text-3xl font-semibold text-[#111113]">
          Bring The Skill Shift to Your Organization
        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {WORKSHOPS.map((w) => (
            <div key={w.title} className="border border-stone-200 bg-white p-6">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#1d4ed8]">
                {w.audience}
              </p>
              <h3 className="mt-2 font-serif text-xl font-semibold text-[#111113]">{w.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-stone-600">{w.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 dot-matrix-dark border border-stone-800 bg-[#111113] p-8 text-white sm:p-10">
          <h3 className="font-serif text-2xl font-semibold">
            Inquire About Executive Workshops or Speaking
          </h3>
          <p className="mt-2 max-w-xl text-sm text-stone-300">
            Leave your work email below and I will reach out directly with workshop outlines and availability.
          </p>
          <div className="mt-6 max-w-xl">
            <ToolkitForm
              source="speaking-inquiry"
              buttonLabel="Request Workshop Info"
              theme="dark"
            />
          </div>
          <div className="mt-5">
            <Link href="/resumeconsultation" className="font-mono text-xs text-stone-400 underline hover:text-white">
              Looking for individual 1-on-1 career coaching? Visit /resumeconsultation &rarr;
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
