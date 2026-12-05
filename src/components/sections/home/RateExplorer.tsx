"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Info, Truck } from "lucide-react";
import { useId, useState } from "react";
import { Container, SectionHeading, buttonClasses } from "@/components/ui/primitives";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Interactive rate card: choose a distance band, vehicle cards update.
 * Values come from siteConfig.rateCard; null cells show "Quote on request".
 */
export function RateExplorer() {
  const { vehicles, bands } = siteConfig.rateCard;
  const [active, setActive] = useState(1);
  const tabsId = useId();
  const band = bands[active];
  const hasRates = bands.some((b) => Object.values(b.rates).some(Boolean));

  return (
    <section className="relative overflow-hidden bg-surface py-20 sm:py-24 lg:py-28">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Transparent Pricing"
          title={
            <>
              Estimated <span className="text-orange">Freight Charges.</span>
            </>
          }
          description="Cost depends on distance, vehicle and cargo. Pick a distance to compare vehicle options — then get an exact quote for your load."
        />

        {/* Distance selector */}
        <div className="mt-12 flex justify-center">
          <div
            role="tablist"
            aria-label="Distance band"
            className="flex max-w-full gap-1 overflow-x-auto rounded-2xl border border-line bg-white p-1.5 shadow-card"
          >
            {bands.map((b, i) => {
              const selected = i === active;
              return (
                <button
                  key={b.label}
                  role="tab"
                  type="button"
                  id={`${tabsId}-tab-${i}`}
                  aria-selected={selected}
                  aria-controls={`${tabsId}-panel`}
                  onClick={() => setActive(i)}
                  className={cn(
                    "relative shrink-0 rounded-xl px-4 py-2.5 font-display text-sm font-bold transition-colors sm:px-5",
                    selected ? "text-white" : "text-navy hover:text-orange-600",
                  )}
                >
                  {selected && (
                    <motion.span
                      layoutId={`${tabsId}-pill`}
                      className="absolute inset-0 rounded-xl bg-navy"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative">{b.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Vehicle cards */}
        <div
          id={`${tabsId}-panel`}
          role="tabpanel"
          aria-labelledby={`${tabsId}-tab-${active}`}
          className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {vehicles.map((v, i) => {
            const rate = band.rates[v.key];
            const featured = i === 2;
            return (
              <div
                key={v.key}
                className={cn(
                  "group relative flex flex-col overflow-hidden rounded-[1.25rem] border p-6 transition-all duration-300 hover:-translate-y-1",
                  featured ? "border-navy bg-navy text-white shadow-lift" : "border-line bg-white hover:shadow-lift",
                )}
              >
                {featured && (
                  <span className="absolute right-4 top-4 rounded-full bg-orange px-2.5 py-1 font-display text-[0.62rem] font-extrabold uppercase tracking-[0.14em] text-white">
                    Most requested
                  </span>
                )}
                {/* Truck silhouette scaled by vehicle class */}
                <div className="flex h-16 items-end">
                  <Truck
                    aria-hidden
                    strokeWidth={1.4}
                    style={{ width: `${v.scale * 64}px`, height: `${v.scale * 64}px` }}
                    className={cn("transition-transform duration-500 group-hover:translate-x-2", featured ? "text-orange" : "text-navy")}
                  />
                </div>
                <div className={cn("mt-3 h-px w-full", featured ? "bg-white/15" : "bg-line")} />
                <h3 className={cn("mt-4 font-display text-lg font-extrabold", featured ? "text-white" : "text-navy")}>{v.name}</h3>
                <p className={cn("text-sm", featured ? "text-white/60" : "text-muted")}>
                  {v.spec} · {v.capacity}
                </p>

                <div className="mt-5 min-h-16">
                  <p className={cn("text-[0.68rem] font-semibold uppercase tracking-[0.14em]", featured ? "text-white/50" : "text-muted")}>
                    {band.label}
                  </p>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.p
                      key={`${active}-${v.key}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className={cn(
                        "mt-1 font-display font-extrabold",
                        rate ? "text-2xl" : "text-lg",
                        featured ? "text-orange" : rate ? "text-navy" : "text-orange-600",
                      )}
                    >
                      {rate ?? "Quote on request"}
                    </motion.p>
                  </AnimatePresence>
                </div>

                <p className={cn("mt-3 flex-1 text-sm", featured ? "text-white/70" : "text-ink/70")}>
                  <span className="font-semibold">Ideal for:</span> {v.idealFor}
                </p>
                <Link
                  href="/pricing#quote"
                  className={cn(
                    "mt-5 inline-flex items-center gap-1.5 font-display text-sm font-bold",
                    featured ? "text-white" : "text-navy hover:text-orange-600",
                  )}
                >
                  Get exact price <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            );
          })}
        </div>

        <p className="mt-5 text-center text-xs text-muted">
          {hasRates
            ? "* Indicative ranges only. GST, tolls, loading/unloading and special handling may apply additionally."
            : "* Vehicle capacities are approximate. Rates depend on route, cargo and timelines — request a quote for an exact price."}
        </p>

        <div className="mx-auto mt-8 flex max-w-4xl flex-col items-start justify-between gap-4 rounded-[1.25rem] border border-orange/20 bg-orange-50 p-5 sm:flex-row sm:items-center sm:px-7">
          <p className="flex items-start gap-3 text-[0.95rem] text-navy">
            <Info aria-hidden className="mt-0.5 size-5 shrink-0 text-orange" />
            Want an exact price? Share your route and cargo details for a clear, no-hidden-charges quotation.
          </p>
          <Link href="/pricing#quote" className={buttonClasses("primary", "md", "shrink-0")}>
            Get Exact Quote <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
