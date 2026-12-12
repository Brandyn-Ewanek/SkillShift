import LeakageCalculator from "@/components/LeakageCalculator";

export default function CalculatorPage() {
  return (
    <main className="py-12">
      <section className="mx-auto max-w-6xl px-6 pt-8 pb-4">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-red-400">
          skillshift.work/calculator
        </p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
          Cognitive Leakage Calculator
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-400">
          Based on Chapter 8&apos;s <em>Ctrl+C Audit</em>. Measure the real dollar cost of acting as a Biological API and see how much bandwidth you can reallocate to high-stakes strategy.
        </p>
      </section>
      <LeakageCalculator />
    </main>
  );
}
