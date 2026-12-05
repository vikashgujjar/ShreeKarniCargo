"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

const fmt = new Intl.NumberFormat("en-IN");

/**
 * Counts up to `to` when scrolled into view. Frames are written straight to
 * the DOM (no React re-render per frame). Without JS, or with reduced motion,
 * the final figure is shown.
 */
export function CountUp({ to, duration = 2 }: { to: number; duration?: number }) {
  const wrapper = useRef<HTMLSpanElement>(null);
  const output = useRef<HTMLSpanElement>(null);
  const inView = useInView(wrapper, { once: true, margin: "0px 0px -40px 0px" });
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = output.current;
    if (!el || reduce) return;
    if (!inView) {
      el.textContent = "0";
      return;
    }
    const controls = animate(0, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        el.textContent = fmt.format(Math.round(v));
      },
    });
    return () => controls.stop();
  }, [inView, to, duration, reduce]);

  return (
    <span ref={wrapper} className="tabular-nums">
      {/* Screen readers get the final figure, not every animation frame */}
      <span ref={output} aria-hidden>
        {fmt.format(to)}
      </span>
      <span className="sr-only">{fmt.format(to)}</span>
    </span>
  );
}
