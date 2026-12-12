import Image from "next/image";
import Link from "next/link";
import ToolkitForm from "@/components/ToolkitForm";

const STATS = [
  { value: "70%", label: "Knowledge worker tasks now automatable", source: "McKinsey Global Institute" },
  { value: "+62%", label: "Wage premium for cross-functional orchestration", source: "PwC 2026 AI Jobs Barometer" },
  { value: "2 YRS", label: "Half-life of specialized technical skills", source: "Gartner Research" },
  { value: "18x", label: "YoY growth in enterprise AI agents", source: "Microsoft Work Trend Index" },
];

const DESTINATIONS = [
  {
    tag: "01 / INSIDE THE BOOK",
    title: "The 12-Chapter Playbook",
    desc: "Compare Mark vs. Elena on Tuesday morning, explore all four parts, and read the Chapter 1 excerpt.",
    href: "/playbook",
    cta: "Explore the Playbook",
  },
  {
    tag: "02 / INTERACTIVE AUDIT",
    title: "Cognitive Leakage Calculator",
    desc: "Quantify how much of your annual salary is trapped in repeatable copy-paste and SOP execution.",
    href: "/calculator",
    cta: "Run the Calculator",
  },
  {
    tag: "03 / FREE RESOURCE",
    title: "The 90-Day Companion Toolkit",
    desc: "Download the 80/20 AI Audit Matrix, 4-Pillar Taste Rubric, Context Engineering prompts, and OKR Matrix.",
    href: "/toolkit",
    cta: "Unlock the Toolkit",
  },
  {
    tag: "04 / CAREER DIAGNOSTIC",
    title: "AI Orchestrator Resume Audit",
    desc: "Paste your resume bullets to flag depreciating Biological API phrasing and get Orchestrator reframes.",
    href: "/resumeconsultation",
    cta: "Audit My Resume",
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
              <span>A Playbook for the AI Era &middot; By Brandyn Ewanek</span>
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

      {/* DEDICATED PAGES HUB */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="mb-12 max-w-2xl">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#c81e1e]">
            The Skill Shift Ecosystem
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#111113] sm:text-4xl">
            Don&apos;t just read the thesis. Audit your workflow.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {DESTINATIONS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex flex-col justify-between border border-stone-200 bg-white p-8 transition hover:border-[#111113] hover:shadow-sm"
            >
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#1d4ed8]">
                  {item.tag}
                </p>
                <h3 className="mt-3 font-serif text-2xl font-semibold text-[#111113] group-hover:text-[#c81e1e] transition">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-stone-600">{item.desc}</p>
              </div>
              <span className="mt-6 inline-block font-mono text-xs font-semibold uppercase tracking-wider text-[#111113] group-hover:text-[#c81e1e]">
                {item.cta} &rarr;
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* COMPACT DARK TOOLKIT CAPTURE */}
      <section className="dot-matrix-dark border-t border-stone-800 bg-[#111113] py-20 text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#ef4444]">
              Free Companion Resource
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
              Get the 90-Day Orchestrator&apos;s Toolkit
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-300">
              Every matrix, rubric, and prompt referenced in the book—delivered straight to your inbox.
            </p>
          </div>
          <div className="lg:col-span-6">
            <ToolkitForm source="homepage-toolkit" theme="dark" />
          </div>
        </div>
      </section>
    </main>
  );
}
