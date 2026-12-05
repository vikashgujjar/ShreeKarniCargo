"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { Container, Eyebrow } from "@/components/ui/primitives";

/* Accent segments light up orange instead of navy. */
const segments: { text: string; accent?: boolean }[] = [
  { text: "We don't just move cargo. We move" },
  { text: "commitments", accent: true },
  { text: "— your stock, your deadlines and your" },
  { text: "reputation", accent: true },
  { text: "— safely to wherever they need to be," },
  { text: "one delivery at a time.", accent: true },
];
const statement = segments.map((s) => s.text).join(" ");
const words = segments.flatMap((s) => s.text.split(" ").map((w) => ({ w, accent: !!s.accent })));

function Word({ word, accent, progress, range }: { word: string; accent: boolean; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  const y = useTransform(progress, range, [6, 0]);
  return (
    <span className="relative mr-[0.25em] inline-block">
      <motion.span style={{ opacity, y }} className={`inline-block ${accent ? "text-orange" : "text-navy"}`}>
        {word}
      </motion.span>
    </span>
  );
}

export function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });

  return (
    <section aria-label="Our promise" className="relative overflow-hidden bg-white pb-6 pt-24 sm:pt-28">
      <Container className="max-w-5xl">
        <Eyebrow>Our Promise</Eyebrow>
        <p ref={ref} className="mt-6 font-display text-[1.9rem] font-extrabold leading-[1.2] tracking-[-0.02em] sm:text-5xl lg:text-[3.6rem]">
          <span className="sr-only">{statement}</span>
          <span aria-hidden>
            {words.map(({ w, accent }, i) => {
              const start = i / words.length;
              const end = start + 1 / words.length;
              return <Word key={i} word={w} accent={accent} progress={scrollYProgress} range={[start, end]} />;
            })}
          </span>
        </p>
      </Container>
    </section>
  );
}
