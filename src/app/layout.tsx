import type { Metadata } from "next";
import Link from "next/link";
import { Plus_Jakarta_Sans, Newsreader, JetBrains_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  style: ["normal", "italic"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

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
    <html
      lang="en"
      className={
        jakarta.variable + " " + newsreader.variable + " " + jetbrains.variable + " scroll-smooth"
      }
    >
      <body className="min-h-screen bg-[#faf9f6] font-sans text-[#111113] antialiased selection:bg-[#c81e1e] selection:text-white">
        <Navbar />
        {children}
        <footer className="border-t border-stone-200 bg-white py-14">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-2.5">
                <span className="inline-block h-3 w-3 bg-[#c81e1e]" />
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#111113]">
                  THE SKILL SHIFT
                </span>
              </div>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-stone-600">
                <em>From Execution to Orchestration: A Playbook for the AI Era</em> by Brandyn Ewanek. Published by DataSimple.education, Vaughan, Ontario.
              </p>
              <p className="mt-4 font-mono text-xs text-stone-400">
                &copy; 2026 Brandyn Ewanek. All rights reserved.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 md:col-span-7 sm:grid-cols-3">
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-stone-400">
                  The Book
                </p>
                <ul className="mt-3 space-y-2.5 text-sm text-stone-600">
                  <li>
                    <Link href="/playbook" className="hover:text-[#111113]">
                      12-Chapter Playbook
                    </Link>
                  </li>
                  <li>
                    <Link href="/playbook#excerpt" className="hover:text-[#111113]">
                      Read Chapter 1
                    </Link>
                  </li>
                  <li>
                    <a
                      href="https://www.amazon.com/dp/B0H8Q9WCFS"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#111113]"
                    >
                      Kindle Edition
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.amazon.ca/dp/1065802803"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#111113]"
                    >
                      Paperback (Canada)
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-stone-400">
                  Tools
                </p>
                <ul className="mt-3 space-y-2.5 text-sm text-stone-600">
                  <li>
                    <Link href="/toolkit" className="hover:text-[#111113]">
                      Free 90-Day Toolkit
                    </Link>
                  </li>
                  <li>
                    <Link href="/resumeconsultation" className="hover:text-[#111113]">
                      AI Resume Audit
                    </Link>
                  </li>
                  <li>
                    <Link href="/#calculator" className="hover:text-[#111113]">
                      Leakage Calculator
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-stone-400">
                  Connect
                </p>
                <ul className="mt-3 space-y-2.5 text-sm text-stone-600">
                  <li>
                    <Link href="/about" className="hover:text-[#111113]">
                      About Brandyn
                    </Link>
                  </li>
                  <li>
                    <Link href="/about#speaking" className="hover:text-[#111113]">
                      Corporate Workshops
                    </Link>
                  </li>
                  <li>
                    <a
                      href="https://datasimple.education"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#111113]"
                    >
                      DataSimple.education
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
