import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How skillshift.work handles email signups, AI resume audits, and browser storage.",
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-20">
      <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-400">
        skillshift.work/privacy
      </p>
      <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-white">
        Privacy Policy
      </h1>
      <p className="mt-3 font-mono text-xs text-zinc-500">
        Last updated: December 2026 &middot; Published by DataSimple.education (Brandyn Ewanek)
      </p>

      <div className="mt-10 space-y-8 text-sm leading-relaxed text-zinc-300">
        <section className="rounded-2xl border border-white/10 bg-zinc-900/40 p-6">
          <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-red-400">
            1. AI Resume Audit (Zero Storage)
          </h2>
          <p className="mt-3">
            When you paste resume bullets into the Orchestrator AI Resume Audit on{" "}
            <Link href="/resumeconsultation" className="text-blue-400 underline underline-offset-4 hover:text-blue-300">
              /resumeconsultation
            </Link>
            , your text is transmitted over HTTPS to Amazon Bedrock for instant analysis and returned directly to your browser. We do not store your resume text in our database, and Amazon Bedrock does not use your inputs to train foundation models.
          </p>
        </section>

        <section className="rounded-2xl border border-white/10 bg-zinc-900/40 p-6">
          <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-red-400">
            2. Email Signups &amp; Lead Capture
          </h2>
          <p className="mt-3">
            When you voluntarily enter your email to unlock the 90-Day Orchestrator Toolkit, join the 1-on-1 Resume Re-Architecture waitlist, or request corporate bulk orders and workshops, we store your email address, signup source, and timestamp in Amazon DynamoDB so we can deliver your requested resources via Amazon SES. We never sell, rent, or trade your email address to third parties.
          </p>
        </section>

        <section className="rounded-2xl border border-white/10 bg-zinc-900/40 p-6">
          <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-red-400">
            3. Browser Local Storage (Toolkit Vault)
          </h2>
          <p className="mt-3">
            Interactive tools inside{" "}
            <Link href="/toolkit/vault" className="text-blue-400 underline underline-offset-4 hover:text-blue-300">
              /toolkit/vault
            </Link>
            {" "}(such as your Ctrl+C tallies, 80/20 Audit tasks, and 90-Day checklist progress) save exclusively in your own browser&apos;s localStorage. That operational data never leaves your device.
          </p>
        </section>

        <section className="rounded-2xl border border-white/10 bg-zinc-900/40 p-6">
          <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-red-400">
            4. Analytics &amp; Deletion Requests
          </h2>
          <p className="mt-3">
            We use Google Tag Manager and Google Analytics to measure aggregate page views and conversion events so we can improve the site. To unsubscribe or request immediate deletion of your email from our DynamoDB list, email{" "}
            <a href="mailto:hello@skillshift.work" className="text-blue-400 underline underline-offset-4 hover:text-blue-300">
              hello@skillshift.work
            </a>.
          </p>
        </section>
      </div>
    </main>
  );
}
