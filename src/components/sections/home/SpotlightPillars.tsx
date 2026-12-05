"use client";

import { motion } from "motion/react";
import type { MouseEvent } from "react";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { pillars } from "@/lib/home";

/** Sets CSS vars so a radial "spotlight" follows the cursor across the grid. */
function track(e: MouseEvent<HTMLElement>) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - r.left}px`);
  el.style.setProperty("--my", `${e.clientY - r.top}px`);
}

export function SpotlightPillars() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-900 py-20 text-white sm:py-24 lg:py-28">
      <div aria-hidden className="bg-grid-dark absolute inset-0 -z-10" />
      <div aria-hidden className="absolute left-1/2 top-0 -z-10 h-72 w-[60rem] -translate-x-1/2 rounded-full bg-orange/10 blur-3xl" />
      <Container>
        <SectionHeading
          align="center"
          light
          eyebrow="Reasons to Choose Us"
          title={
            <>
              Why We <span className="text-orange">Stand Apart.</span>
            </>
          }
          description="Six pillars behind every consignment we move."
        />

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pillars.map(({ icon: Icon, title, text }, i) => (
            <motion.li
              key={title}
              onMouseMove={track}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -60px 0px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden rounded-[1.25rem] bg-white/[0.04] p-px [--mx:50%] [--my:0%]"
            >
              {/* Spotlight border */}
              <span
                aria-hidden
                className="absolute inset-0 rounded-[1.25rem] opacity-40 transition-opacity duration-300 group-hover:opacity-100 [background:radial-gradient(320px_circle_at_var(--mx)_var(--my),rgb(255_105_0/0.85),transparent_45%),linear-gradient(rgb(255_255_255/0.1),rgb(255_255_255/0.06))]"
              />
              <div className="relative h-full rounded-[calc(1.25rem-1px)] bg-navy-900/95 p-7">
                {/* Spotlight fill */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100 [background:radial-gradient(260px_circle_at_var(--mx)_var(--my),rgb(255_105_0/0.12),transparent_60%)]"
                />
                <div className="relative flex items-start gap-5">
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-white/[0.06] text-orange ring-1 ring-inset ring-white/10 transition-colors group-hover:bg-orange group-hover:text-white">
                    <Icon aria-hidden className="size-6" strokeWidth={1.8} />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">{title}</h3>
                    <p className="mt-2 leading-relaxed text-white/60">{text}</p>
                  </div>
                </div>
              </div>
            </motion.li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
