import LeakageCalculator from "@/components/LeakageCalculator";

export default function CalculatorPage() {
  return (
    <main>
      <section className="mx-auto max-w-6xl px-6 pt-16 pb-6">
        <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#c81e1e]">
          skillshift.work/calculator
        </p>
        <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-[#111113] sm:text-5xl">
          The Cognitive Leakage Calculator
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-stone-600">
          Based on Chapter 8&apos;s <em>Ctrl+C Audit</em>. Measure the real dollar cost of acting as a Biological API and see how much bandwidth you can reallocate to high-stakes strategy.
        </p>
      </section>
      <LeakageCalculator />
    </main>
  );
}
