"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Check, Phone } from "lucide-react";
import { useRef } from "react";
import { Magnetic } from "@/components/motion/Magnetic";
import { WhatsappIcon } from "@/components/ui/BrandIcons";
import { buttonClasses } from "@/components/ui/primitives";
import { siteConfig, whatsappHref } from "@/lib/site";

const checks = ["Free Quote", "No Obligation", "Quick Callback", "Right Vehicle Advice"];

export function ParallaxCTA() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.18, 1.08, 1.18]);
  // Card → full-bleed reveal as the section scrolls into view
  const clipPath = useTransform(
    scrollYProgress,
    [0.05, 0.42],
    ["inset(9% 7% 9% 7% round 40px)", "inset(0% 0% 0% 0% round 0px)"],
  );

  return (
    <section ref={ref} className="relative bg-white">
      <motion.div style={{ clipPath }} className="relative isolate overflow-hidden bg-navy-900 py-28 text-white sm:py-36">
      <motion.div style={{ y, scale }} className="absolute inset-0 -z-20">
        <Image src="/images/truck-sunset-side.jpg" alt="" fill sizes="100vw" className="object-cover" />
      </motion.div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-navy-900/80" />
      <div aria-hidden className="bg-hatch absolute inset-0 -z-10" />
      <div aria-hidden className="road-dashes absolute inset-x-0 top-0" />
      <div aria-hidden className="road-dashes absolute inset-x-0 bottom-0" />

      <div className="mx-auto max-w-4xl px-5 text-center sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="inline-flex items-center gap-2 rounded-full border border-orange/40 bg-orange/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-orange">
            <Phone aria-hidden className="size-3.5" /> Free Consultation
          </p>
          <h2 className="mt-7 font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-[-0.03em] text-white sm:text-7xl">
            Ready to Move <span className="block text-orange">Your Cargo?</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-white/70">
            Let&apos;s find the right transportation solution for your business. Share your route — we&apos;ll handle the rest.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Magnetic>
              <Link href="/pricing#quote" className={buttonClasses("primary", "lg")}>
                Request a Free Quote
                <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Magnetic>
            <a
              href={siteConfig.contact.phoneHref}
              className="flex h-13 items-center gap-3 rounded-[var(--radius-control)] border border-white/20 bg-white/5 pl-2 pr-5 backdrop-blur transition-colors hover:border-white/50"
            >
              <span className="grid size-9 place-items-center rounded-lg bg-white/10 text-orange">
                <Phone aria-hidden className="size-4" />
              </span>
              <span className="text-left leading-tight">
                <span className="block text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-white/50">Call now</span>
                <span className="block font-display text-sm font-bold">{siteConfig.contact.phoneDisplay}</span>
              </span>
            </a>
            <a
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-13 items-center gap-2 rounded-[var(--radius-control)] border border-white/20 bg-white/5 px-5 font-display text-sm font-bold backdrop-blur transition-colors hover:bg-[#25D366]"
            >
              <WhatsappIcon className="size-5" /> WhatsApp
            </a>
          </div>

          <ul className="mt-9 flex flex-wrap justify-center gap-x-6 gap-y-2">
            {checks.map((c) => (
              <li key={c} className="flex items-center gap-2 text-sm font-medium text-white/80">
                <Check aria-hidden className="size-4 text-orange" strokeWidth={3} /> {c}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
      </motion.div>
    </section>
  );
}
