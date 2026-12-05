import { Truck } from "lucide-react";
import { tickerItems, tickerItemsAlt } from "@/lib/home";
import { cn } from "@/lib/utils";

function Track({ items, reverse, tone }: { items: string[]; reverse?: boolean; tone: "orange" | "navy" }) {
  // Content is duplicated so the -50% translate loops seamlessly.
  const loop = [...items, ...items, ...items, ...items];
  return (
    <div
      className={cn(
        "flex w-max py-4",
        reverse ? "animate-marquee-reverse" : "animate-marquee",
        "marquee-track motion-reduce:animate-none",
      )}
    >
      {loop.map((t, i) => (
        <span
          key={i}
          className={cn(
            "flex items-center gap-6 pr-6 font-display text-sm font-extrabold uppercase tracking-[0.14em] sm:text-base",
            tone === "orange" ? "text-white" : "text-white/80",
          )}
        >
          {t}
          <Truck aria-hidden className={cn("size-4", tone === "orange" ? "text-navy-900" : "text-orange")} />
        </span>
      ))}
    </div>
  );
}

/** Two crossing ribbons scrolling in opposite directions. */
export function Ribbons() {
  return (
    <section aria-label="Our services at a glance" className="relative z-10 -mt-14 overflow-hidden py-8">
      <p className="sr-only">{tickerItems.join(", ")}</p>
      <div aria-hidden className="relative">
        <div className="absolute inset-x-[-5%] top-1/2 -translate-y-1/2 rotate-[1.6deg] bg-navy shadow-xl">
          <Track items={tickerItemsAlt} reverse tone="navy" />
        </div>
        <div className="relative mx-[-5%] -rotate-[1.6deg] bg-orange shadow-[0_18px_40px_-18px_rgb(255_105_0/0.7)]">
          <Track items={tickerItems} tone="orange" />
        </div>
      </div>
    </section>
  );
}
