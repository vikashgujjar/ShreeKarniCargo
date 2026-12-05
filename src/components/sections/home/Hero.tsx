"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { ArrowRight, Check, Phone } from "lucide-react";
import { useEffect, useState, type MouseEvent } from "react";
import { FreightTicket } from "@/components/forms/FreightTicket";
import { Magnetic } from "@/components/motion/Magnetic";
import { WhatsappIcon } from "@/components/ui/BrandIcons";
import { buttonClasses } from "@/components/ui/primitives";
import { siteConfig, whatsappHref } from "@/lib/site";
import heroImage from "../../../../public/images/truck-highway.jpg";

const ease = [0.22, 1, 0.36, 1] as const;
const up = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.85, ease, delay },
});

const trust = ["FTL & PTL Loads", "Door-to-Door Delivery", "Transparent Quotes", "Commercial & Industrial"];

const words = ["Business", "Industry", "Retail", "Commerce"];

/** Cycles through `words` with a vertical flip; reserves the widest word's space. */
function RotatingWord() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((v) => (v + 1) % words.length), 2400);
    return () => clearInterval(t);
  }, [reduce]);
  return (
    <span className="relative inline-grid overflow-hidden align-bottom">
      {/* Invisible copies reserve the width of the longest word */}
      {words.map((w) => (
        <span key={w} className="invisible col-start-1 row-start-1">
          {w}
        </span>
      ))}
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={words[i]}
          initial={{ y: "100%", rotateX: -70, opacity: 0 }}
          animate={{ y: "0%", rotateX: 0, opacity: 1 }}
          exit={{ y: "-100%", rotateX: 70, opacity: 0 }}
          transition={{ duration: 0.7, ease }}
          className="col-start-1 row-start-1 bg-gradient-to-r from-white via-white to-white/60 bg-clip-text text-transparent [transform-origin:50%_50%_-0.4em]"
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function Hero() {
  const reduce = useReducedMotion();
  // Cursor spotlight
  const onSpot = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--sx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--sy", `${e.clientY - r.top}px`);
  };
  // 3D tilt for the ticket (paused while the visitor is typing in it)
  const tx = useMotionValue(0);
  const ty = useMotionValue(0);
  const rotateY = useSpring(useTransform(tx, [-0.5, 0.5], [7, -7]), { stiffness: 150, damping: 18 });
  const rotateX = useSpring(useTransform(ty, [-0.5, 0.5], [-6, 6]), { stiffness: 150, damping: 18 });
  const onTilt = (e: MouseEvent<HTMLDivElement>) => {
    if (reduce || e.currentTarget.contains(document.activeElement)) return;
    const r = e.currentTarget.getBoundingClientRect();
    tx.set((e.clientX - r.left) / r.width - 0.5);
    ty.set((e.clientY - r.top) / r.height - 0.5);
  };
  const resetTilt = () => {
    tx.set(0);
    ty.set(0);
  };

  return (
    <section
      onMouseMove={onSpot}
      className="group/hero relative isolate overflow-hidden bg-navy-900 text-white [--sx:70%] [--sy:30%]"
    >
      {/* Cursor-following spotlight */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-60 transition-opacity duration-500 group-hover/hero:opacity-100 [background:radial-gradient(600px_circle_at_var(--sx)_var(--sy),rgb(255_105_0/0.16),transparent_60%)]"
      />
      {/* Photo, duotoned into the brand navy */}
      <Image
        src={heroImage}
        alt=""
        fill
        preload
        placeholder="blur"
        sizes="100vw"
        className="-z-30 object-cover object-[70%_center] opacity-60 mix-blend-luminosity"
      />
      <div aria-hidden className="absolute inset-0 -z-20 bg-gradient-to-r from-navy-900 via-navy-900/90 to-navy-900/50" />
      <div aria-hidden className="absolute inset-0 -z-20 bg-gradient-to-t from-navy-900 via-transparent to-transparent" />
      <div aria-hidden className="bg-grid-dark absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_30%_40%,black,transparent_70%)]" />

      {/* Logo-inspired dashed route */}
      <svg aria-hidden viewBox="0 0 1440 800" preserveAspectRatio="none" className="absolute inset-0 -z-10 size-full">
        <path
          d="M-40 700 C 380 520, 760 640, 1100 360 S 1500 120, 1520 80"
          fill="none"
          stroke="#FF6900"
          strokeOpacity="0.5"
          strokeWidth="2"
          strokeDasharray="14 12"
          className="animate-dash"
        />
      </svg>

      {/* Giant outlined watermark */}
      <p
        aria-hidden
        className="text-outline-white pointer-events-none absolute -bottom-[0.2em] left-1/2 -z-10 -translate-x-1/2 select-none whitespace-nowrap font-display text-[22vw] font-extrabold leading-none tracking-[-0.04em]"
      >
        CARGO
      </p>

      <div className="mx-auto grid w-full max-w-7xl gap-14 px-5 pb-24 pt-14 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:pb-32 lg:pt-20">
        {/* -------------------------------------------------------------- Copy */}
        <div className="flex flex-col justify-center lg:col-span-7">
          <motion.p
            {...up(0)}
            className="inline-flex w-fit items-center gap-2.5 rounded-full border border-orange/40 bg-orange/10 py-1.5 pl-2.5 pr-4 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-orange sm:text-xs"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-orange opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-orange" />
            </span>
            Transport · Logistics · Supply Chain
          </motion.p>

          <h1 className="mt-7 font-display font-extrabold uppercase leading-[0.92] tracking-[-0.035em] [perspective:600px]">
            <span className="sr-only">We Move Business Forward.</span>
            <motion.span aria-hidden {...up(0.08)} className="block text-[2.9rem] text-white sm:text-7xl lg:text-[5.2rem]">
              We Move
            </motion.span>
            <motion.span aria-hidden {...up(0.16)} className="block text-[2.9rem] text-white sm:text-7xl lg:text-[5.2rem]">
              <RotatingWord />
            </motion.span>
            <motion.span aria-hidden {...up(0.24)} className="relative block w-fit pb-3 text-[2.9rem] text-orange sm:text-7xl lg:text-[5.2rem]">
              Forward.
              <motion.span
                aria-hidden
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.9, ease, delay: 0.9 }}
                className="road-dashes absolute bottom-0 left-1 right-3 origin-left"
              />
            </motion.span>
          </h1>

          <motion.p {...up(0.32)} className="mt-8 max-w-xl text-lg leading-relaxed text-white/70">
            Reliable transportation and cargo solutions designed to keep your business moving — one delivery at a time,
            with commitment, care and confidence.
          </motion.p>

          <motion.div {...up(0.4)} className="mt-9 flex flex-wrap items-center gap-3">
            <Magnetic>
              <Link href="/pricing#quote" className={buttonClasses("primary", "lg")}>
                Get Free Quote
                <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Magnetic>
            <a
              href={siteConfig.contact.phoneHref}
              className="flex h-13 items-center gap-3 rounded-[var(--radius-control)] border border-white/15 bg-white/5 pl-2 pr-5 backdrop-blur transition-colors hover:border-white/40"
            >
              <span className="grid size-9 place-items-center rounded-lg bg-white/10 text-orange">
                <Phone aria-hidden className="size-4" />
              </span>
              <span className="leading-tight">
                <span className="block text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-white/50">Call us</span>
                <span className="block font-display text-sm font-bold">{siteConfig.contact.phoneDisplay}</span>
              </span>
            </a>
            <a
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="grid size-13 place-items-center rounded-[var(--radius-control)] border border-white/15 bg-white/5 text-[#5be38d] backdrop-blur transition-colors hover:bg-[#25D366] hover:text-white"
            >
              <WhatsappIcon className="size-5" />
            </a>
          </motion.div>

          <motion.ul {...up(0.48)} className="mt-8 flex flex-wrap gap-x-5 gap-y-2.5">
            {trust.map((t) => (
              <li key={t} className="flex items-center gap-2 text-sm font-medium text-white/75">
                <span className="grid size-[18px] place-items-center rounded-full bg-orange text-navy-900">
                  <Check aria-hidden className="size-3" strokeWidth={3.5} />
                </span>
                {t}
              </li>
            ))}
          </motion.ul>

          {/* Stats strip */}
          <motion.div {...up(0.56)} className="mt-12 max-w-2xl">
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-4">
              {siteConfig.stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse bg-navy-900/80 px-5 py-4 backdrop-blur">
                  <dt className="mt-1 text-[0.66rem] font-semibold uppercase tracking-[0.1em] text-white/50">{s.label}</dt>
                  <dd className="font-display text-3xl font-extrabold">
                    {s.value.toLocaleString("en-IN")}
                    <span className="text-orange">{s.suffix}</span>
                  </dd>
                </div>
              ))}
            </dl>
            {siteConfig.statsArePlaceholders && (
              <p className="mt-2 text-[0.68rem] text-white/35">Placeholder figures — to be updated with verified data.</p>
            )}
          </motion.div>
        </div>

        {/* ------------------------------------------------------- Ticket form */}
        <motion.div
          initial={{ opacity: 0, y: 40, rotate: 2 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 1, ease, delay: 0.25 }}
          className="self-center [perspective:1200px] lg:col-span-5"
          onMouseMove={onTilt}
          onMouseLeave={resetTilt}
          onFocusCapture={resetTilt}
        >
          <motion.div style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}>
            <FreightTicket />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
