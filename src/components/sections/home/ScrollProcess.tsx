"use client";

import Link from "next/link";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowRight, Flag, MapPin, Truck } from "lucide-react";
import { useRef, useState } from "react";
import { Container, Eyebrow, SectionHeading, buttonClasses } from "@/components/ui/primitives";
import { processSteps } from "@/lib/content";
import { cn } from "@/lib/utils";

const heading = (
  <>
    Your Cargo, <span className="text-orange">Simplified.</span>
  </>
);
const sub = "Four clear steps from enquiry to proof of delivery — no guesswork, no chasing.";

/* --------------------------------------------------------------------------
   Desktop: pinned horizontal "journey". The section is 320vh tall; its inner
   stage sticks to the viewport while scroll progress slides the road sideways.
   -------------------------------------------------------------------------- */
function Journey() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 110, damping: 26, mass: 0.35 });
  const x = useTransform(p, [0, 1], ["0vw", "-114vw"]);
  const bar = useTransform(p, [0, 1], ["0%", "100%"]);
  const wheel = useTransform(p, [0, 1], [0, 1440]);
  const drift = useTransform(p, [0, 1], ["6vw", "-46vw"]); // slower than the road → depth
  const [step, setStep] = useState(0);
  useMotionValueEvent(p, "change", (v) => setStep(Math.min(3, Math.max(0, Math.floor((v - 0.08) / 0.22)))));

  return (
    <section ref={ref} aria-labelledby="journey-h" className="relative hidden h-[320vh] bg-surface lg:block lg:motion-reduce:hidden">
      <div className="sticky top-0 flex h-dvh flex-col overflow-hidden">
        <div aria-hidden className="bg-grid absolute inset-0 opacity-70" />
        <motion.p
          aria-hidden
          style={{ x: drift }}
          className="text-outline-navy pointer-events-none absolute top-[17vh] select-none whitespace-nowrap font-display text-[12vw] font-extrabold uppercase leading-none tracking-[-0.04em]"
        >
          Enquiry → Pickup → Delivery
        </motion.p>

        {/* HUD: counter + progress */}
        <div className="relative z-10 mx-auto mt-28 flex w-full max-w-7xl items-center justify-between px-8">
          <Eyebrow>Our Process</Eyebrow>
          <div className="flex items-center gap-4">
            <p className="font-display text-sm font-extrabold tabular-nums text-navy">
              <span className="text-orange">0{step + 1}</span> / 04
            </p>
            <div className="h-1 w-48 overflow-hidden rounded-full bg-navy/10">
              <motion.div style={{ width: bar }} className="h-full rounded-full bg-orange" />
            </div>
          </div>
        </div>

        {/* Sliding track */}
        <motion.div style={{ x }} className="relative flex w-max flex-1 items-center">
          {/* Intro panel */}
          <div className="flex w-[44vw] shrink-0 flex-col justify-center pl-[max(2rem,calc((100vw-80rem)/2+2rem))] pr-16">
            <h2 id="journey-h" className="font-display text-6xl font-extrabold leading-[1.02] tracking-[-0.03em] text-navy xl:text-7xl">
              {heading}
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">{sub}</p>
            <p className="mt-10 flex items-center gap-3 font-display text-sm font-bold text-navy/60">
              <span className="road-dashes w-14" /> Scroll to drive
            </p>
          </div>

          {/* Stations */}
          {processSteps.map(({ icon: Icon, title, text }, i) => (
            <div key={title} className="relative flex w-[34vw] shrink-0 flex-col justify-end self-stretch pb-[22vh]">
              <article
                className={cn(
                  "relative mx-6 rounded-[1.5rem] border p-8 transition-all duration-500",
                  i <= step ? "border-transparent bg-white shadow-lift" : "border-line bg-white/60",
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "pointer-events-none absolute -top-14 right-4 font-display text-[7.5rem] font-extrabold leading-none transition-colors duration-500",
                    i <= step ? "text-orange" : "text-outline-navy",
                  )}
                >
                  0{i + 1}
                </span>
                <span
                  className={cn(
                    "grid size-14 place-items-center rounded-2xl transition-colors duration-500",
                    i <= step ? "bg-navy text-orange" : "bg-mint text-navy",
                  )}
                >
                  <Icon aria-hidden className="size-7" strokeWidth={1.8} />
                </span>
                <h3 className="mt-6 font-display text-2xl font-extrabold text-navy">{title}</h3>
                <p className="mt-2 text-[1.05rem] leading-relaxed text-muted">{text}</p>
              </article>
              {/* Pin dropping to the road */}
              <div aria-hidden className="absolute bottom-[calc(22vh-4.5rem)] left-1/2 flex -translate-x-1/2 flex-col items-center">
                <span className="h-10 border-l-2 border-dashed border-navy/25" />
                <span
                  className={cn(
                    "grid size-9 place-items-center rounded-full ring-4 ring-surface transition-colors duration-500",
                    i <= step ? "bg-orange text-white" : "bg-white text-navy",
                  )}
                >
                  {i === processSteps.length - 1 ? <Flag className="size-4" /> : <MapPin className="size-4" />}
                </span>
              </div>
            </div>
          ))}

          {/* Finish panel */}
          <div className="flex w-[34vw] shrink-0 flex-col items-start justify-center pl-10">
            <p className="font-display text-4xl font-extrabold leading-tight text-navy">
              Delivered. <span className="text-orange">Next stop?</span>
            </p>
            <Link href="/pricing#quote" className={buttonClasses("primary", "lg", "mt-7")}>
              Start Your Shipment
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Road running under the whole track */}
          <div aria-hidden className="absolute bottom-[calc(22vh-7.5rem)] left-0 right-0 h-12 bg-navy">
            <div className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 [background-image:repeating-linear-gradient(to_right,rgb(255_255_255/0.55)_0_22px,transparent_22px_44px)]" />
            <div className="absolute inset-x-0 top-0 h-1 bg-orange/80" />
          </div>
        </motion.div>

        {/* Truck stays put while the road moves beneath it */}
        <div aria-hidden className="pointer-events-none absolute bottom-[calc(22vh-6.6rem)] left-[14vw] z-10">
          <motion.div
            animate={{ y: [0, -2, 0] }}
            transition={{ duration: 0.5, repeat: Infinity, ease: "easeInOut" }}
            className="relative"
          >
            <span className="absolute -left-10 top-1/2 h-1 w-10 -translate-y-1/2 rounded-full bg-gradient-to-l from-white/70 to-transparent" />
            <span className="grid h-14 w-20 place-items-center rounded-xl bg-orange text-white shadow-[0_14px_30px_-8px_rgb(255_105_0/0.9)]">
              <Truck className="size-8" />
            </span>
            <motion.span style={{ rotate: wheel }} className="absolute -bottom-1.5 left-3 size-3 rounded-full border-2 border-navy bg-white" />
            <motion.span style={{ rotate: wheel }} className="absolute -bottom-1.5 right-3 size-3 rounded-full border-2 border-navy bg-white" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   Mobile / tablet / reduced motion: vertical cards.
   -------------------------------------------------------------------------- */
function StepCards({ className }: { className?: string }) {
  return (
    <section className={cn("relative overflow-hidden bg-surface py-20 sm:py-24", className)}>
      <div aria-hidden className="bg-grid absolute inset-0 opacity-70" />
      <Container className="relative">
        <SectionHeading align="center" eyebrow="Our Process" title={heading} description={sub} />
        <ol className="relative mt-14 grid gap-5 sm:grid-cols-2">
          {processSteps.map(({ icon: Icon, title, text }, i) => (
            <motion.li
              key={title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -60px 0px" }}
              transition={{ duration: 0.6, delay: (i % 2) * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden rounded-[1.25rem] border border-line bg-white p-7"
            >
              <span aria-hidden className="text-outline-navy pointer-events-none absolute -right-2 -top-5 font-display text-[6.5rem] font-extrabold leading-none">
                0{i + 1}
              </span>
              <span className="relative inline-flex rounded-full bg-orange-50 px-2.5 py-1 font-display text-[0.7rem] font-extrabold uppercase tracking-[0.14em] text-orange-600">
                Step {i + 1}
              </span>
              <span className="relative mt-6 grid size-13 place-items-center rounded-xl bg-navy text-orange">
                <Icon aria-hidden className="size-6" strokeWidth={1.8} />
              </span>
              <h3 className="relative mt-5 font-display text-lg font-bold text-navy">{title}</h3>
              <p className="relative mt-2 leading-relaxed text-muted">{text}</p>
            </motion.li>
          ))}
        </ol>
        <div className="mt-12 flex justify-center">
          <Link href="/pricing#quote" className={buttonClasses("navy", "lg")}>
            Start Your Shipment Today
            <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </Container>
    </section>
  );
}

/** Layout is switched with CSS (not JS) so server and client markup always match. */
export function ScrollProcess() {
  return (
    <>
      <Journey />
      <StepCards className="lg:hidden lg:motion-reduce:block" />
    </>
  );
}
