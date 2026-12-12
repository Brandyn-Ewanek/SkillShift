import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Skill Shift: From Execution to Orchestration | Brandyn Ewanek",
  description:
    "A Playbook for the AI Era. Stop acting like a Biological API and step into the control room.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-zinc-950 text-zinc-100 antialiased selection:bg-red-600 selection:text-white">
        <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
            <Link href="/" className="flex items-center gap-3 font-mono text-sm font-bold tracking-widest uppercase">
              <span className="inline-block h-3 w-3 bg-red-600" />
              <span>SKILL SHIFT</span>
            </Link>
            <nav className="hidden items-center gap-6 text-sm text-zinc-300 md:flex">
              <Link href="/#calculator" className="hover:text-white transition">
                Leakage Calculator
              </Link>
              <Link href="/toolkit" className="hover:text-white transition">
                Free Toolkit
              </Link>
              <Link href="/resumeconsultation" className="hover:text-white transition">
                AI Resume Audit
              </Link>
              <a
                href="https://www.amazon.com/dp/B0H8Q9WCFS"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-red-600 px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-white hover:bg-red-500 transition"
              >
                Get the Book
              </a>
            </nav>
          </div>
        </header>
        {children}
        <footer className="border-t border-zinc-800 bg-zinc-950 py-10 text-sm text-zinc-500">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
            <p className="font-mono text-xs">
              &copy; 2026 Brandyn Ewanek &middot; Published by DataSimple.education
            </p>
            <div className="flex gap-6 font-mono text-xs">
              <Link href="/toolkit" className="hover:text-zinc-200 transition">
                /toolkit
              </Link>
              <Link href="/resumeconsultation" className="hover:text-zinc-200 transition">
                /resumeconsultation
              </Link>
              <a
                href="https://www.amazon.com/dp/B0H8Q9WCFS"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-zinc-200 transition"
              >
                Amazon
              </a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
