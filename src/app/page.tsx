import Image from "next/image";
import Link from "next/link";
import ToolkitForm from "@/components/ToolkitForm";

const STEPS = [
  {
    num: "STEP 01",
    title: "Audit Your Execution Leakage",
    desc: "Run the 60-minute Ctrl+C Audit to isolate the repeatable 80% of your week where you are acting as a high-paid Biological API.",
  },
  {
    num: "STEP 02",
    title: "Build a Compliant Personal Sandbox",
    desc: "Fracture complex work into 3-node agentic pipelines on public or personal data first—proving the math with zero Shadow IT risk.",
  },
  {
    num: "STEP 03",
    title: "Claim the Orchestrator Premium",
    desc: "Reallocate reclaimed hours to the 4-Pillar Taste Rubric, Empathy Broker relationships, and high-stakes governance that AI cannot replace.",
  },
];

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
    desc: "Unlock $297 worth of matrices, rubrics, prompts, and IT pitch scripts referenced in the book.",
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

const TESTIMONIALS = [
  {
    name: "Maisie",
    meta: "AI Applications Mentee · July 2026",
    tag: "CONTROL OVER AI",
    quote: "He prepared a customized mini project for me and gave me genuine knowledge on the use of different AI applications. I felt he gave me the tools to experiment with AI by myself, for the best outcome, staying in control at all times.",
  },
  {
    name: "Yurii",
    meta: "Python & AI Project Mentee · June 2026",
    tag: "SYSTEMS CLARITY",
    quote: "We worked on a Python and AI project, and Brandyn explained every step in a very clear and understandable way. Even challenging concepts became much easier thanks to his ability to break down complex topics into simple explanations.",
  },
  {
    name: "Richard",
    meta: "AI & Data Science Mentee · Nov 2026",
    tag: "DEEP APPLIED AI",
    quote: "Engaging, fun, and incredibly helpful. If you want to dive deep into AI and data science, Brandyn is the person you should learn from.",
  },
];

const FAQS = [
  {
    tag: "THE VEHICLE",
    q: "Is this just another ChatGPT prompt list?",
    a: "No. Prompt lists treat AI like a passive chatbot. The Skill Shift teaches Context Engineering, ReAct loops, compliant enterprise sandboxes, and multi-agent governance—the architectural layer that actually survives the next 24 months.",
  },
  {
    tag: "INTERNAL BELIEF",
    q: "Do I need to be a software engineer to apply this?",
    a: "No. The playbook is written for analysts, managers, consultants, and leaders who want to direct systems rather than write boilerplate syntax. You learn how to fracture workflows, set constraints, and audit outputs.",
  },
  {
    tag: "EXTERNAL BELIEF",
    q: "Won't my IT or compliance department block AI agents?",
    a: "That is why Chapter 4 and Month 1 focus on air-gapped personal sandboxes and zero-Shadow-IT Proof of Concepts—so you bring IT a compliant blueprint they can approve instead of violating SOC2 or GDPR.",
  },
];

export default function HomePage() {
  return (
    <main>
      {/* HERO — 5-SECOND GRUNT TEST + STEP 1 / STEP 2 FLOW */}
      <section className="tech-grid relative overflow-hidden border-b border-white/10">
        <div className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-red-600/15 blur-[120px]" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-[320px] w-[420px] rounded-full bg-blue-600/15 blur-[120px]" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 py-20 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 font-mono text-xs text-zinc-300 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-red-500" />
              <span>The Skill Shift &middot; Book + 90-Day Orchestration Playbook</span>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Stop competing with AI on execution.{" "}
              <span className="bg-gradient-to-r from-red-500 via-red-400 to-blue-400 bg-clip-text text-transparent">
                Command the agents that replace it.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-300">
              Not another ChatGPT prompt guide.{" "}
              <strong className="font-semibold text-white">The Skill Shift</strong> is the 12-chapter playbook for professionals ready to automate 80% of routine execution, protect their career from skill depreciation, and step into high-stakes AI orchestration.
            </p>

            {/* STEP 1 -> STEP 2 SEQUENCED CTAs */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-red-500/40 bg-zinc-900/80 p-5">
                <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-red-400">
                  Step 1 &middot; Get the Book
                </p>
                <a
                  href="https://www.amazon.com/dp/B0H8Q9WCFS"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 block w-full rounded-lg bg-red-600 px-5 py-3 text-center text-xs font-semibold uppercase tracking-wider text-white shadow-lg shadow-red-600/25 transition hover:bg-red-500"
                >
                  Get the Playbook ($11.99)
                </a>
                <p className="mt-2.5 text-center font-mono text-[11px] text-zinc-400">
                  Kindle &amp; Paperback &middot;{" "}
                  <a
                    href="https://www.amazon.ca/dp/1065802803"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-2 hover:text-white"
                  >
                    Amazon.ca
                  </a>
                </p>
              </div>

              <div className="rounded-xl border border-white/15 bg-zinc-900/60 p-5">
                <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-blue-400">
                  Step 2 &middot; Free Companion
                </p>
                <Link
                  href="/toolkit"
                  className="mt-3 block w-full rounded-lg border border-white/20 bg-white/5 px-5 py-3 text-center text-xs font-semibold uppercase tracking-wider text-white transition hover:border-blue-400/60 hover:bg-white/10"
                >
                  Send Me the 90-Day Toolkit
                </Link>
                <p className="mt-2.5 text-center font-mono text-[11px] text-zinc-400">
                  6 frameworks ($297 value) &middot; Free
                </p>
              </div>
            </div>

            <p className="mt-5 font-mono text-xs text-zinc-500">
              Built from 7+ years mentoring 300+ data science &amp; AI professionals &middot;{" "}
              <Link href="/about#bulk" className="text-zinc-300 underline underline-offset-4 hover:text-white">
                Ordering 25+ copies for your team?
              </Link>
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

      {/* STORY BEFORE STATS (PERSONIFICATION + EPIPHANY BRIDGE) */}
      <section className="border-b border-white/10 bg-zinc-950 py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-red-400">
              Why This Book Exists
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              My basic Python classes vanished overnight. That was the wake-up call.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-300">
              For years, I taught professionals Python syntax and data pipelines 8 hours a day. The week ChatGPT launched, beginner attendance fell off a cliff. Syntax had been commoditized to zero overnight.
            </p>
            <p className="mt-4 text-base leading-relaxed text-zinc-400">
              My career didn&apos;t collapse, it elevated. Master&apos;s candidates, PhDs, and international SMEs stopped paying for raw code and started hiring me for <strong className="text-zinc-100">architecture, taste, and high-stakes judgment</strong>, designing and implementing applied AI solutions built for production. Today, that exact shift is hitting every white-collar desk: Mark spends 3.5 hours fighting CSVs while Elena spends 15 minutes reviewing her autonomous agent dashboard.
            </p>
            <div className="mt-6">
              <Link
                href="/playbook#excerpt"
                className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-400 underline underline-offset-4 hover:text-blue-300"
              >
                Read the Mark vs. Elena Chapter 1 Excerpt &rarr;
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:col-span-5">
            {STATS.map((stat) => (
              <div key={stat.label} className="rounded-xl border border-white/10 bg-zinc-900/50 p-5">
                <p className="font-mono text-2xl font-bold text-white sm:text-3xl">{stat.value}</p>
                <p className="mt-2 text-xs leading-snug text-zinc-300">{stat.label}</p>
                <p className="mt-1.5 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  {stat.source}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VERIFIED MENTEE SOCIAL PROOF */}
      <section className="border-b border-white/10 bg-zinc-950 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-400">
                Verified Student Outcomes &middot; 5.0 / 5.0 Rating
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Trusted by 400+ mentored professionals.
              </h2>
            </div>
            <a
              href="https://preply.com/en/tutor/2088150"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-400 underline underline-offset-4 hover:text-white"
            >
              Read all 48 verified Preply reviews &rarr;
            </a>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <figure key={t.name} className="flex flex-col justify-between rounded-2xl border border-white/10 bg-zinc-900/50 p-7">
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-widest">
                    <span className="text-red-400">{t.tag}</span>
                    <span className="text-amber-400">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
                  </div>
                  <blockquote className="mt-4 text-sm leading-relaxed text-zinc-200">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                </div>
                <figcaption className="mt-6 border-t border-white/10 pt-4">
                  <p className="text-sm font-bold text-white">{t.name}</p>
                  <p className="font-mono text-[11px] text-zinc-500">{t.meta}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 3-STEP PROCESS PLAN ("STONES IN A CREEK") */}
      <section className="border-b border-white/10 bg-zinc-900/30 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-12 max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-400">
              The 90-Day Blueprint
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Three steps out of the Execution Trap.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {STEPS.map((step) => (
              <div key={step.num} className="rounded-2xl border border-white/10 bg-zinc-950 p-7">
                <span className="font-mono text-xs font-bold tracking-widest text-red-400">
                  {step.num}
                </span>
                <h3 className="mt-3 text-xl font-bold text-white">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">{step.desc}</p>
              </div>
            ))}
          </div>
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

      {/* 3-FALSE-BELIEF OBJECTION FAQ */}
      <section className="border-t border-white/10 bg-zinc-900/30 py-20">
        <div className="mx-auto max-w-4xl px-6">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-red-400">
            Common Questions
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
            Before you step into the control room
          </h2>

          <div className="mt-10 space-y-4">
            {FAQS.map((item) => (
              <div key={item.q} className="rounded-2xl border border-white/10 bg-zinc-950 p-6 sm:p-7">
                <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-blue-400">
                  {item.tag}
                </p>
                <h3 className="mt-2 text-lg font-bold text-white">{item.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL TOOLKIT CAPTURE */}
      <section className="border-t border-white/10 bg-gradient-to-b from-zinc-900/60 to-zinc-950 py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-red-400">
              Free Companion Resource &middot; $297 Value
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Get the 90-Day Orchestrator&apos;s Toolkit
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Delivered with our 5-Day Control Room briefing so you can put the 80/20 Audit, Taste Rubric, and OKR Matrix to work this week.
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
