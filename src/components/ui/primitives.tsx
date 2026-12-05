import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

/* ---------------------------------------------------------------- Container */
export function Container({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8", className)} {...props} />;
}

/* ------------------------------------------------------------------- Button */
type Variant = "primary" | "navy" | "outline" | "ghost-light" | "white";
type Size = "md" | "lg";

const variants: Record<Variant, string> = {
  primary:
    "bg-orange text-white hover:bg-orange-600 shadow-[0_8px_20px_-8px_rgb(255_105_0/0.6)] hover:shadow-[0_12px_24px_-8px_rgb(255_105_0/0.7)]",
  navy: "bg-navy text-white hover:bg-navy-800",
  outline: "border border-navy/15 bg-white text-navy hover:border-navy hover:bg-navy hover:text-white",
  "ghost-light": "border border-white/25 text-white hover:bg-white hover:text-navy",
  white: "bg-white text-navy hover:bg-mint",
};
const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-sm",
  lg: "h-13 px-7 text-[0.95rem]",
};

export function buttonClasses(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(
    "group inline-flex items-center justify-center gap-2 rounded-[var(--radius-control)] font-display font-bold tracking-tight",
    "transition-all duration-300 ease-out hover:-translate-y-0.5 active:translate-y-0",
    "disabled:pointer-events-none disabled:opacity-60",
    variants[variant],
    sizes[size],
    className,
  );
}

type ButtonLinkProps = ComponentProps<typeof Link> & {
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
};

export function ButtonLink({ variant, size, arrow, className, children, ...props }: ButtonLinkProps) {
  return (
    <Link className={buttonClasses(variant, size, className)} {...props}>
      {children}
      {arrow && <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />}
    </Link>
  );
}

/* -------------------------------------------------------------------- Badge */
export function Badge({
  children,
  tone = "orange",
  className,
}: {
  children: ReactNode;
  tone?: "orange" | "mint" | "navy" | "light";
  className?: string;
}) {
  const tones = {
    orange: "bg-orange-50 text-orange-600 ring-orange/15",
    mint: "bg-mint text-navy ring-navy/5",
    navy: "bg-navy text-white ring-navy",
    light: "bg-white/10 text-white ring-white/20",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-sans text-[0.7rem] font-semibold uppercase tracking-[0.08em] ring-1 ring-inset",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

/* ----------------------------------------------------------------- Eyebrow */
export function Eyebrow({ children, light = false, className }: { children: ReactNode; light?: boolean; className?: string }) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-3 font-sans text-xs font-semibold uppercase tracking-[0.18em]",
        light ? "text-orange" : "text-orange-600",
        className,
      )}
    >
      <span aria-hidden className="h-0.5 w-7 rounded-full bg-orange" />
      {children}
    </p>
  );
}

/* ----------------------------------------------------------- SectionHeading */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
  as: Tag = "h2",
  className,
  action,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  light?: boolean;
  as?: "h1" | "h2";
  className?: string;
  action?: ReactNode;
}) {
  const centered = align === "center";
  return (
    <div
      className={cn(
        "flex flex-col gap-6",
        centered ? "items-center text-center" : "md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <div className={cn("max-w-2xl", centered && "mx-auto")}>
        {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
        <Tag
          className={cn(
            "mt-4 font-display text-3xl font-extrabold leading-[1.12] sm:text-4xl lg:text-[2.75rem]",
            light ? "text-white" : "text-navy",
          )}
        >
          {title}
        </Tag>
        {description && (
          <p className={cn("mt-5 text-base leading-relaxed sm:text-lg", light ? "text-white/70" : "text-muted")}>
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

/* ------------------------------------------------------------------ Section */
export function Section({
  className,
  tone = "white",
  ...props
}: ComponentProps<"section"> & { tone?: "white" | "surface" | "navy" | "mint" }) {
  const tones = {
    white: "bg-white",
    surface: "bg-surface",
    navy: "bg-navy text-white",
    mint: "bg-mint",
  };
  return <section className={cn("relative py-20 sm:py-24 lg:py-28", tones[tone], className)} {...props} />;
}

/* -------------------------------------------------------------- IconTile */
export function IconTile({
  children,
  tone = "mint",
  className,
}: {
  children: ReactNode;
  tone?: "mint" | "orange" | "navy" | "glass";
  className?: string;
}) {
  const tones = {
    mint: "bg-mint text-navy",
    orange: "bg-orange text-white",
    navy: "bg-navy text-white",
    glass: "bg-white/10 text-orange ring-1 ring-inset ring-white/15",
  };
  return (
    <span className={cn("inline-grid size-12 shrink-0 place-items-center rounded-xl", tones[tone], className)}>
      {children}
    </span>
  );
}
