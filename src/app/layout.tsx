import type { Metadata } from "next";
import Link from "next/link";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";
import Navbar from "@/components/Navbar";
import BrandMark from "@/components/BrandMark";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://skillshift.work"),
  title: {
    default: "The Skill Shift: From Execution to Orchestration | Brandyn Ewanek",
    template: "%s | The Skill Shift",
  },
  description:
    "Stop competing with AI on execution. The 12-chapter playbook and 90-day interactive toolkit for commanding autonomous agentic workflows.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "https://skillshift.work",
    siteName: "The Skill Shift",
    title: "The Skill Shift: From Execution to Orchestration",
    description:
      "Not another ChatGPT prompt guide. The 12-chapter playbook and 90-day interactive toolkit for AI orchestration, governance, and career protection.",
    images: [
      {
        url: "/cover.png",
        width: 800,
        height: 1200,
        alt: "The Skill Shift: From Execution to Orchestration by Brandyn Ewanek",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Skill Shift: From Execution to Orchestration",
    description:
      "Stop competing with AI on execution. Command the agents that replace it.",
    images: ["/cover.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={jakarta.variable + " " + jetbrains.variable + " scroll-smooth"}>
      <body className="min-h-screen bg-zinc-950 font-sans text-zinc-100 antialiased selection:bg-red-600 selection:text-white">
        <GoogleTagManager gtmId="GTM-K6VR7PTX" />
        <Navbar />
        {children}
        <footer className="border-t border-white/10 bg-zinc-950 py-14">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-2.5">
                <BrandMark className="h-6 w-6 shrink-0" />
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-white">
                  THE SKILL SHIFT
                </span>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-400">
                <em>From Execution to Orchestration: A Playbook for the AI Era</em> by Brandyn Ewanek. Published by DataSimple.education.
              </p>
              <p className="mt-4 font-mono text-xs text-zinc-600">
                &copy; 2026 Brandyn Ewanek. All rights reserved. &middot;{" "}
                <Link href="/privacy" className="underline underline-offset-4 hover:text-zinc-300 transition">
                  Privacy Policy
                </Link>
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 md:col-span-7 sm:grid-cols-3">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-zinc-500">
                  Book
                </p>
                <ul className="mt-3 space-y-2.5 text-sm text-zinc-400">
                  <li><Link href="/playbook" className="hover:text-white transition">12-Chapter Playbook</Link></li>
                  <li><Link href="/playbook#excerpt" className="hover:text-white transition">Read Chapter 1</Link></li>
                  <li><a href="https://www.amazon.com/dp/B0H8Q9WCFS" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">Kindle Edition</a></li>
                  <li><a href="https://www.amazon.ca/dp/1065802803" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">Paperback (Canada)</a></li>
                </ul>
              </div>

              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-zinc-500">
                  Interactive
                </p>
                <ul className="mt-3 space-y-2.5 text-sm text-zinc-400">
                  <li><Link href="/calculator" className="hover:text-white transition">Leakage Calculator</Link></li>
                  <li><Link href="/toolkit" className="hover:text-white transition">Free 90-Day Toolkit</Link></li>
                  <li><Link href="/resumeconsultation" className="hover:text-white transition">AI Resume Audit</Link></li>
                </ul>
              </div>

              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-zinc-500">
                  Author
                </p>
                <ul className="mt-3 space-y-2.5 text-sm text-zinc-400">
                  <li><Link href="/about" className="hover:text-white transition">About Brandyn</Link></li>
                  <li><Link href="/about#speaking" className="hover:text-white transition">Executive Workshops</Link></li>
                  <li><a href="https://datasimple.education" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">DataSimple.education</a></li>
                  <li><a href="https://resonatecampaigns.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">Resonate Campaigns</a></li>
                </ul>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
