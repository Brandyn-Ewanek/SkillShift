"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/playbook", label: "Playbook" },
  { href: "/calculator", label: "Calculator" },
  { href: "/toolkit", label: "Toolkit" },
  { href: "/resumeconsultation", label: "Resume Audit" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-zinc-950/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="group flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-gradient-to-br from-red-600 to-red-700 font-mono text-xs font-bold text-white shadow-lg shadow-red-600/25">
            SS
          </span>
          <div className="leading-tight">
            <span className="block text-sm font-bold tracking-tight text-white">
              THE SKILL SHIFT
            </span>
            <span className="block font-mono text-[10px] uppercase tracking-widest text-zinc-500">
              Execution &rarr; Orchestration
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={
                  "text-sm font-medium transition " +
                  (active ? "text-white" : "text-zinc-400 hover:text-white")
                }
              >
                {item.label}
              </Link>
            );
          })}
          <a
            href="https://www.amazon.com/dp/B0H8Q9WCFS"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-red-600 px-4 py-2 text-xs font-semibold tracking-wide text-white shadow-lg shadow-red-600/20 transition hover:bg-red-500"
          >
            Get the Book
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
          className="rounded-md border border-white/15 px-3 py-1.5 font-mono text-xs uppercase text-zinc-200 md:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-zinc-950 px-6 py-5 md:hidden">
          <div className="flex flex-col gap-4">
            {LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-zinc-200"
              >
                {item.label}
              </Link>
            ))}
            <a
              href="https://www.amazon.com/dp/B0H8Q9WCFS"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 rounded-lg bg-red-600 px-4 py-3 text-center text-xs font-semibold uppercase tracking-wider text-white"
            >
              Get the Book on Amazon
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
