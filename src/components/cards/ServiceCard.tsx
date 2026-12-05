import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/primitives";
import { serviceIcons } from "@/lib/icons";
import type { Service } from "@/lib/services";
import { cn } from "@/lib/utils";

/** Compact service card — whole card is clickable via a stretched link. */
export function ServiceCard({ service, className }: { service: Service; className?: string }) {
  const Icon = serviceIcons[service.icon];
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-white p-7",
        "transition-all duration-300 ease-out hover:-translate-y-1 hover:border-transparent hover:shadow-lift",
        className,
      )}
    >
      {/* Orange top rule that draws in on hover */}
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-orange transition-transform duration-500 group-hover:scale-x-100"
      />
      <div className="flex items-start justify-between gap-4">
        <span className="grid size-14 place-items-center rounded-xl bg-mint text-navy transition-colors duration-300 group-hover:bg-navy group-hover:text-orange">
          <Icon aria-hidden className="size-6" strokeWidth={1.8} />
        </span>
        {service.badge && <Badge>{service.badge}</Badge>}
      </div>
      <h3 className="mt-6 font-display text-xl font-bold text-navy">
        <Link href={`/services/${service.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
          {service.title}
        </Link>
      </h3>
      <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-muted">{service.summary}</p>
      <span className="mt-6 inline-flex items-center gap-2 font-display text-sm font-bold text-orange-600">
        Explore Service
        <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
      </span>
    </article>
  );
}
