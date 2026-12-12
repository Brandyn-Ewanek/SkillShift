import Link from "next/link";
import TuesdayToggle from "@/components/TuesdayToggle";

const SYLLABUS = [
  {
    part: "Part I: From Execution to Orchestration",
    chapters: [
      { num: "01", title: "The Rise of the Agentic Worker", hook: "Mark vs. Elena, the ReAct loop, and why execution is being commoditized to zero." },
      { num: "02", title: "The Commoditization of Hard Skills", hook: "Biological APIs, Polanyi's Paradox, and the 62% orchestration wage premium." },
      { num: "03", title: "The Productivity Paradox", hook: "Output inflation, Workslop, and the 4-Pillar Taste Rubric." },
    ],
  },
  {
    part: "Part II: The New Human Value Proposition",
    chapters: [
      { num: "04", title: "The Art of the Query (Context Engineering)", hook: "Building compliant sandboxes, the Constraint Test, and avoiding Shadow IT." },
      { num: "05", title: "Systems Thinking and Orchestration", hook: "The Architect vs. The Governor, the Art of the Fracture, and the Invisible Assembly Line." },
      { num: "06", title: "The Empathy Broker", hook: "The Uncanny Valley of Business, Costly Signaling, and why EQ outprices IQ." },
      { num: "07", title: "High-Stakes Judgment & Human-in-the-Loop", hook: "The Liability Premium, Agent-to-Agent warfare, and deterministic circuit breakers." },
    ],
  },
  {
    part: "Part III: Building Your Agentic Workflow",
    chapters: [
      { num: "08", title: "Auditing Your Work Life", hook: "The 60-minute Ctrl+C Audit, killing Hero Syndrome, and the 80/20 AI Audit Matrix." },
      { num: "09", title: "Building Your Digital Shadow", hook: "Dynamic few-shot RAG pipelines, preventing Model Collapse, and the Friction Tax." },
      { num: "10", title: "The Manager's Dilemma: Leading Mixed Teams", hook: "Bifurcating agent KPIs from human OKRs and navigating HR and executive resistance." },
    ],
  },
  {
    part: "Part IV: The Future Playbook",
    chapters: [
      { num: "11", title: "Future-Proofing Your Career Trajectory", hook: "The T-Shaped Orchestrator, the Generalist's Megaphone, and Burning the Boats." },
      { num: "12", title: "Reskilling the Next Generation", hook: "The death of standardized tests and teaching the Curriculum of the Elite." },
    ],
  },
];

export default function PlaybookPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-20">
      <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#c81e1e]">
        Inside the Book
      </p>
      <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-[#111113] sm:text-5xl">
        The Complete 12-Chapter Playbook
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-stone-600">
        Built to push you six to twelve months ahead of the corporate curve. Every chapter combines economic reality, enterprise architecture, and immediate micro-experiments.
      </p>

      <div className="mt-10">
        <TuesdayToggle />
      </div>

      <div className="mt-16 space-y-12">
        {SYLLABUS.map((section) => (
          <div key={section.part}>
            <h2 className="border-b border-stone-300 pb-3 font-mono text-xs font-bold uppercase tracking-widest text-[#1d4ed8]">
              {section.part}
            </h2>
            <div className="mt-4 divide-y divide-stone-200 border border-stone-200 bg-white">
              {section.chapters.map((ch) => (
                <div key={ch.num} className="grid gap-3 p-6 sm:grid-cols-12 sm:items-baseline">
                  <span className="font-mono text-xs font-bold text-[#c81e1e] sm:col-span-1">
                    CH {ch.num}
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-[#111113] sm:col-span-5">
                    {ch.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-stone-600 sm:col-span-6">
                    {ch.hook}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* CHAPTER 1 EXCERPT */}
      <section id="excerpt" className="mt-20 border border-stone-200 bg-white p-8 shadow-sm sm:p-14">
        <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#c81e1e]">
          Free Sample &middot; Chapter 1 Excerpt
        </p>
        <h2 className="mt-3 font-serif text-3xl font-semibold text-[#111113]">
          The Rise of the Agentic Worker
        </h2>

        <div className="mt-8 space-y-5 font-serif text-lg leading-relaxed text-stone-800">
          <p>
            Let&apos;s be brutally honest for a second. Most of us are still working like it&apos;s 2019.
          </p>
          <p>
            We wake up, we look at our phones, our cortisol spikes, and we immediately start playing defense against an endless barrage of incoming tasks. We think we&apos;re being productive because we&apos;re busy. We think we&apos;re being innovative because we occasionally ask ChatGPT to rewrite an email to sound &ldquo;more professional.&rdquo;
          </p>
          <p>
            Meet Mark. Mark is a Senior Marketing Manager. He&apos;s smart, he&apos;s a hard worker, and he&apos;s exhausted. Mark&apos;s Tuesday starts at 7:00 AM. He spends the first 45 minutes manually clearing out his inbox. At 8:00 AM, he downloads three CSV files from three platforms, spends two hours running pivot tables, and pastes the results into a slide deck. At 10:30 AM, he opens ChatGPT to draft one vendor email. Mark feels productive. He&apos;s &ldquo;using AI.&rdquo;
          </p>
          <p>
            Now meet Elena. Same title, competing firm. While Elena slept, her event-driven agent, Atlas, triaged all 45 overnight emails, caught a 4:00 AM conversion drop via webhook, cross-referenced website uptime logs, paused wasted ad spend via a deterministic tool-call, and drafted the escalation. When Elena sits down with her coffee at 7:15 AM, her weekly report is done and two strategic sign-offs are waiting.
          </p>
          <p className="border-l-2 border-[#c81e1e] pl-5 font-semibold italic text-[#111113]">
            Mark spent three and a half hours executing. Elena spent fifteen minutes orchestrating. Mark is losing his job in the next three years—not to AI, but to Elena.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap gap-4 border-t border-stone-200 pt-8">
          <a
            href="https://www.amazon.com/dp/B0H8Q9WCFS"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#c81e1e] px-7 py-4 font-mono text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#111113]"
          >
            Continue Reading on Amazon
          </a>
          <Link
            href="/toolkit"
            className="border border-stone-300 px-6 py-4 font-mono text-xs font-semibold uppercase tracking-wider text-[#111113] transition hover:border-[#111113]"
          >
            Get the Free 90-Day Toolkit
          </Link>
        </div>
      </section>
    </main>
  );
}
