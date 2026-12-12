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
    <header className="sticky top-0 z-50 border-b border-stone-200/90 bg-[#faf9f6]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="group flex items-center gap-3">
          <span className="flex h-7 w-7 items-center justify-center bg-[#c81e1e] font-mono text-xs font-bold text-white transition group-hover:bg-[#111113]">
            SS
          </span>
          <div className="leading-none">
            <span className="block font-sans text-sm font-extrabold tracking-tight text-[#111113]">
              THE SKILL SHIFT
            </span>
            <span className="block font-mono text-[10px] uppercase tracking-widest text-stone-500">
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
                  (active
                    ? "text-[#c81e1e]"
                    : "text-stone-600 hover:text-[#111113]")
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
            className="bg-[#111113] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#c81e1e]"
          >
            Get the Book
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
          className="border border-stone-300 px-3 py-1.5 font-mono text-xs uppercase text-[#111113] md:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <div className="border-t border-stone-200 bg-[#faf9f6] px-6 py-5 md:hidden">
          <div className="flex flex-col gap-4">
            {LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-sm font-semibold text-stone-800"
              >
                {item.label}
              </Link>
            ))}
            <a
              href="https://www.amazon.com/dp/B0H8Q9WCFS"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 bg-[#c81e1e] px-5 py-3 text-center font-mono text-xs font-semibold uppercase tracking-wider text-white"
            >
              Get the Book on Amazon
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
