import Image from "next/image";
import Link from "next/link";
import TuesdayToggle from "@/components/TuesdayToggle";
import LeakageCalculator from "@/components/LeakageCalculator";
import ToolkitForm from "@/components/ToolkitForm";

const STATS = [
  { value: "70%", label: "Knowledge worker tasks now automatable", source: "McKinsey Global Institute" },
  { value: "+62%", label: "Wage premium for cross-functional orchestration", source: "PwC 2026 AI Jobs Barometer" },
  { value: "2 YRS", label: "Half-life of specialized technical skills", source: "Gartner Research" },
  { value: "18x", label: "YoY growth in enterprise AI agents", source: "Microsoft Work Trend Index" },
];

const PARTS = [
  {
    num: "PART I",
    chapters: "Chapters 1–3",
    title: "From Execution to Orchestration",
    desc: "Why hard skills are collapsing to server compute cost, how output inflation creates Workslop, and how to operationalize the 4-Pillar Taste Rubric.",
  },
  {
    num: "PART II",
    chapters: "Chapters 4–7",
    title: "The New Human Value Proposition",
    desc: "Move from Prompt Engineering to Context Engineering, fracture complex projects into agentic assembly lines, and claim the Empathy Broker and Liability premiums.",
  },
  {
    num: "PART III",
    chapters: "Chapters 8–10",
    title: "Building Your Agentic Workflow",
    desc: "Run the 80/20 AI Audit, engineer a compliant Digital Shadow without Shadow IT risk, and bifurcate KPIs when leading mixed human-agent teams.",
  },
  {
    num: "PART IV",
    chapters: "Chapters 11–12 + 90-Day Plan",
    title: "The Future Playbook",
    desc: "Become a T-Shaped Full-Stack Human, future-proof the next generation with the Curriculum of the Elite, and execute the First 90 Days Action Plan.",
  },
];

export default function HomePage() {
  return (
    <main>
      {/* HERO POSTER */}
      <section className="relative overflow-hidden border-b border-stone-200">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 py-16 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 border border-stone-300 bg-white px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-widest text-[#111113]">
              <span className="h-2 w-2 bg-[#c81e1e]" />
              <span>A Playbook for the AI Era &middot; First Edition</span>
            </div>

            <h1 className="mt-6 font-serif text-5xl font-semibold leading-[1.05] tracking-tight text-[#111113] sm:text-6xl">
              The assembly line is automated.{" "}
              <span className="italic text-[#c81e1e]">Step into the control room.</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone-600">
              Execution is being commoditized to zero.{" "}
              <strong className="font-semibold text-[#111113]">
                The Skill Shift: From Execution to Orchestration
              </strong>{" "}
              is the tactical blueprint for professionals ready to stop acting like Biological APIs and start commanding autonomous agentic workflows.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="https://www.amazon.com/dp/B0H8Q9WCFS"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#c81e1e] px-7 py-4 font-mono text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#111113]"
              >
                Order on Amazon ($11.99)
              </a>
              <Link
                href="/playbook#excerpt"
                className="border border-stone-300 bg-white px-6 py-4 font-mono text-xs font-semibold uppercase tracking-wider text-[#111113] transition hover:border-[#111113]"
              >
                Read Chapter 1
              </Link>
              <Link
                href="/toolkit"
                className="px-2 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#1d4ed8] underline underline-offset-4 hover:text-[#111113]"
              >
                Free 90-Day Toolkit &rarr;
              </Link>
            </div>

            <p className="mt-4 font-mono text-xs text-stone-500">
              Kindle eBook &amp; Softcover Paperback &middot;{" "}
              <a
                href="https://www.amazon.ca/dp/1065802803"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-[#111113]"
              >
                Order Paperback on Amazon.ca ($18.99 CAD)
              </a>
            </p>
          </div>

          <div className="flex justify-center lg:col-span-5">
            <div className="relative p-6 sm:p-10">
              <div className="dot-matrix-blue absolute inset-0 border border-stone-200/80" />
              <div className="relative -rotate-1 transition duration-500 hover:rotate-0">
                <Image
                  src="/cover.png"
                  alt="The Skill Shift: From Execution to Orchestration by Brandyn Ewanek"
                  width={340}
                  height={510}
                  priority
                  className="book-3d h-auto w-[260px] border border-stone-200 sm:w-[310px]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EMPIRICAL DATA PROOF BAR */}
      <section className="border-b border-stone-200 bg-white">
        <div className="mx-auto grid max-w-6xl divide-y divide-stone-200 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="p-7">
              <p className="font-mono text-3xl font-bold tracking-tight text-[#111113]">
                {stat.value}
              </p>
              <p className="mt-2 text-sm font-medium text-stone-700">{stat.label}</p>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-stone-400">
                {stat.source}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* INTERACTIVE MARK VS ELENA */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#1d4ed8]">
              The Execution Trap
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#111113] sm:text-4xl">
              Same title. Same Tuesday morning. Two different economies.
            </h2>
          </div>
          <Link
            href="/playbook#excerpt"
            className="font-mono text-xs font-semibold uppercase tracking-wider text-[#c81e1e] underline underline-offset-4 hover:text-[#111113]"
          >
            Read the full Chapter 1 story &rarr;
          </Link>
        </div>

        <TuesdayToggle />
      </section>

      {/* COGNITIVE LEAKAGE CALCULATOR */}
      <LeakageCalculator />

      {/* FOUR-PART ARCHITECTURE */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#c81e1e]">
              Inside the Playbook
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#111113] sm:text-4xl">
              Four parts. Twelve chapters. Zero corporate fluff.
            </h2>
          </div>
          <Link
            href="/playbook"
            className="font-mono text-xs font-semibold uppercase tracking-wider text-[#111113] underline underline-offset-4 hover:text-[#c81e1e]"
          >
            Explore all 12 chapters &rarr;
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {PARTS.map((part) => (
            <div
              key={part.num}
              className="group border border-stone-200 bg-white p-8 transition hover:border-[#111113]"
            >
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="font-bold tracking-widest text-[#c81e1e]">{part.num}</span>
                <span className="text-stone-400">{part.chapters}</span>
              </div>
              <h3 className="mt-3 font-serif text-2xl font-semibold text-[#111113]">
                {part.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-stone-600">{part.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HIGH-CONTRAST DARK TOOLKIT CAPTURE */}
      <section className="dot-matrix-dark border-y border-stone-800 bg-[#111113] py-24 text-white">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#ef4444]">
            Free Companion Resource &middot; skillshift.work/toolkit
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight sm:text-5xl">
            Get the 90-Day Orchestrator&apos;s Toolkit
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-stone-300">
            Unlock the 80/20 AI Audit Matrix, the 4-Pillar Taste Rubric, the Context Engineering Constraint Test, the Orchestrator OKR Matrix, and the complete Weeks 1–12 Action Plan.
          </p>
          <div className="mt-8 text-left">
            <ToolkitForm source="homepage-toolkit" theme="dark" />
          </div>
        </div>
      </section>

      {/* AUTHOR & AI RESUME AUDIT */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid gap-8 border border-stone-200 bg-white p-8 shadow-sm sm:p-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#1d4ed8]">
              About the Author
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#111113]">
              Brandyn Ewanek, CFA
            </h2>
            <p className="mt-4 text-base leading-relaxed text-stone-600">
              Former Head of Risk and Analytics at a fast-moving fintech, B.Sc. in Applied Artificial Intelligence, and founder of DataSimple.education. Over the past seven years, Brandyn has mentored more than 300 professionals transitioning into data science, machine learning, and agentic AI engineering.
            </p>
            <div className="mt-6 flex flex-wrap gap-5 font-mono text-xs font-semibold uppercase tracking-wider">
              <Link href="/about" className="text-[#111113] underline underline-offset-4 hover:text-[#c81e1e]">
                Full Bio &amp; Speaking &rarr;
              </Link>
            </div>
          </div>

          <div className="border-t border-stone-200 pt-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#c81e1e]">
              Free Interactive Tool
            </p>
            <h3 className="mt-2 font-serif text-2xl font-semibold text-[#111113]">
              The Orchestrator&apos;s AI Resume Audit
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">
              Paste your experience bullets to spot depreciating Biological API phrasing and get immediate Orchestrator reframes.
            </p>
            <Link
              href="/resumeconsultation"
              className="mt-6 inline-block bg-[#111113] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#c81e1e]"
            >
              Audit My Resume &rarr;
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
