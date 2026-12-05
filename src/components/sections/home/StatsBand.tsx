import { CountUp } from "@/components/motion/CountUp";
import { Container } from "@/components/ui/primitives";
import { siteConfig } from "@/lib/site";

export function StatsBand() {
  return (
    <section aria-label="Shree Karni Cargo in numbers" className="relative isolate overflow-hidden bg-navy py-16 text-white sm:py-20">
      <div aria-hidden className="bg-hatch absolute inset-0 -z-10" />
      <div aria-hidden className="absolute -left-32 top-1/2 -z-10 size-96 -translate-y-1/2 rounded-full bg-orange/15 blur-3xl" />
      <div aria-hidden className="road-dashes absolute inset-x-0 top-0" />
      <Container>
        <dl className="grid grid-cols-2 gap-y-12 lg:grid-cols-4">
          {siteConfig.stats.map((s, i) => (
            <div
              key={s.label}
              className={`relative flex flex-col items-center px-4 text-center ${i > 0 ? "lg:border-l lg:border-white/10" : ""} ${i % 2 === 1 ? "max-lg:border-l max-lg:border-white/10" : ""}`}
            >
              <dt className="order-2 mt-3 flex flex-col">
                <span className="font-display text-sm font-extrabold uppercase tracking-[0.14em] text-white">{s.label}</span>
                <span className="mt-1 text-sm text-white/50">{s.note}</span>
              </dt>
              <dd className="order-1 font-display text-5xl font-extrabold tracking-[-0.03em] text-orange sm:text-6xl lg:text-7xl">
                <CountUp to={s.value} />
                <span className="text-white">{s.suffix}</span>
              </dd>
            </div>
          ))}
        </dl>
        {siteConfig.statsArePlaceholders && (
          <p className="mt-10 text-center text-xs text-white/35">Placeholder figures — to be updated with verified company data.</p>
        )}
      </Container>
    </section>
  );
}
