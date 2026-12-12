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
    tag: "01 / PLAYBOOK",
    title: "Inside the 12-Chapter Playbook",
    desc: "Compare Mark vs. Elena on Tuesday morning, explore all four parts, and read the Chapter 1 excerpt.",
    href: "/playbook",
    cta: "Explore Playbook",
  },
  {
    tag: "02 / CALCULATOR",
    title: "Cognitive Leakage Calculator",
    desc: "Quantify how much of your annual compensation is trapped in repeatable copy-paste and SOP work.",
    href: "/calculator",
    cta: "Launch Calculator",
  },
  {
    tag: "03 / FREE TOOLKIT",
    title: "The 90-Day Companion Toolkit",
    desc: "Unlock the 80/20 AI Audit Matrix, 4-Pillar Taste Rubric, Context Engineering prompts, and OKR Matrix.",
    href: "/toolkit",
    cta: "Get the Toolkit",
  },
  {
    tag: "04 / AI DIAGNOSTIC",
    title: "Orchestrator Resume Audit",
    desc: "Paste your resume bullets to flag depreciating Biological API phrasing and get instant Orchestrator reframes.",
    href: "/resumeconsultation",
    cta: "Audit My Resume",
  },
];

export default function HomePage() {
  return (
    <main>
      {/* HERO */}
      <section className="tech-grid relative overflow-hidden border-b border-white/10">
        <div className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-red-600/15 blur-[120px]" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-[320px] w-[420px] rounded-full bg-blue-600/15 blur-[120px]" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 py-20 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 font-mono text-xs text-zinc-300 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-red-500" />
              <span>A Playbook for the AI Era &middot; Brandyn Ewanek</span>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-6xl">
              The assembly line is automated.{" "}
              <span className="bg-gradient-to-r from-red-500 via-red-400 to-blue-400 bg-clip-text text-transparent">
                Step into the control room.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-400">
              Execution is being commoditized to zero.{" "}
              <strong className="font-semibold text-zinc-100">
                The Skill Shift: From Execution to Orchestration
              </strong>{" "}
              is the tactical blueprint for professionals ready to stop acting like Biological APIs and start commanding autonomous agentic workflows.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="https://www.amazon.com/dp/B0H8Q9WCFS"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-red-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-red-600/25 transition hover:bg-red-500"
              >
                Order on Amazon ($11.99)
              </a>
              <Link
                href="/playbook#excerpt"
                className="rounded-lg border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-zinc-100 backdrop-blur transition hover:border-white/30 hover:bg-white/10"
              >
                Read Chapter 1
              </Link>
              <Link
                href="/toolkit"
                className="px-2 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-blue-400 transition hover:text-blue-300"
              >
                Free 90-Day Toolkit &rarr;
              </Link>
            </div>

            <p className="mt-5 font-mono text-xs text-zinc-500">
              Kindle eBook &amp; Paperback &middot;{" "}
              <a
                href="https://www.amazon.ca/dp/1065802803"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-400 underline underline-offset-4 hover:text-white"
              >
                Order Paperback on Amazon.ca ($18.99 CAD)
              </a>
            </p>
          </div>

          <div className="flex justify-center lg:col-span-5">
            <div className="relative rounded-2xl border border-white/10 bg-zinc-900/60 p-6 backdrop-blur sm:p-8">
              <div className="dot-matrix absolute inset-0 rounded-2xl opacity-60" />
              <div className="relative transition duration-500 hover:-translate-y-1">
                <Image
                  src="/cover.png"
                  alt="The Skill Shift: From Execution to Orchestration book cover"
                  width={320}
                  height={480}
                  priority
                  className="book-shadow h-auto w-[250px] rounded-md border border-white/15 sm:w-[300px]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROOF BAR */}
      <section className="border-b border-white/10 bg-zinc-900/40">
        <div className="mx-auto grid max-w-6xl divide-y divide-white/10 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="p-7">
              <p className="font-mono text-3xl font-bold tracking-tight text-white">
                {stat.value}
              </p>
              <p className="mt-2 text-sm text-zinc-300">{stat.label}</p>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                {stat.source}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* DEDICATED PAGES HUB */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="mb-12 max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-400">
            The Skill Shift Ecosystem
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Don&apos;t just read the thesis. Audit your workflow.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {DESTINATIONS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-zinc-900/50 p-8 transition hover:border-red-500/50 hover:bg-zinc-900/90"
            >
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-blue-400">
                  {item.tag}
                </p>
                <h3 className="mt-3 text-2xl font-bold text-white transition group-hover:text-red-400">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">{item.desc}</p>
              </div>
              <span className="mt-6 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-200 group-hover:text-white">
                {item.cta} <span className="transition group-hover:translate-x-1">&rarr;</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* TOOLKIT CAPTURE */}
      <section className="border-t border-white/10 bg-gradient-to-b from-zinc-900/60 to-zinc-950 py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-red-400">
              Free Companion Resource
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Get the 90-Day Orchestrator&apos;s Toolkit
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Every matrix, rubric, and prompt referenced in the book—ready to deploy immediately.
            </p>
          </div>
          <div className="lg:col-span-6">
            <ToolkitForm source="homepage-toolkit" />
          </div>
        </div>
      </section>
    </main>
  );
}
