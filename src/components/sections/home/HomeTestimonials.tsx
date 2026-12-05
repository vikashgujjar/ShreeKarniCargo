import { ArrowRight, MapPin, Quote, Star } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Badge, ButtonLink, Container, Eyebrow } from "@/components/ui/primitives";
import { homeReviews } from "@/lib/home";
import { siteConfig } from "@/lib/site";

const Stars = ({ size = "size-4" }: { size?: string }) => (
  <div className="flex gap-0.5" role="img" aria-label="5 out of 5 stars">
    {Array.from({ length: 5 }).map((_, i) => (
      <Star key={i} aria-hidden className={`${size} fill-orange text-orange`} />
    ))}
  </div>
);

const initials = (n: string) =>
  n
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

export function HomeTestimonials() {
  const { featured, others } = homeReviews;
  return (
    <section className="relative isolate overflow-hidden bg-navy py-20 text-white sm:py-24 lg:py-28">
      <div aria-hidden className="bg-hatch absolute inset-0 -z-10" />
      <div aria-hidden className="absolute -right-40 bottom-0 -z-10 size-[30rem] rounded-full bg-orange/10 blur-3xl" />
      <Container>
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <Eyebrow light>Testimonials</Eyebrow>
            <h2 className="mt-4 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-[-0.03em] text-white sm:text-6xl">
              Real Stories.
              <span className="block text-orange">Real Trust.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <dl className="flex gap-8 sm:gap-12">
              {siteConfig.ratings.map((r) => (
                <div key={r.label} className="flex flex-col-reverse">
                  <dt className="mt-1 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-white/50">{r.label}</dt>
                  <dd className="font-display text-4xl font-extrabold text-orange">{r.value}</dd>
                </div>
              ))}
            </dl>
            {siteConfig.ratingsArePlaceholders && <p className="mt-2 text-[0.68rem] text-white/35">Placeholder figures</p>}
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-12">
          {/* Featured */}
          <Reveal className="lg:col-span-6">
            <figure className="relative flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-8 sm:p-10">
              <span aria-hidden className="absolute inset-y-8 left-0 w-1 rounded-r-full bg-orange" />
              <Quote aria-hidden className="absolute right-8 top-8 size-20 fill-white/[0.04] text-white/10" />
              <div className="flex items-center gap-3">
                <Stars size="size-5" />
                <Badge tone="light">Sample — replace</Badge>
              </div>
              <blockquote className="mt-6 flex-1 font-display text-xl font-semibold leading-relaxed text-white/90 sm:text-2xl">
                “{featured.quote}”
              </blockquote>
              <figcaption className="mt-10 flex items-center gap-4">
                <span className="grid size-14 place-items-center rounded-full bg-orange font-display text-lg font-extrabold text-white">
                  {initials(featured.name)}
                </span>
                <span>
                  <span className="block font-display text-lg font-bold">{featured.name}</span>
                  <span className="flex items-center gap-1.5 text-sm text-white/55">
                    <MapPin aria-hidden className="size-3.5 text-orange" /> {featured.route}
                  </span>
                </span>
              </figcaption>
            </figure>
          </Reveal>

          {/* Others */}
          <Stagger className="flex flex-col gap-5 lg:col-span-6">
            {others.map((r, i) => (
              <StaggerItem key={i}>
                <figure className="flex gap-4 rounded-[1.25rem] border border-white/10 bg-white/[0.04] p-6 transition-colors hover:bg-white/[0.07]">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white/10 font-display text-sm font-bold text-orange">
                    {initials(r.name)}
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <Stars size="size-3.5" />
                      <span className="flex items-center gap-1 text-xs text-white/50">
                        <MapPin aria-hidden className="size-3 text-orange" /> {r.route}
                      </span>
                    </div>
                    <blockquote className="mt-2 text-[0.95rem] leading-relaxed text-white/75">“{r.quote}”</blockquote>
                    <figcaption className="mt-2 font-display text-sm font-bold">{r.name}</figcaption>
                  </div>
                </figure>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-[1.25rem] border border-white/10 bg-white/[0.04] p-5 sm:flex-row sm:items-center sm:px-7">
          <p className="text-white/75">Join the businesses that trust {siteConfig.name} with their cargo.</p>
          <ButtonLink href="/pricing#quote" className="shrink-0">
            Book My Shipment <ArrowRight aria-hidden className="size-4" />
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
