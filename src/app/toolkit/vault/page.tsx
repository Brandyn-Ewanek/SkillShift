import Link from "next/link";
import ToolkitVault from "@/components/ToolkitVault";

export default function ToolkitVaultPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-14">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-400">
            skillshift.work/toolkit/vault &middot; Unlocked Access
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            The 90-Day Orchestrator&apos;s Vault
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-zinc-400">
            All six interactive frameworks from <em>The Skill Shift</em>. Your progress saves automatically in your browser, and any tab can be exported cleanly via Print / Save PDF.
          </p>
        </div>
        <Link
          href="/playbook"
          className="no-print font-mono text-xs font-semibold uppercase tracking-wider text-zinc-400 underline underline-offset-4 hover:text-white"
        >
          Back to Playbook &rarr;
        </Link>
      </div>

      <ToolkitVault />
    </main>
  );
}
