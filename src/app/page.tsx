import Image from "next/image";
import Link from "next/link";
import LeakageCalculator from "@/components/LeakageCalculator";
import ToolkitForm from "@/components/ToolkitForm";

const PARTS = [
  {
    num: "PART I",
    title: "From Execution to Orchestration",
    desc: "Why hard skills are depreciating to compute cost, how output inflation creates Workslop, and how to operationalize Taste.",
  },
  {
    num: "PART II",
    title: "The New Human Value Proposition",
    desc: "Master Context Engineering, fracture complex projects into agentic assembly lines, and claim the Empathy Broker and Liability premiums.",
  },
  {
    num: "PART III",
    title: "Building Your Agentic Workflow",
    desc: "Run the 80/20 AI Audit, build a compliant Digital Shadow, and bifurcate KPIs when leading mixed human-agent teams.",
  },
  {
    num: "PART IV",
    title: "The Future Playbook",
    desc: "Become a T-Shaped Full-Stack Human, future-proof the next generation, and execute the First 90 Days Action Plan.",
  },
];

export default function HomePage() {
  return (
    <main>
      {/* HERO POSTER */}
      <section className="relative overflow-hidden border-b border-zinc-800">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 border border-red-600/40 bg-red-950/30 px-3 py-1 font-mono text-xs uppercase tracking-widest text-red-400">
              <span>A Playbook for the AI Era</span>
            </div>
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-6xl leading-[1.08]">
              The Assembly Line Is Automated.{" "}
              <span className="text-red-500">Step Into the Control Room.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-300">
              Execution is being commoditized to zero. <em>The Skill Shift: From Execution to Orchestration</em> is the tactical blueprint for professionals ready to stop acting like Biological APIs and start commanding agentic workflows.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="https://www.amazon.com/dp/B0H8Q9WCFS"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-red-600 px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-white hover:bg-red-500 transition"
              >
                Get the Book (Amazon)
              </a>
              <Link
                href="/toolkit"
                className="border border-zinc-700 bg-zinc-900 px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-100 hover:border-zinc-400 transition"
              >
                Free 90-Day Toolkit
              </Link>
              <Link
                href="/resumeconsultation"
                className="font-mono text-xs uppercase tracking-wider text-blue-400 underline underline-offset-4 hover:text-blue-300"
              >
                AI Resume Audit &rarr;
              </Link>
            </div>

            <p className="mt-4 font-mono text-xs text-zinc-500">
              Available in Kindle eBook &amp; Paperback &middot;{" "}
              <a
                href="https://www.amazon.ca/dp/1065802803"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-zinc-300"
              >
                Order Paperback on Amazon.ca
              </a>
            </p>
          </div>

          <div className="flex justify-center lg:col-span-5">
            <div className="dot-matrix relative border border-zinc-800 bg-zinc-900/60 p-6 sm:p-8">
              <div className="relative shadow-2xl shadow-black/80 ring-1 ring-white/10">
                <Image
                  src="/cover.png"
                  alt="The Skill Shift: From Execution to Orchestration book cover"
                  width={360}
                  height={540}
                  priority
                  className="h-auto w-[280px] sm:w-[340px]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MARK VS ELENA CONTRAST */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-10">
          <p className="font-mono text-xs uppercase tracking-widest text-blue-400">
            Chapter 1 &middot; The Execution Trap
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
            Two Knowledge Workers. Same Tuesday Morning.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="border border-zinc-800 bg-zinc-900/30 p-8">
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
              Mark &middot; The Executor (3.5 Hours)
            </p>
            <h3 className="mt-2 text-xl font-bold text-zinc-200">
              Playing Defense Against the Inbox
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400">
              Starts at 7:00 AM clearing 45 emails manually, downloads three CSVs, battles pivot tables for two hours, and pastes bullet points into ChatGPT at 10:30 AM. Exhausted before lunch—and losing his role to the person who automated the pipeline.
            </p>
          </div>

          <div className="border border-red-600/40 bg-red-950/10 p-8">
            <p className="font-mono text-xs uppercase tracking-widest text-red-400">
              Elena &middot; The Orchestrator (15 Minutes)
            </p>
            <h3 className="mt-2 text-xl font-bold text-white">
              Operating From the Control Room
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-zinc-300">
              Her event-driven agent caught a 4:00 AM conversion drop, pulled uptime logs via API, paused wasted ad spend, and drafted the escalation. At 7:15 AM, Elena reviews two strategic sign-offs over coffee and focuses on high-stakes decisions.
            </p>
          </div>
        </div>
      </section>

      {/* COGNITIVE LEAKAGE CALCULATOR */}
      <LeakageCalculator />

      {/* INSIDE THE PLAYBOOK */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-12">
          <p className="font-mono text-xs uppercase tracking-widest text-red-500">
            Inside the Playbook
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
            Four Parts. Twelve Chapters. Zero Corporate Fluff.
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {PARTS.map((part) => (
            <div key={part.num} className="border border-zinc-800 bg-zinc-900/30 p-7">
              <span className="font-mono text-xs font-bold tracking-widest text-blue-400">
                {part.num}
              </span>
              <h3 className="mt-2 text-xl font-bold text-white">{part.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">{part.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FREE TOOLKIT EMAIL CAPTURE */}
      <section className="border-y border-zinc-800 bg-zinc-900/40 py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-red-500">
            Free Companion Resource
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Download the Skill Shift Toolkit
          </h2>
          <p className="mt-4 text-zinc-400">
            Get the 80/20 AI Audit Matrix, the 4-Pillar Taste Rubric, Context Engineering prompts, the Orchestrator OKR Matrix, and the 90-Day Action Plan.
          </p>
          <div className="mt-8 text-left">
            <ToolkitForm source="homepage" />
          </div>
        </div>
      </section>

      {/* AUTHOR & RESUME AUDIT CTA */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-10 border border-zinc-800 bg-zinc-950 p-8 sm:p-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-widest text-blue-400">
              About the Author
            </p>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
              Brandyn Ewanek, CFA
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400">
              Former Head of Risk and Analytics, B.Sc. in Applied Artificial Intelligence, and founder of DataSimple.education. Over the past seven years, Brandyn has mentored more than 300 professionals transitioning into data science, machine learning, and agentic AI engineering.
            </p>
          </div>
          <div className="border-t border-zinc-800 pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <p className="font-mono text-xs uppercase tracking-widest text-red-500">
              Stop Advertising Depreciating Skills
            </p>
            <h3 className="mt-2 text-xl font-bold text-white">
              Try the Free AI Resume Audit
            </h3>
            <p className="mt-2 text-sm text-zinc-400">
              See where your resume reads like a Biological API and get instant Orchestrator reframes.
            </p>
            <Link
              href="/resumeconsultation"
              className="mt-5 inline-block bg-white px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-950 hover:bg-zinc-200 transition"
            >
              Launch Resume Audit &rarr;
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
