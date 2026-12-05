import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Badge, Container, Section, SectionHeading } from "@/components/ui/primitives";
import { services } from "@/lib/services";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

/* Bento placement for the 6 services on large screens */
const layout = [
  "sm:col-span-2 lg:col-span-7 lg:row-span-2 min-h-[420px] lg:min-h-[560px]",
  "lg:col-span-5 min-h-[270px]",
  "lg:col-span-5 min-h-[270px]",
  "lg:col-span-4 min-h-[300px]",
  "lg:col-span-4 min-h-[300px]",
  "sm:col-span-2 lg:col-span-4 min-h-[300px]",
];

export function ServicesBento() {
  return (
    <Section className="pt-14 sm:pt-16 lg:pt-20">
      <Container>
        <SectionHeading
          eyebrow="What We Offer"
          title={
            <>
              Services Built <span className="text-orange">for Every Load.</span>
            </>
          }
          description="From a few cartons to a full truckload — every road freight need, covered by one accountable partner."
        />

        <Stagger className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {services.map((s, i) => {
            const big = i === 0;
            return (
              <StaggerItem key={s.slug} className={cn("group relative isolate flex overflow-hidden rounded-[1.25rem] bg-navy", layout[i])}>
                <Image
                  src={s.image}
                  alt=""
                  fill
                  sizes={big ? "(max-width: 1024px) 100vw, 58vw" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 34vw"}
                  className="-z-20 object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                />
                <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-900 via-navy-900/60 to-navy-900/5 transition-opacity duration-500 group-hover:opacity-95" />

                <div className="flex w-full flex-col p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-display text-sm font-extrabold text-white/60">{String(i + 1).padStart(2, "0")}</span>
                    {s.badge && (
                      <Badge tone="orange" className="bg-orange text-white ring-orange">
                        {s.badge}
                      </Badge>
                    )}
                  </div>

                  <div className="mt-auto">
                    <h3 className={cn("font-display font-extrabold text-white", big ? "text-3xl sm:text-4xl" : "text-xl sm:text-2xl")}>
                      <Link href={`/services/${s.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
                        {s.title}
                      </Link>
                    </h3>
                    <p
                      className={cn(
                        "mt-2 max-w-md text-white/70 transition-all duration-500",
                        big ? "text-base" : "text-sm lg:max-h-0 lg:opacity-0 lg:group-hover:max-h-24 lg:group-hover:opacity-100",
                      )}
                    >
                      {s.summary}
                    </p>
                    <div className="mt-5 flex items-center justify-between">
                      <span className="road-dashes w-16 opacity-80 transition-all duration-500 group-hover:w-28" />
                      <span className="grid size-11 place-items-center rounded-full bg-white text-navy transition-all duration-500 group-hover:rotate-45 group-hover:bg-orange group-hover:text-white">
                        <ArrowUpRight aria-hidden className="size-5" />
                      </span>
                    </div>
                  </div>
                </div>
                <span aria-hidden className="pointer-events-none absolute inset-0 rounded-[1.25rem] ring-1 ring-inset ring-white/10" />
              </StaggerItem>
            );
          })}
        </Stagger>

        {/* Expert bar */}
        <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-[1.25rem] border border-line bg-surface p-5 sm:flex-row sm:items-center sm:px-7">
          <p className="font-display text-lg font-bold text-navy">
            Not sure which service fits your cargo? <span className="font-sans text-base font-normal text-muted">We&apos;ll recommend the right one.</span>
          </p>
          <a
            href={siteConfig.contact.phoneHref}
            className="group inline-flex h-11 shrink-0 items-center gap-2 rounded-[var(--radius-control)] bg-navy px-5 font-display text-sm font-bold text-white transition-colors hover:bg-orange"
          >
            <Phone aria-hidden className="size-4" /> Speak to an Expert
          </a>
        </div>
      </Container>
    </Section>
  );
}
