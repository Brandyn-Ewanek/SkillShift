"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface ToolkitFormProps {
  source: string;
  buttonLabel?: string;
  becauseNote?: string;
}

export default function ToolkitForm({
  source,
  buttonLabel = "Yes, Send Me the 90-Day Toolkit",
  becauseNote = "Instant access — because you should be able to audit your workflow in under 15 minutes without reading a 200-page manual first.",
}: ToolkitFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const isToolkitFlow = source.includes("toolkit");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setMessage(data.error || "Please enter a valid email address.");
        return;
      }

      if (typeof window !== "undefined") {
        window.localStorage.setItem("skillshift_vault_unlocked", "true");
        window.localStorage.setItem("skillshift_subscriber_email", email.trim().toLowerCase());
        const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
        w.dataLayer = w.dataLayer || [];
        w.dataLayer.push({ event: "lead_capture", lead_source: source });
      }

      setStatus("success");
      setEmail("");

      if (isToolkitFlow) {
        setMessage("Access unlocked. Opening your 90-Day Orchestrator Vault...");
        router.push("/toolkit/vault");
      } else {
        setMessage("Received. Brandyn will follow up directly at your email.");
      }
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@company.com"
          className="flex-1 rounded-lg border border-white/15 bg-zinc-950 px-4 py-3.5 text-sm text-white placeholder-zinc-500 focus:border-red-500 focus:outline-none"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="rounded-lg bg-red-600 px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-white shadow-lg shadow-red-600/20 transition hover:bg-red-500 disabled:opacity-50"
        >
          {status === "loading" ? "Unlocking..." : buttonLabel}
        </button>
      </form>
      {becauseNote && status !== "success" && (
        <p className="mt-2.5 text-xs text-zinc-400">{becauseNote}</p>
      )}
      {status === "error" && (
        <p className="mt-3 font-mono text-xs text-red-400">{message}</p>
      )}
      {status === "success" && (
        <div className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-950/30 p-4 text-sm text-emerald-200">
          <p className="font-semibold">{message}</p>
          {isToolkitFlow && (
            <div className="mt-3">
              <Link
                href="/toolkit/vault"
                className="inline-block rounded-lg bg-emerald-600 px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-white hover:bg-emerald-500 transition"
              >
                Open Interactive Toolkit Vault &rarr;
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
