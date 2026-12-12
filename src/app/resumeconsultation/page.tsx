import ResumeAuditTool from "@/components/ResumeAuditTool";

export default function ResumeConsultationPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-20">
      <p className="font-mono text-xs uppercase tracking-widest text-red-500">
        skillshift.work/resumeconsultation
      </p>
      <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
        The Orchestrator&apos;s AI Resume Audit
      </h1>
      <p className="mt-4 max-w-2xl text-zinc-400">
        Companies are no longer paying a premium for basic syntax or manual execution. Paste your current experience bullets below for an instant diagnostic—and join the waitlist for a 1-on-1 Resume Re-Architecture session.
      </p>

      <div className="mt-10">
        <ResumeAuditTool />
      </div>
    </main>
  );
}
